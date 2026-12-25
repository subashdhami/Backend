const { hashPassword, comparePassword } = require("../lib/bcrypt");
const { signToken, verifyToken } = require("../lib/jwt");
const sendMail = require("../lib/nodemailer");
const authModel = require("../model/auth.model");

const registerController = async (req, res) => {
  try {
    let data = req.body;
    const hashedPassword = await hashPassword(data.password);
    data = {
      ...data,
      password: hashedPassword,
    };

    const emailExists = await authModel.findOne({
      where: { email: data.email },
    });
    if (emailExists) {
      throw new Error("Account with this email already exist.");
    }

    const result = await authModel.create(data);
    let payload = {
      id: result.id,
      email: result.email,
      name: result.name,
    };
    const token = signToken(payload);
    await sendMail({
      to: data.email,
      subject: "welcome to Backend,",
      html: `<h1>welcome user</h1> <br> <a href=http://localhost:9000/auth/verify?token=${token}>Click</a>`,
    });
    res.status(201).json({
      message: "account register successfull",
      data: result,
      token: token,
    });
  } catch (error) {
    res.status(500).json({
      message: "internal server error ",
      error: error.message,
    });
  }
};

const verifyController = async (req, res) => {
  try {
    const token = req.query.token;
    const verifiedToken = verifyToken(token);
    await authModel.update(
      { isVerified: true },
      {
        where: {
          id: verifiedToken.id,
        },
      },
    );
    res.status(200).json({
      message: "user verified successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error verifying user",
      error: error.message,
    });
  }
};

const loginController = async (req, res, next) => {
  try {
    const data = req.body;
    const emailExists = await authModel.findOne({
      where: { email: data.email },
    });
    if (!emailExists) {
      const error = new Error("Invalid Credencial.");
      error.statusCode = 400;
      return next(error);
    }
    if (!emailExists.isVerified !== true) {
      throw new Error("please verify your email first.");
    }
    const isValidPassword = await comparePassword(
      data.password,
      emailExists.password,
    );
    if (!isValidPassword) {
      new Error("Invalid password");
    }
    res.status(200).json({
      message: "Login successful",
      data: emailExists,
    });
  } catch (error) {
    res.status(500).json({
      message: "internal server error ",
      error: error.message,
    });
  }
};
const forgotPasswordController = async (req, res) => {
  try {
    const email = req.body.email;
    const isValidUser = await authModel.findOne({ where: { email: email } });
    if (!isValidUser) {
      throw new Error(
        "Account with this email does not exist.Please register first",
      );
    }

    const payload = {
      id: isValidUser.id,
      email: isValidUser.email,
    };
    const token = signToken(payload);
    await sendMail({
      to: email,
      subject: "Forgot password",
      html: `<h1>You Reset Password URL: </h1> <br/> <a href=http://localhost:9000/auth/reset-password?token=${token}>Reset Password</a>`,
    });
    res.status(200).json({
      message: "Reset password email send successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "login failed internal server errror",
      error: error.message,
    });
  }
};
const resetPasswordController = async (req, res) => {
  try {
    const token = req.query.token;
    const password = req.body.password;
    const isValidToken = verifyToken(token);

    if (!isValidToken) {
      throw new Error("invalid token");
    }
    const result = await authModel.update(
      { password: password },
      {
        where: {
          id: isValidToken.id,
        },
      },
    );
    res.status(200).json({
      message: "password reset successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "internal server error ",
      error: error.message,
    });
  }
};
const updatePasswordController = async (req, res) => {
  try {
    const data = req.body;

    const id = req.params.id;

    const user = await authModel.findByPk(id);

    const comparedPassword = await comparePassword(
      data.oldpassword,
      user.password,
    );

    if (!comparedPassword) {
      throw new Error("Old Password is invalid");
    }

    const hashedPassword = await hashPassword(data.password);

    const result = await authModel.update(
      { password: hashedPassword },
      { where: { id: id } },
    );
    res.status(200).json({
      message: "Password updated Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
const deleteUserController = async (req, res) => {
  try {
    const id = req.id;
    const result = await authModel.destroy({
      where: { id: id },
    });

    res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
module.exports = {
  registerController,
  loginController,
  verifyController,
  forgotPasswordController,
  resetPasswordController,
  updatePasswordController,
  deleteUserController,
};
