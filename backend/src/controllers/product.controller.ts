import { Response } from 'express';
import { validationResult } from 'express-validator';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth';

const prisma = new PrismaClient();

export const getAllProducts = async (req: AuthRequest, res: Response) => {
  try {
    const { active } = req.query;
    
    const products = await prisma.product.findMany({
      where: active === 'true' ? { isActive: true } : undefined,
      orderBy: { order: 'asc' }
    });

    res.json(products);
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

export const getProductById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id }
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};

export const createProduct = async (req: AuthRequest, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      key,
      nameEn,
      nameId,
      nameAr,
      nameJp,
      nameZh,
      descEn,
      descId,
      descAr,
      descJp,
      descZh,
      types,
      packaging,
      market,
      image,
      isActive,
      order
    } = req.body;

    const existingProduct = await prisma.product.findUnique({
      where: { key }
    });

    if (existingProduct) {
      return res.status(400).json({ error: 'Product key already exists' });
    }

    const product = await prisma.product.create({
      data: {
        key,
        nameEn,
        nameId,
        nameAr: nameAr || nameEn,
        nameJp: nameJp || nameEn,
        nameZh: nameZh || nameEn,
        descEn,
        descId,
        descAr: descAr || descEn,
        descJp: descJp || descEn,
        descZh: descZh || descEn,
        types,
        packaging,
        market,
        image,
        isActive: isActive !== undefined ? isActive : true,
        order: order || 0
      }
    });

    res.status(201).json({
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
};

export const updateProduct = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const existingProduct = await prisma.product.findUnique({
      where: { id }
    });

    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const product = await prisma.product.update({
      where: { id },
      data: updateData
    });

    res.json({
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
};

export const deleteProduct = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const existingProduct = await prisma.product.findUnique({
      where: { id }
    });

    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    await prisma.product.delete({
      where: { id }
    });

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
};

export const reorderProducts = async (req: AuthRequest, res: Response) => {
  try {
    const { products } = req.body;

    if (!Array.isArray(products)) {
      return res.status(400).json({ error: 'Products array is required' });
    }

    await Promise.all(
      products.map((item: { id: string; order: number }) =>
        prisma.product.update({
          where: { id: item.id },
          data: { order: item.order }
        })
      )
    );

    res.json({ message: 'Products reordered successfully' });
  } catch (error) {
    console.error('Reorder products error:', error);
    res.status(500).json({ error: 'Failed to reorder products' });
  }
};
