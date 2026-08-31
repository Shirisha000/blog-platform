const express = require("express");

const {
    createComment,
    getComments,
    deleteComment
} = require("../controllers/commentController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Get comments for a post
router.get("/:postId", getComments);

// Add comment
router.post("/:postId", protect, createComment);

// Delete comment
router.delete("/:id", protect, deleteComment);

module.exports = router;