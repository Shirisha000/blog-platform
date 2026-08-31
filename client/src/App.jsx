import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import ProtectedRoute from "./components/ProtectedRoute";
import PostDetails from "./pages/PostDetails";
import MyPosts from "./pages/MyPosts";
import EditPost from "./pages/EditPost";
function App() {
    return (
        <>
            <Navbar />

            <main>
                <Routes>
                  

                    <Route path="/" element={<Home />} />
                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />
                    <Route
    path="/posts/:id"
    element={<PostDetails />}
/>
<Route element={<ProtectedRoute />}>
    <Route
        path="/create-post"
        element={<CreatePost />}
    />

    <Route
        path="/my-posts"
        element={<MyPosts />}
    />

    <Route
        path="/edit-post/:id"
        element={<EditPost />}
    />
</Route>
                </Routes>
            </main>
        </>
    );
}

export default App;