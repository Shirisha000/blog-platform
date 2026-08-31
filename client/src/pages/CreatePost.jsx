import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../services/api";
import { useAuth } from "../context/AuthContext";

function CreatePost() {
    const navigate = useNavigate();
   const { token } = useAuth();

    const [formData, setFormData] = useState({
        title: "",
        content: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const data = await createPost(formData, token);

            if (data.post) {
                navigate(`/posts/${data.post._id}`);
            } else {
                setError(data.message || "Failed to create post");
            }
        } catch (error) {
            setError("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-post-container">
            <form
                className="post-form"
                onSubmit={handleSubmit}
            >
                <h1>Create New Post</h1>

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
                    placeholder="Enter your post title"
                    required
                />

                <label>Content</label>

                <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    placeholder="Write your blog post..."
                    rows="12"
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Publishing..." : "Publish Post"}
                </button>
            </form>
        </div>
    );
}

export default CreatePost;