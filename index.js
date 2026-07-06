
const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

hiddenElements.forEach(element => observer.observe(element));


const cards = document.querySelectorAll(".track .card");

const positions = [
    "far-left",
    "near-left",
    "active",
    "near-right",
    "far-right"
];

let start = 0;

function updateCarousel() {

    cards.forEach(card => {
        card.className = "card";
    });

    cards.forEach((card, i) => {
        const position = positions[(i - start + cards.length) % cards.length];
        card.classList.add(position);
    });
}

updateCarousel();

setInterval(() => {
    start = (start + 1) % cards.length;
    updateCarousel();
}, 5000);