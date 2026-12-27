import { Router } from 'express';
import { z } from 'zod';
import { Booking, BOOKING_STATUSES } from '../models/Booking';
import { User } from '../models/User';
import { Service } from '../models/Service';
import { ApiError, asyncHandler } from '../middleware/error';
import { requireAuth, requireRole } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { canTransition } from '../lib/status';
import { escapeRegex } from '../lib/regex';

const router = Router();
router.use(requireAuth, requireRole('admin'));

const listSchema = z.object({
  status: z.enum(BOOKING_STATUSES).optional(),
  q: z.string().trim().max(80).optional(),
  limit: z.coerce.number().int().min(1).max(200).default(100),
});

const statusSchema = z.object({
  status: z.enum(BOOKING_STATUSES),
  note: z.string().trim().max(200).optional(),
});

router.get(
  '/stats',
  asyncHandler(async (_req, res) => {
    const [statusRows, customerCount, serviceCount, revenueRows, upcoming] = await Promise.all([
      Booking.aggregate<{ _id: string; count: number }>([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      User.countDocuments({ role: 'customer' }),
      Service.countDocuments({ active: true }),
      Booking.aggregate<{ _id: string; total: number }>([
        { $match: { status: { $in: ['confirmed', 'in_progress', 'completed'] } } },
        { $group: { _id: null, total: { $sum: '$total' } } },
      ]),
      Booking.countDocuments({ status: { $in: ['pending', 'confirmed'] } }),
    ]);

    const byStatus: Record<string, number> = {};
    for (const row of statusRows) byStatus[row._id] = row.count;
    const totalBookings = statusRows.reduce((sum, row) => sum + row.count, 0);

    res.json({
      stats: {
        totalBookings,
        byStatus,
        customers: customerCount,
        activeServices: serviceCount,
        revenue: revenueRows[0]?.total ?? 0,
        upcoming,
      },
    });
  }),
);

router.get(
  '/bookings',
  asyncHandler(async (req, res) => {
    const parsed = listSchema.safeParse(req.query);
    if (!parsed.success) throw ApiError.badRequest('Invalid filters');
    const { status, q, limit } = parsed.data;

    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;
    if (q) {
      const pattern = new RegExp(escapeRegex(q), 'i');
      filter.$or = [
        { reference: pattern },
        { serviceName: pattern },
        { 'address.contactName': pattern },
        { 'address.city': pattern },
      ];
    }

    const bookings = await Booking.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate('user', 'name email phone');

    res.json({ bookings });
  }),
);

router.patch(
  '/bookings/:id/status',
  validate(statusSchema),
  asyncHandler(async (req, res) => {
    const { status, note } = req.body as z.infer<typeof statusSchema>;
    const booking = await Booking.findById(req.params.id);
    if (!booking) throw ApiError.notFound('Booking not found');

    if (booking.status === status) {
      res.json({ booking, unchanged: true });
      return;
    }

    if (!canTransition(booking.status, status)) {
      throw ApiError.conflict(
        `Cannot move a booking from ${booking.status.replace('_', ' ')} to ${status.replace('_', ' ')}`,
      );
    }

    booking.status = status;
    booking.statusHistory.push({
      status,
      at: new Date(),
      note: note || `Status updated by admin`,
      by: 'admin',
    });
    await booking.save();

    res.json({ booking, unchanged: false });
  }),
);

router.get(
  '/users',
  asyncHandler(async (_req, res) => {
    const users = await User.find({ role: 'customer' }).sort({ createdAt: -1 }).limit(200);
    const counts = await Booking.aggregate<{ _id: unknown; count: number }>([
      { $group: { _id: '$user', count: { $sum: 1 } } },
    ]);
    const byUser = new Map(counts.map((row) => [String(row._id), row.count]));

    res.json({
      users: users.map((user) => ({
        ...user.toJSON(),
        bookingCount: byUser.get(String(user._id)) ?? 0,
      })),
    });
  }),
);

export default router;
