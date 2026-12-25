const { Router } = require("express");
const {
  registerController,
  loginController,
  forgotPasswordController,
  resetPasswordController,
  updatePasswordController,
  deleteUserController,
} = require("../controller/auth.controller");
const isAuthenticated = require("../middleware/isAuthenticated");
const authRouter = Router();
authRouter.post("/register", registerController);
authRouter.post("/login", loginController);
authRouter.post("/forgotPassword", forgotPasswordController);
authRouter.post("/reset-password", resetPasswordController);
authRouter.delete("/delete",deleteUserController);
authRouter.patch(
  "/updatePassword/:id",
  isAuthenticated,
  updatePasswordController,
);

module.exports = authRouter;
