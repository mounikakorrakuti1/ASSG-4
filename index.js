const {
    fetchUser,
    fetchPosts,
    fetchRecommendations
} = require("./utils/api");

const toCamelCase = require("./utils/transform");

async function getUserProfile(userId) {
    try {

        // Step 1: Fetch user first
        const user = await fetchUser(userId);

        // Step 2:
        // Posts depend on user
        // Recommendations are independent

        const postsPromise = fetchPosts(user.id);

        const recommendationsPromise = fetchRecommendations();

        // Step 3:
        // Handle recommendation failure gracefully

        const [postsResult, recommendationsResult] =
            await Promise.allSettled([
                postsPromise,
                recommendationsPromise
            ]);

        const posts =
            postsResult.status === "fulfilled"
                ? postsResult.value
                : [];

        const recommendations =
            recommendationsResult.status === "fulfilled"
                ? recommendationsResult.value
                : [];

        // Step 4: Merge data

        const combinedData = {
            user,
            posts,
            recommendations
        };

        // Step 5: Convert snake_case to camelCase

        return toCamelCase(combinedData);

    } catch (error) {
        console.error("Error:", error.message);
    }
}

getUserProfile(1)
    .then(data => {
        console.log(JSON.stringify(data, null, 2));
    });