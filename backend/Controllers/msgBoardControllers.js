const MsgBoard = require("../models/MsgBoardModel");
const mongoose = require("mongoose");

// GET
const getAllMsgBoards = async (req, res) => {
  const msgBoards = await MsgBoard.find({})
    .populate("creator", "userName email")
    .sort({ createdAt: -1 });
  
  res.status(200).json(msgBoards);
};

// GET one
const getSomeMsgBoard = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "无效ID" });
  }
  const msgBoard = await MsgBoard.findById(id);

  if (!msgBoard) {
    return res.status(400).json({ error: "当前没有留言板" });
  }
  res.status(200).json(msgBoard);
};

// POST
const createMsgBoard = async (req, res) => {
  const { title, description, settings } = req.body;
  const creator = req.user._id;

  let emptyFields = [];

  if (!title) emptyFields.push("title");
  if (!description) emptyFields.push("description");
  if (!creator) emptyFields.push("creator");

  if (emptyFields.length > 0) {
    return res
      .status(400)
      .json({ error: `请输入完整数据 ${emptyFields}`, emptyFields });
  }

  try {
    const msgBoard = await MsgBoard.create({
      title,
      description,
      creator,
      settings,
    });
    res.status(201).json(msgBoard);
  } catch (err) {
    res.status(400).json({ err: err.message });
  }
};

// DELETE
const deleteMsgBoard = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "No such web" });
  }
  const msgBoard = await MsgBoard.findOneAndDelete({ _id: id });

  if (!msgBoard) {
    return res.status(404).json({ error: "No such MsgBoard" });
  }
  res.status(200).json(msgBoard);
};

// UPDATE
const updateMsgBoard = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "No such web" });
  }
  const msgBoard = await MsgBoard.findOneAndUpdate(
    { _id: id },
    { ...req.body },
    { new: true }
  );

  if (!msgBoard) {
    return res.status(404).json({ error: "No such MsgBoard" });
  }
  res.status(200).json(msgBoard);
};

module.exports = {
  getAllMsgBoards,
  getSomeMsgBoard,
  createMsgBoard,
  deleteMsgBoard,
  updateMsgBoard,
};
