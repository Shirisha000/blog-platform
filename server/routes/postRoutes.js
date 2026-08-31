const express = require("express");

const {
    createPost,
    getPosts,
    getPost,
    getMyPosts,
    updatePost,
    deletePost
} = require("../controllers/postController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/", getPosts);
router.get("/my-posts", protect, getMyPosts);
router.get("/:id", getPost);

// Protected routes
router.post("/", protect, createPost);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

module.exports = router;