const authModel = require("../model/auth.model");

const isAuthorized = (roles) => {
  return async (req, res, next) => {
    try {
      const id = req.id;

      const user = await authModel.findByPk(id);
      if (!roles.includes(user.role)) {
        res.status(403).json({
          message: "you are not authorized to do operation",
        });
      }
      next();
    } catch (error) {
      res.status(403).json({
        message: "you are not authorized to do operation ",
      });
    }
  };
};
module.exports = isAuthorized;
