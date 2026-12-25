const authModel = require('./auth.model');
const productModel = require('./product.model');
const productImagesModel = require('./productImages.model');
authModel.hasMany(productModel, {
  foreignKey: "createdBy",
  as: "products",
});
productModel.belongsTo(authModel, {
  foreignKey: "createdBy",
  as: "createdByUser",
});
productModel.hasMany(productImagesModel, {
  foreignKey: "productId",
  as: "productImages",
});
productImagesModel.belongsTo(productModel, {
  foreignKey: "productId",
  as: "productImages",
});
