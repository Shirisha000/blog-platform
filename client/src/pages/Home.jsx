import { useEffect, useState } from "react";
import { getPosts } from "../services/api";
import PostCard from "../components/PostCard";

function Home() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const data = await getPosts();

                if (Array.isArray(data)) {
                    setPosts(data);
                } else {
                    setError(data.message || "Failed to load posts");
                }
            } catch (error) {
                setError("Something went wrong while loading posts");
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) {
        return <p className="status-message">Loading posts...</p>;
    }

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    return (
        <div className="home-container">
            <section className="hero">
                <h1>Welcome to BlogPlatform</h1>

                <p>
                    Read, write and share your thoughts with the community.
                </p>
            </section>

            <section className="posts-section">
                <h2>Latest Posts</h2>

                {posts.length === 0 ? (
                    <p>No posts available yet.</p>
                ) : (
                    <div className="posts-grid">
                        {posts.map((post) => (
                            <PostCard
                                key={post._id}
                                post={post}
                            />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default Home;