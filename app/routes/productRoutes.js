const express = require('express');

const router = express.Router();

const ProductController = require('../controllers/productController');


// CREATE PRODUCT
router.post(
    '/',
    ProductController.createProduct
);


// GET ALL PRODUCTS
router.get(
    '/',
    ProductController.getProducts
);


// GET SINGLE PRODUCT
router.get(
    '/:id',
    ProductController.getSingleProduct
);


// UPDATE PRODUCT
router.put(
    '/:id',
    ProductController.updateProduct
);


// DELETE PRODUCT
router.delete(
    '/:id',
    ProductController.deleteProduct
);

module.exports = router;