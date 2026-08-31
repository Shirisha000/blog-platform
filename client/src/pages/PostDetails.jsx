import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    getPost,
    getComments,
    createComment,
    deleteComment,
    deletePost
} from "../services/api";
import { useAuth } from "../context/AuthContext";

function PostDetails() {
    const { id } = useParams();
const navigate = useNavigate();

    const { token, user, isAuthenticated } = useAuth();

    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);

    const [commentText, setCommentText] = useState("");

    const [loading, setLoading] = useState(true);
    const [commentsLoading, setCommentsLoading] = useState(true);

    const [error, setError] = useState("");
    const [commentError, setCommentError] = useState("");

    const [submittingComment, setSubmittingComment] =
        useState(false);

    // Fetch post
    useEffect(() => {
        const fetchPost = async () => {
            try {
                const data = await getPost(id);

                if (data._id) {
                    setPost(data);
                } else {
                    setError(data.message || "Post not found");
                }
            } catch (error) {
                setError("Failed to load post");
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [id]);

    // Fetch comments
    useEffect(() => {
        const fetchComments = async () => {
            try {
                const data = await getComments(id);

                if (Array.isArray(data)) {
                    setComments(data);
                }
            } catch (error) {
                setCommentError("Failed to load comments");
            } finally {
                setCommentsLoading(false);
            }
        };

        fetchComments();
    }, [id]);

    // Add comment
    const handleCommentSubmit = async (e) => {
        e.preventDefault();

        if (!commentText.trim()) {
            return;
        }

        setSubmittingComment(true);
        setCommentError("");

        try {
            const data = await createComment(
                id,
                commentText,
                token
            );

            if (data.comment) {
                setComments([
                    data.comment,
                    ...comments
                ]);

                setCommentText("");
            } else {
                setCommentError(
                    data.message || "Failed to add comment"
                );
            }
        } catch (error) {
            setCommentError("Something went wrong");
        } finally {
            setSubmittingComment(false);
        }
    };

    // Delete comment
    const handleDeleteComment = async (commentId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this comment?"
        );

        if (!confirmed) return;

        try {
            const data = await deleteComment(
                commentId,
                token
            );

            if (
                data.message ===
                "Comment deleted successfully"
            ) {
                setComments(
                    comments.filter(
                        (comment) =>
                            comment._id !== commentId
                    )
                );
            } else {
                alert(
                    data.message ||
                        "Failed to delete comment"
                );
            }
        } catch (error) {
            alert("Something went wrong");
        }
    };
    const handleDeletePost = async () => {
    const confirmed = window.confirm(
        "Are you sure you want to delete this post?"
    );

    if (!confirmed) return;

    try {
        const data = await deletePost(id, token);

        if (data.message === "Post deleted successfully") {
            navigate("/");
        } else {
            alert(data.message || "Failed to delete post");
        }
    } catch (error) {
        alert("Something went wrong");
    }
};

    if (loading) {
        return (
            <p className="status-message">
                Loading post...
            </p>
        );
    }

    if (error) {
        return (
            <p className="error-message">
                {error}
            </p>
        );
    }

    return (
        <div className="post-details">

            {/* Post */}
            <article>
                <h1>{post.title}</h1>

                <div className="post-meta">
                    <span>
                        By{" "}
                        {post.author?.name ||
                            "Unknown"}
                    </span>

                    <span>
                        {new Date(
                            post.createdAt
                        ).toLocaleDateString()}
                    </span>
                </div>
                {user &&
    (post.author?._id === user._id ||
        post.author?._id === user.id) && (
        <div className="post-actions-details">
            <button
                onClick={() =>
                    navigate(`/edit-post/${post._id}`)
                }
            >
                Edit Post
            </button>

            <button
                className="delete-post-btn"
                onClick={handleDeletePost}
            >
                Delete Post
            </button>
        </div>
    )}

                <div className="post-content">
                    {post.content}
                </div>
            </article>


            {/* Comments */}
            <section className="comments-section">

                <h2>
                    Comments ({comments.length})
                </h2>


                {/* Add Comment */}
                {isAuthenticated ? (
                    <form
                        className="comment-form"
                        onSubmit={handleCommentSubmit}
                    >
                        <textarea
                            value={commentText}
                            onChange={(e) =>
                                setCommentText(
                                    e.target.value
                                )
                            }
                            placeholder="Write a comment..."
                            rows="4"
                        />

                        {commentError && (
                            <p className="error-message">
                                {commentError}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={submittingComment}
                        >
                            {submittingComment
                                ? "Posting..."
                                : "Post Comment"}
                        </button>
                    </form>
                ) : (
                    <p className="login-comment-message">
                        Please login to leave a comment.
                    </p>
                )}


                {/* Comment List */}
                <div className="comments-list">

                    {commentsLoading ? (
                        <p>
                            Loading comments...
                        </p>
                    ) : comments.length === 0 ? (
                        <p className="no-comments">
                            No comments yet. Be the first
                            to comment!
                        </p>
                    ) : (
                        comments.map((comment) => (
                            
                            <div
                                className="comment"
                                key={comment._id}
                            >
                                <div className="comment-header">
                                    <strong>
                                        {comment.author
                                            ?.name ||
                                            "Unknown"}
                                    </strong>

                                    <span>
                                        {new Date(
                                            comment.createdAt
                                        ).toLocaleDateString()}
                                    </span>
                                </div>

                                <p>
                                    {comment.content}
                                </p>

                                {user &&
    (comment.author?._id === user._id ||
        comment.author?._id === user.id) && (
        <button
            className="delete-comment"
            onClick={() =>
                handleDeleteComment(comment._id)
            }
        >
            Delete
        </button>
    )}
                            </div>
                        ))
                    )}

                </div>

            </section>
        </div>
    );
}

export default PostDetails;