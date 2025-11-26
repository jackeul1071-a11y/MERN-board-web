const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const requireAuth = async (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization) {
    return res.status(401).json({ error: "需要授权令牌" });
  }

  const token = authorization.split(" ")[1];

  try {
    const { _id } = jwt.verify(token, process.env.SECRET);

    req.user = await User.findOne({ _id }).select("_id");
    next();
  } catch (error) {
    console.log(error);
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ error: "令牌已过期" });
    } else if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ error: "无效的令牌" });
    } else {
      return res.status(401).json({ error: "认证失败" });
    }
  }
};

module.exports = requireAuth;
