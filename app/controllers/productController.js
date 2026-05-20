const Product = require('../models/Product');


// CREATE PRODUCT
exports.createProduct = async (req, res) => {

    try {

        const product =
            await Product.create(req.body);

        res.status(201).json({

            success: true,

            message: 'Product created successfully',

            data: product
        });

    } catch (error) {

        // res.status(500).json({

        //     success: false,

        //     message: error.message
        // });



        next(error);
    }
};


// GET ALL PRODUCTS
exports.getProducts = async (req, res) => {

    try {

        const products =
            await Product.find();

        res.status(200).json({

            success: true,

            count: products.length,

            data: products
        });

    } catch (error) {

        // res.status(500).json({

        //     success: false,

        //     message: error.message
        // });



        next(error);
    }
};


// GET SINGLE PRODUCT
exports.getSingleProduct = async (req, res) => {

    try {

        const product =
            await Product.findById(
                req.params.id
            );

        if (!product) {

            return res.status(404).json({

                success: false,

                message: 'Product not found'
            });
        }

        res.status(200).json({

            success: true,

            data: product
        });

    } catch (error) {

        // res.status(500).json({

        //     success: false,

        //     message: error.message
        // });

        next(error);
    }
};


// UPDATE PRODUCT
exports.updateProduct = async (req, res) => {

    try {

        const product =
            await Product.findByIdAndUpdate(

                req.params.id,

                req.body,

                {
                    new: true,
                    runValidators: true
                }
            );

        if (!product) {

            return res.status(404).json({

                success: false,

                message: 'Product not found'
            });
        }

        res.status(200).json({

            success: true,

            message: 'Product updated successfully',

            data: product
        });

    } catch (error) {

        // res.status(500).json({

        //     success: false,

        //     message: error.message
        // });



        next(error);
    }
};


// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {

    try {

        const product =
            await Product.findByIdAndDelete(
                req.params.id
            );

        if (!product) {

            return res.status(404).json({

                success: false,

                message: 'Product not found'
            });
        }

        res.status(200).json({

            success: true,

            message: 'Product deleted successfully'
        });

    } catch (error) {

        // res.status(500).json({

        //     success: false,

        //     // message: error.message
        // });


// ///////use error middleware


next(error);



    }
};