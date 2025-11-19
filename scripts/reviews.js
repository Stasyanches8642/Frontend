function loadReviews() {
    const saved = localStorage.getItem("reviews");
    return saved ? JSON.parse(saved) : [];
}

function saveReviews(reviews) {
    localStorage.setItem("reviews", JSON.stringify(reviews));
}

function createReviewCard(review, index) {
    const template = document.getElementById("reviewTemplate");
    const card = template.cloneNode(true);
    card.style.display = "block";
    card.dataset.index = index;

    card.querySelector(".review-name").textContent = review.name;
    card.querySelector(".review-rating").textContent = `Оценка: ${review.rating}`;
    card.querySelector(".review-comment").textContent = review.comment;
    card.querySelector(".review-visit").textContent = `Дата визита: ${review.visitDate}`;

    card.querySelector(".edit-btn").addEventListener("click", () => editReview(index));

    card.querySelector(".delete-btn").addEventListener("click", () => deleteReview(index));

    return card;
}

function renderReviews() {
    const reviews = loadReviews();
    const container = document.getElementById("reviewsContainer");
    container.innerHTML = "";

    reviews.forEach((rev, i) => {
        container.appendChild(createReviewCard(rev, i));
    });
}

function editReview(index) {
    const reviews = loadReviews();
    const review = reviews[index];

    const name = prompt("Имя:", review.name);
    const rating = prompt("Оценка (1–5):", review.rating);
    const visitDate = prompt("Дата визита (ГГГГ-ММ-ДД):", review.visitDate);
    const comment = prompt("Комментарий:", review.comment);

    if (!name || !comment || !rating || !visitDate) return;

    const ratingNum = Number(rating);
    if (ratingNum < 1 || ratingNum > 5) {
        alert("Оценка должна быть от 1 до 5!");
        return;
    }

    reviews[index] = {
        name,
        rating: ratingNum,
        visitDate,
        comment
    };

    saveReviews(reviews);
    renderReviews();
}

function deleteReview(index) {
    const confirmed = confirm("Вы уверены, что хотите удалить этот отзыв?");

    if (!confirmed) return;

    const reviews = loadReviews();
    reviews.splice(index, 1);
    saveReviews(reviews);
    renderReviews();
}

window.addEventListener("DOMContentLoaded", () => {
    const today = new Date().toISOString().split("T")[0];
    document.querySelector("input[name='visitDate']").setAttribute("max", today);

    const form = document.getElementById("reviewForm");
    const ratingInput = document.querySelector("input[name='rating']");

    ratingInput.addEventListener("input", () => {
        let value = Number(ratingInput.value);

        if (value < 1) ratingInput.value = 1;
        if (value > 5) ratingInput.value = 5;
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = form.name.value.trim();
        const rating = Number(form.rating.value);
        const visitDate = form.visitDate.value;
        const comment = form.comment.value.trim();

        if (rating < 1 || rating > 5) {
            alert("Оценка должна быть от 1 до 5!");
            return;
        }

        const reviews = loadReviews();
        reviews.push({ name, rating, visitDate, comment });
        saveReviews(reviews);
        form.reset();
        renderReviews();
    });

    renderReviews();
});
