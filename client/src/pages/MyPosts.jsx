import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyPosts, deletePost } from "../services/api";
import { useAuth } from "../context/AuthContext";

function MyPosts() {
    const { token } = useAuth();

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMyPosts = async () => {
            try {
                const data = await getMyPosts(token);

                if (Array.isArray(data)) {
                    setPosts(data);
                } else {
                    setError(data.message || "Failed to load posts");
                }
            } catch (error) {
                setError("Something went wrong");
            } finally {
                setLoading(false);
            }
        };

        fetchMyPosts();
    }, [token]);

    const handleDelete = async (postId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this post?"
        );

        if (!confirmed) return;

        try {
            const data = await deletePost(postId, token);

            if (data.message === "Post deleted successfully") {
                setPosts(
                    posts.filter((post) => post._id !== postId)
                );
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
                Loading your posts...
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
        <div className="my-posts-container">
            <div className="my-posts-header">
                <div>
                    <h1>My Posts</h1>
                    <p>Manage the posts you have created.</p>
                </div>

                <Link
                    to="/create-post"
                    className="create-post-btn"
                >
                    + Create Post
                </Link>
            </div>

            {posts.length === 0 ? (
                <div className="empty-posts">
                    <h2>No posts yet</h2>

                    <p>
                        Start writing your first blog post.
                    </p>

                    <Link to="/create-post">
                        Create your first post
                    </Link>
                </div>
            ) : (
                <div className="my-posts-list">
                    {posts.map((post) => (
                        <article
                            className="my-post-card"
                            key={post._id}
                        >
                            <div>
                                <h2>{post.title}</h2>

                                <p className="post-date">
                                    {new Date(
                                        post.createdAt
                                    ).toLocaleDateString()}
                                </p>

                                <p className="post-preview">
                                    {post.content.length > 180
                                        ? `${post.content.substring(
                                              0,
                                              180
                                          )}...`
                                        : post.content}
                                </p>
                            </div>

                            <div className="post-actions">
                                <Link
                                    to={`/posts/${post._id}`}
                                >
                                    View
                                </Link>

                                <Link
                                    to={`/edit-post/${post._id}`}
                                >
                                    Edit
                                </Link>

                                <button
                                    onClick={() =>
                                        handleDelete(post._id)
                                    }
                                >
                                    Delete
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyPosts;