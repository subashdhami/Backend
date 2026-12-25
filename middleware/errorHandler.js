const errorHandler = (err, req, res, next) => {
    
        const statusCode=err.statusCode || 500;
        const error=err.message || "Internal Server Error";
    console.log(error);
        res.status(statusCode).json({
            message:error,
        })
    next();
};
module.exports=errorHandler;