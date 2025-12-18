import express from 'express';
import {
    getProducts as getAllProducts,
    getProduct as getProductById,
    createProductController as createProduct,
    updateProductController as updateProduct,
    deleteProductController as deleteProduct,
    deleteAllProductsController as deleteAllProducts,
    searchProductsController,
    getProductByUserIdController as getProductByUserId,
    getAllProductsByUserIdController as getAllProductsByUserId,
    createProductByUserIdController as createProductByUserId,
    updateProductByUserIdController as updateProductByUserId,
    deleteProductByUserIdController as deleteProductByUserId,
    deleteAllProductsByUserIdController as deleteAllProductsByUserId
} from '../controllers/productController.js';
import { protect } from '../Middlewares/authMiddleware.js';

const router = express.Router();

router.get('/search', searchProductsController); // New route for text search
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', protect, createProduct);
router.put('/:id', protect, updateProduct);
router.delete('/:id', protect, deleteProduct);
router.delete('/', protect, deleteAllProducts);
router.get('/user/:userId', getAllProductsByUserId);
router.post('/user/:userId', protect, createProductByUserId);
router.put('/user/:userId', protect, updateProductByUserId);
router.delete('/user/:userId', protect, deleteProductByUserId);
router.delete('/user/all/:userId', protect, deleteAllProductsByUserId);

export default router;
