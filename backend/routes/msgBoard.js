const express = require("express");
const {
  getAllMsgBoards,
  getSomeMsgBoard,
  createMsgBoard,
  deleteMsgBoard,
  updateMsgBoard,
} = require("../Controllers/msgBoardControllers");
const requireAuth = require('../middleware/requireAuth')


const router = express.Router();

router.use(requireAuth)

// GET
router.get("/", getAllMsgBoards);
router.get("/:id", getSomeMsgBoard);

// POST
router.post("/", createMsgBoard);

// DELETE
router.delete("/:id", deleteMsgBoard);

// UPDATE
router.patch("/:id", updateMsgBoard);

module.exports = router;
