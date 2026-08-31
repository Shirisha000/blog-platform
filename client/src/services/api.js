const API_URL = import.meta.env.VITE_API_URL;

export const registerUser = async (userData) => {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    return response.json();
};


export const loginUser = async (userData) => {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    return response.json();
};


export const getPosts = async () => {
    const response = await fetch(`${API_URL}/posts`);

    return response.json();
};


export const getPost = async (id) => {
    const response = await fetch(`${API_URL}/posts/${id}`);

    return response.json();
};


export const createPost = async (postData, token) => {
    const response = await fetch(`${API_URL}/posts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(postData)
    });

    return response.json();
};


export const updatePost = async (id, postData, token) => {
    const response = await fetch(`${API_URL}/posts/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(postData)
    });

    return response.json();
};


export const deletePost = async (id, token) => {
    const response = await fetch(`${API_URL}/posts/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.json();
};


export const getComments = async (postId) => {
    const response = await fetch(`${API_URL}/comments/${postId}`);

    return response.json();
};


export const createComment = async (postId, content, token) => {
    const response = await fetch(`${API_URL}/comments/${postId}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ content })
    });

    return response.json();
};


export const deleteComment = async (commentId, token) => {
    const response = await fetch(`${API_URL}/comments/${commentId}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.json();
};
export const getMyPosts = async (token) => {
    const response = await fetch(`${API_URL}/posts/my-posts`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.json();
};