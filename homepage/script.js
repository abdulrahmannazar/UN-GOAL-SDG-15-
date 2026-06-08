document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".theme-switcher button");
    const videos = document.querySelectorAll(".background-video");
    const description = document.querySelector(".text-section p");

    // Descriptions for each video
    const videoDescriptions = {
        "video1": "Immerse yourself in the untamed beauty of nature. This theme brings the raw, serene, and breathtaking wilderness to life, creating a tranquil yet powerful ambiance for your website. Let the wild speak to you.",
        "video2": "Watch as a dedicated group of ants tirelessly work together, showcasing the incredible strength of teamwork in nature. These tiny creatures remind us that collaboration and persistence are the keys to building a thriving ecosystem",
        "video3": "Reforestation and conservation efforts are crucial for our planet's future."
    };

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const selectedVideo = button.getAttribute("data-video");

            // Remove "active" class from all videos
            videos.forEach(video => video.classList.remove("active"));

            // Add "active" class to the selected video
            document.getElementById(selectedVideo).classList.add("active");

            // Update the description text
            description.textContent = videoDescriptions[selectedVideo];
        });
    });
});
