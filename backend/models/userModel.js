const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const validator = require("validator");

const Schema = mongoose.Schema;

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    unique: true,
  },
  userName: {
    type: String,
    default: "无名氏",
  },
  avatarUrl: {
    type: String,
    default: "/images/default-avatar.png",
  },
});

userSchema.statics.signup = async function (email, password) {
  if (!email || !password) throw Error("请填写所有数据");
  if (!validator.isEmail(email)) throw Error("邮箱格式不对");
  if (!validator.isStrongPassword(password)) throw Error("密码不够安全");

  const exists = await this.findOne({ email });

  if (exists) throw Error("邮箱已经存在");

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);

  const user = await this.create({ email, password: hash });

  return user;
};

userSchema.statics.login = async function (email, password) {
  if (!email || !password) throw Error("请填写所有数据");
  if (!validator.isEmail(email)) throw Error("邮箱格式不对");

  const user = await this.findOne({ email });
  if (!user) throw Error("该邮箱不存在");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw Error("该密码错误");

  return user;
};

module.exports = mongoose.model("User", userSchema);
