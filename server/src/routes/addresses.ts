import { Router } from 'express';
import { z } from 'zod';
import { Address } from '../models/Address';
import { ApiError, asyncHandler } from '../middleware/error';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { Types } from 'mongoose';

const router = Router();
router.use(requireAuth);

const addressSchema = z.object({
  label: z.string().trim().min(1, 'Add a label like Home or Office').max(40),
  contactName: z.string().trim().min(2, 'Enter a contact name').max(80),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,20}$/, 'Enter a valid phone number'),
  line1: z.string().trim().min(5, 'Enter the street address').max(160),
  line2: z.string().trim().max(160).optional().or(z.literal('')),
  city: z.string().trim().min(2, 'Enter a city').max(80),
  state: z.string().trim().min(2, 'Enter a state').max(80),
  pincode: z.string().trim().regex(/^[0-9]{5,6}$/, 'Enter a valid pincode'),
  isDefault: z.boolean().optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  locationConfirmed: z.boolean().optional(),
});

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const addresses = await Address.find({ user: req.user!.id }).sort({
      isDefault: -1,
      createdAt: -1,
    });
    res.json({ addresses });
  }),
);

router.post(
  '/',
  validate(addressSchema),
  asyncHandler(async (req, res) => {
    const body = req.body as z.infer<typeof addressSchema>;
    const userId = new Types.ObjectId(req.user!.id);
    const count = await Address.countDocuments({ user: userId });
    const makeDefault = body.isDefault === true || count === 0;

    if (makeDefault) {
      await Address.updateMany({ user: userId }, { $set: { isDefault: false } });
    }

    const address = await Address.create({
      ...body,
      line2: body.line2 || undefined,
      user: userId,
      isDefault: makeDefault,
    });

    res.status(201).json({ address });
  }),
);

router.patch(
  '/:id',
  validate(addressSchema.partial()),
  asyncHandler(async (req, res) => {
    const address = await Address.findOne({ _id: req.params.id, user: req.user!.id });
    if (!address) throw ApiError.notFound('Address not found');

    const body = req.body as Partial<z.infer<typeof addressSchema>>;
    if (body.isDefault) {
      await Address.updateMany(
        { user: req.user!.id, _id: { $ne: address._id } },
        { $set: { isDefault: false } },
      );
    }

    Object.assign(address, body);
    await address.save();
    res.json({ address });
  }),
);

router.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const address = await Address.findOneAndDelete({
      _id: req.params.id,
      user: req.user!.id,
    });
    if (!address) throw ApiError.notFound('Address not found');

    if (address.isDefault) {
      const next = await Address.findOne({ user: req.user!.id }).sort({ createdAt: -1 });
      if (next) {
        next.isDefault = true;
        await next.save();
      }
    }

    res.json({ deleted: true });
  }),
);

export default router;
