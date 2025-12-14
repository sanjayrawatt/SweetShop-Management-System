import { Router } from 'express';
import {
  getAllSweets,
  searchSweets,
  createSweet,
  updateSweet,
  deleteSweet,
  purchaseSweet,
  restockSweet,
} from '../controllers/sweetController';
import { authenticate, authorizeAdmin } from '../middleware/auth';

const router = Router();

// Public routes (protected by authentication)
router.get('/', authenticate, getAllSweets);
router.get('/search', authenticate, searchSweets);

// User routes (protected by authentication)
router.post('/:id/purchase', authenticate, purchaseSweet);

// Admin routes (protected by authentication and admin authorization)
router.post('/', authenticate, authorizeAdmin, createSweet);
router.put('/:id', authenticate, authorizeAdmin, updateSweet);
router.delete('/:id', authenticate, authorizeAdmin, deleteSweet);
router.post('/:id/restock', authenticate, authorizeAdmin, restockSweet);

export default router;
