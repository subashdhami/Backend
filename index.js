const express = require("express");
const { connectDB } = require("./config/database");
const productRouter = require("./routes/product.routes");
const orderRouter = require("./routes/order.routes");
const authRouter = require("./routes/auth.routes");

const path = require("path");
const errorHandler = require("./middleware/errorHandler");

const app = express();
connectDB();
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "./uploads")));

const PORT = 9000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use("/products", productRouter);
app.use("/orders", orderRouter);
app.use("/auth", authRouter);
app.use("/login", authRouter);

app.use(errorHandler);
// const data=[];

// app.get("/test",(req,res)=>{
//    const data=req.body;
//    //console.log(data);
//    res.status[201].json({
//     name:data.name,
//     email:data.email,
//    })

// });
// app.post("/test",(req,res)=>{
//     res.status(200).json({
// message:"Data createdsuccessfully",
// })
// });
