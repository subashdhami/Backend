const jwt = require("jsonwebtoken");

const signToken = (payload) => {
  const result = jwt.sign(payload, "secret", { expiresIn: "15m" });
  return result;
};
const verifyToken = (token) => {
  try {
    const result = jwt.verify(token, "secret");
    return result;
    console.log(result);
  } catch (error) {
    throw new Error(error.message);
  }
};
module.exports = { signToken, verifyToken };
