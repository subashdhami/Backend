const authModel = require("../model/auth.model");
const productModel = require("../model/product.model");
const productImagesModel = require("../model/productImages.model");

const createProductController = async (req, res) => {
  try {
    const data = req.body;
    const result = await productModel.create(data);
    res.status(201).json({
      success: true,
      message: "product created successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "internal server error",
      error: error.message,
    });
  }
};
const listAllProductController = async (req, res) => {
  try {
    const data = await productModel.findAll({
      include:[
        {
          model:authModel,
          as:"createdByUser",
          attributes:["name","email"],
        },
        
        
        {
        model:productImagesModel,
        as:"productImages",
        attributes:["id","imageUrl"],
      },
    ]

      
    });

    res.status(201).json({
      message: "products are listed successfully",
      result: data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "internal server error",
      error: error.message,
    });
  }
};

const listAllProductBYIdController = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await productModel.findByPk(id);
    res.status(200).json({
      message: `detail of product ${result.name}`,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "internal server error",
      error: error.message,
    });
  }
};
const updateProductController = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const result = await productModel.update(data, { where: { id: id } });
    res.status(200).json({
      message: "updated",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "internal server error",
      error: error.message,
    });
  }
};
const deleteProductController = async (req, res) => {
  try {
    const id = req.params.id;
   // console.log=req.params.id;
    const result = await productModel.destroy({
        where:{id:id},
    });
    res.status(200).json({
      message: "product deleted successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "internal server error",
      error: error.message,
    });
  }
};

const uploadsProductImageController=async(req,res)=>{
  try {
    const productId=req.params.productId;
    const file=req.file;
  

    const result=await productImagesModel.create({
     productId:productId,
    imageUrl:`http://localhost:9000/${file.path}`,

   });
    res.status(200).json({
      message:"file shared successfully",
      data:file,
    })
  } catch (error) {
    res.status(500).json({
      message:"Internal server Error",
      error:error.message,
    })
    
  }
}
module.exports = {
  createProductController,
  listAllProductController,
  listAllProductBYIdController,
  updateProductController,
  deleteProductController,
  uploadsProductImageController,
};
