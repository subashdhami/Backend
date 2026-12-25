const { Router } = require("express");
const {
  createProductController,
  listAllProductController,
  listAllProductBYIdController,
  updateProductController,
  deleteProductController,
  uploadsProductImageController,
} = require("../controller/product.controller");
const createOrderController = require("../controller/order.controller");
const isAuthenticated = require("../middleware/isAuthenticated");
const isAuthorized = require("../middleware/isAuthorized");
const uploads = require("../lib/multer");
const productRouter = Router();

productRouter.post(
  "/create",
  isAuthenticated,
  isAuthorized(["admin", "sueradmin"]),
  createProductController,
);

productRouter.post("/create", createProductController);
productRouter.post("/order", createOrderController);
productRouter.get("/listAll", listAllProductController);
productRouter.get("/list/:id", listAllProductBYIdController);
productRouter.patch("/update/:id", updateProductController);
productRouter.delete(
  "/delete/:id",
  isAuthenticated,
  isAuthorized(["admin"]),
  deleteProductController,
);
productRouter.post(
  "/uploads/:productId",
  uploads.single("file"),
  uploadsProductImageController,
);

module.exports = productRouter;
