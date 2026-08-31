import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getPost, updatePost } from "../services/api";
import { useAuth } from "../context/AuthContext";

function EditPost() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { token } = useAuth();

    const [formData, setFormData] = useState({
        title: "",
        content: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Get existing post
    useEffect(() => {
        const fetchPost = async () => {
            try {
                const data = await getPost(id);

                if (data._id) {
                    setFormData({
                        title: data.title,
                        content: data.content
                    });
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

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSaving(true);

        try {
            const data = await updatePost(
                id,
                formData,
                token
            );

            if (data.post) {
                navigate(`/posts/${id}`);
            } else {
                setError(
                    data.message || "Failed to update post"
                );
            }
        } catch (error) {
            setError("Something went wrong");
        } finally {
            setSaving(false);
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
        <div className="create-post-container">
            <form
                className="post-form"
                onSubmit={handleSubmit}
            >
                <h1>Edit Post</h1>

                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}

                <label>Title</label>

                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

                <label>Content</label>

                <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    rows="12"
                    required
                />

                <div className="edit-actions">
                    <button
                        type="submit"
                        disabled={saving}
                    >
                        {saving
                            ? "Saving..."
                            : "Save Changes"}
                    </button>

                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={() =>
                            navigate(`/posts/${id}`)
                        }
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EditPost;