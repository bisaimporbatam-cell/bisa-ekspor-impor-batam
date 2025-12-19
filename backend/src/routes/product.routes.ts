import { Router } from 'express';
import { body } from 'express-validator';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  reorderProducts
} from '../controllers/product.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.get('/', getAllProducts);
router.get('/:id', getProductById);

router.post(
  '/',
  authenticate,
  authorize('ADMIN', 'EDITOR'),
  [
    body('key').notEmpty().withMessage('Product key is required'),
    body('nameEn').notEmpty().withMessage('English name is required'),
    body('nameId').notEmpty().withMessage('Indonesian name is required'),
    body('image').notEmpty().withMessage('Image URL is required')
  ],
  createProduct
);

router.put(
  '/:id',
  authenticate,
  authorize('ADMIN', 'EDITOR'),
  updateProduct
);

router.delete(
  '/:id',
  authenticate,
  authorize('ADMIN'),
  deleteProduct
);

router.patch(
  '/reorder',
  authenticate,
  authorize('ADMIN', 'EDITOR'),
  reorderProducts
);

export default router;
