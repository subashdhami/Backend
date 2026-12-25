const orderModel = require("../model/order.model");

const createOrderController = async (req, res) => {
    try {
        const data = req.body;
        const result = await orderModel.create(data);
        res.status(201).json({
            success: true,
            message: "product created successfully",
            data: result,
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message: "Failed to create order",
            error: error.message,
     });
    }
};

module.exports = createOrderController;