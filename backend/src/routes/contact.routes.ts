import { Router } from 'express';
import { body } from 'express-validator';
import {
  submitContactMessage,
  getAllMessages,
  getMessageById,
  updateMessageStatus,
  deleteMessage
} from '../controllers/contact.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('subject').notEmpty().withMessage('Subject is required'),
    body('message').notEmpty().withMessage('Message is required')
  ],
  submitContactMessage
);

router.get(
  '/',
  authenticate,
  authorize('ADMIN', 'EDITOR'),
  getAllMessages
);

router.get(
  '/:id',
  authenticate,
  authorize('ADMIN', 'EDITOR'),
  getMessageById
);

router.patch(
  '/:id/status',
  authenticate,
  authorize('ADMIN', 'EDITOR'),
  updateMessageStatus
);

router.delete(
  '/:id',
  authenticate,
  authorize('ADMIN'),
  deleteMessage
);

export default router;
