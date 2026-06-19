const Product = require("../models/Product");

class ProductController {
  // CREATE PRODUCT

  async createProduct(req, res ,next) {
    try {


        console.log("BODY:", req.body)

      const product = await Product.create(req.body);

      res.status(201).json({
        success: true,

        message: "Product created successfully",

        data: product,
      });
    } catch (error) {
      // res.status(500).json({

      //     success: false,

      //     message: error.message
      // });

      next(error);
    }
  }

  // GET ALL PRODUCTS
  async getProducts(req, res,next) {
    try {
      const products = await Product.find();

      res.status(200).json({
        success: true,

        count: products.length,

        data: products,
      });
    } catch (error) {
      // res.status(500).json({

      //     success: false,

      //     message: error.message
      // });

      next(error);
    }
  }

  // GET SINGLE PRODUCT
  async getSingleProduct(req, res,next) {
    try {
      const product = await Product.findById(req.params.id);

      if (!product) {
        return res.status(404).json({
          success: false,

          message: "Product not found",
        });
      }

      res.status(200).json({
        success: true,

        data: product,
      });
    } catch (error) {
      // res.status(500).json({

      //     success: false,

      //     message: error.message
      // });

      next(error);
    }
  }

  // UPDATE PRODUCT
  async updateProduct(req, res,next) {
    try {
      const product = await Product.findByIdAndUpdate(
        req.params.id,

        req.body,

        {
          new: true,
          runValidators: true,
        },
      );

      if (!product) {
        return res.status(404).json({
          success: false,

          message: "Product not found",
        });
      }

      res.status(200).json({
        success: true,

        message: "Product updated successfully",

        data: product,
      });
    } catch (error) {
      // res.status(500).json({

      //     success: false,

      //     message: error.message
      // });

      next(error);
    }
  }

  // DELETE PRODUCT
  async deleteProduct(req, res ,next) {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);

      if (!product) {
        return res.status(404).json({
          success: false,

          message: "Product not found",
        });
      }

      res.status(200).json({
        success: true,

        message: "Product deleted successfully",
      });
    } catch (error) {
      // res.status(500).json({

      //     success: false,

      //     // message: error.message
      // });

      // ///////use error middleware

      next(error);
    }
  }
}

module.exports = new ProductController();
