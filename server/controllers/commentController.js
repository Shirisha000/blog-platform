const Comment = require("../models/Comment");
const Post = require("../models/Post");

// Add a comment
const createComment = async (req, res) => {
    try {
        const { content } = req.body;
        const { postId } = req.params;

        // Check whether post exists
        const post = await Post.findById(postId);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const comment = await Comment.create({
            content,
            author: req.userId,
            post: postId
        });

        const populatedComment = await comment.populate(
            "author",
            "name email"
        );

        res.status(201).json({
            message: "Comment added successfully",
            comment: populatedComment
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// Get comments for a post
const getComments = async (req, res) => {
    try {
        const { postId } = req.params;

        const comments = await Comment.find({
            post: postId
        })
            .populate("author", "name email")
            .sort({ createdAt: -1 });

        res.json(comments);

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// Delete comment
const deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        // Only comment author can delete
        if (comment.author.toString() !== req.userId) {
            return res.status(403).json({
                message: "You can only delete your own comments"
            });
        }

        await comment.deleteOne();

        res.json({
            message: "Comment deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


module.exports = {
    createComment,
    getComments,
    deleteComment
};