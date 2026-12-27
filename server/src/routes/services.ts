import { Router } from 'express';
import { z } from 'zod';
import { Service } from '../models/Service';
import { ApiError, asyncHandler } from '../middleware/error';
import { escapeRegex } from '../lib/regex';
import { isApprovedCategory, getApprovedCategories } from '../data/catalog';

const router = Router();

const APPROVED_SLUGS = getApprovedCategories().map((c) => c.slug);

const querySchema = z.object({
  q: z.string().trim().max(80).optional(),
  category: z.string().trim().max(80).optional(),
  popular: z.enum(['true', 'false']).optional(),
  sort: z.enum(['popular', 'rating', 'price-asc', 'price-desc']).default('popular'),
  limit: z.coerce.number().int().min(1).max(60).default(40),
});

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const parsed = querySchema.safeParse(req.query);
    if (!parsed.success) {
      throw ApiError.badRequest('Invalid search parameters');
    }
    const { q, category, popular, sort, limit } = parsed.data;

    // Only allow approved categories
    const filter: Record<string, unknown> = { 
      active: true,
      categorySlug: { $in: APPROVED_SLUGS }
    };
    
    if (category) {
      if (!isApprovedCategory(category)) {
        throw ApiError.badRequest('Invalid category');
      }
      filter.categorySlug = category;
    }
    if (popular === 'true') filter.popular = true;
    if (q) {
      const pattern = new RegExp(escapeRegex(q), 'i');
      filter.$or = [{ name: pattern }, { summary: pattern }, { description: pattern }];
    }

    const sortMap: Record<string, Record<string, 1 | -1>> = {
      popular: { popular: -1, rating: -1 },
      rating: { rating: -1, reviewCount: -1 },
      'price-asc': { basePrice: 1 },
      'price-desc': { basePrice: -1 },
    };

    const services = await Service.find(filter).sort(sortMap[sort]).limit(limit);
    res.json({ services, count: services.length });
  }),
);

router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const service = await Service.findOne({ slug: req.params.slug, active: true });
    if (!service) throw ApiError.notFound('Service not found');
    
    // Only return related services from approved categories
    if (!isApprovedCategory(service.categorySlug)) {
      throw ApiError.notFound('Service not found');
    }

    const related = await Service.find({
      categorySlug: service.categorySlug,
      _id: { $ne: service._id },
      active: true,
    })
      .sort({ popular: -1, rating: -1 })
      .limit(4);

    res.json({ service, related });
  }),
);

export default router;
