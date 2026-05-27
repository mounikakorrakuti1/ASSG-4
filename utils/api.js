const axios = require("axios");
const withTimeout = require("./timeout");

const BASE_URL = "https://jsonplaceholder.typicode.com";

async function fetchUser(userId) {
    const response = await withTimeout(
        axios.get(`${BASE_URL}/users/${userId}`)
    );

    return response.data;
}

async function fetchPosts(userId) {
    const response = await withTimeout(
        axios.get(`${BASE_URL}/posts?userId=${userId}`)
    );

    return response.data;
}

async function fetchRecommendations() {
    // Simulated recommendation API
    return withTimeout(
        new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    data: [
                        "Node.js Course",
                        "JavaScript Patterns",
                        "Backend Architecture"
                    ]
                });
            }, 2000);
        })
    ).then(res => res.data);
}

module.exports = {
    fetchUser,
    fetchPosts,
    fetchRecommendations
};