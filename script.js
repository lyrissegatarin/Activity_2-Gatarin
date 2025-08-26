document.getElementById("generate-btn").addEventListener("click", function() {
    const name = document.getElementById("name").value;
    const job = document.getElementById("job-title").value;
    const bio = document.getElementById("bio").value;
    const color = document.getElementById("fav-color").value;

    // Preview
    document.getElementById("preview-name").textContent = name || "Your Name";
    document.getElementById("preview-job").textContent = job || "Your Job";

    // Final card
    const finalCard = document.querySelector(".final-card");
    finalCard.style.backgroundColor = color;

    document.getElementById("final-name").textContent = name;
    document.getElementById("final-job").textContent = job;
    document.getElementById("final-bio").textContent = bio;
});

// Like button
const heart = document.querySelector(".heart-icon");
const likeText = document.querySelector(".like-text");
const likeCount = document.querySelector(".like-count");
let count = 0;
let liked = false;

heart.addEventListener("click", function() {
    liked = !liked;
    if (liked) {
        heart.classList.add("liked");
        count++;
    } else {
        heart.classList.remove("liked");
        count--;
    }
    likeCount.textContent = count + (count === 1 ? " like" : " likes");
});
