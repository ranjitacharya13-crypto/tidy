import { Router } from 'express';
import { Category } from '../models/Category';
import { Service } from '../models/Service';
import { ApiError, asyncHandler } from '../middleware/error';
import { isApprovedCategory, getApprovedCategories } from '../data/catalog';

const router = Router();

// Approved category slugs for public API
const APPROVED_SLUGS = getApprovedCategories().map((c) => c.slug);

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    // Only return approved categories that are active
    const categories = await Category.find({ 
      active: true, 
      slug: { $in: APPROVED_SLUGS } 
    }).sort({ order: 1 });
    
    const counts = await Service.aggregate<{
      _id: string;
      count: number;
      minPrice: number;
    }>([
      { $match: { active: true, categorySlug: { $in: APPROVED_SLUGS } } },
      {
        $group: {
          _id: '$categorySlug',
          count: { $sum: 1 },
          minPrice: { $min: '$basePrice' },
        },
      },
    ]);

    const byCategory = new Map(counts.map((row) => [row._id, row]));
    res.json({
      categories: categories.map((category) => {
        const stats = byCategory.get(category.slug);
        return {
          ...category.toJSON(),
          serviceCount: stats?.count ?? 0,
          startingPrice: stats?.minPrice ?? 0,
        };
      }),
    });
  }),
);

router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const slug = req.params.slug;
    
    // Reject unapproved categories
    if (!isApprovedCategory(slug)) {
      throw ApiError.notFound('Category not found');
    }
    
    const category = await Category.findOne({ slug, active: true });
    if (!category) throw ApiError.notFound('Category not found');

    const services = await Service.find({ categorySlug: slug, active: true }).sort({
      popular: -1,
      rating: -1,
    });

    res.json({ category: category.toJSON(), services });
  }),
);

export default router;
