import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                BlogPlatform
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>

                {isAuthenticated ? (
                    <>
                        <Link to="/create-post">Create Post</Link>

                        <Link to="/my-posts">My Posts</Link>

                        <span className="welcome">
                            Hi, {user?.name}
                        </span>

                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;