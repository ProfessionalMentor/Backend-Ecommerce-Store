import express from 'express';
import {
    getCart as getCartById,
    getCarts as getAllCarts,
    createCartController,
    updateCartController as updateCart,
    deleteCartController as deleteCart,
    getCartByUserController as getCartByUserId,
    getCartsByUserController as getAllCartsByUserId,
    deleteCartByUserController as deleteCartByUserId,
    updateCartByUserController as updateCartByUserId
} from '../controllers/cartController.js';
import { protect } from '../Middlewares/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getAllCarts);
router.get('/:id', getCartById);
router.post('/', createCartController);
router.put('/:id', updateCart);
router.delete('/:id', deleteCart);
router.get('/user/:userId', getCartByUserId);
router.get('/user/all/:userId', getAllCartsByUserId);
router.delete('/user/:userId', deleteCartByUserId);
router.put('/user/:userId', updateCartByUserId);

export default router;
