import { Link } from "react-router-dom";

function PostCard({ post }) {
    return (
        <article className="post-card">
            <h2>{post.title}</h2>

            <p className="post-author">
                By {post.author?.name || "Unknown"}
            </p>

            <p className="post-date">
                {new Date(post.createdAt).toLocaleDateString()}
            </p>

            <p className="post-preview">
                {post.content.length > 150
                    ? `${post.content.substring(0, 150)}...`
                    : post.content}
            </p>

            <Link
                to={`/posts/${post._id}`}
                className="read-more"
            >
                Read More →
            </Link>
        </article>
    );
}

export default PostCard;