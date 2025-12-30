// Efek navbar saat scroll
window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");
    nav.style.background =
        window.scrollY > 50 ? "#a89780" : "transparent";
});

// Alert sambutan
window.onload = () => {
    console.log("Selamat datang di Portofolio Rosa Natasya");
};
/* ===============================
   NAVBAR SCROLL EFFECT
================================ */
window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {
        nav.style.background = "#ffffff";
        nav.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
    } else {
        nav.style.background = "transparent";
        nav.style.boxShadow = "none";
    }
});


/* ===============================
   FADE IN ANIMATION (PORTFOLIO)
================================ */
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    { threshold: 0.2 }
);

document.querySelectorAll(".portfolio-item, .card").forEach(item => {
    observer.observe(item);
});


/* ===============================
   ACTIVE NAVBAR LINK
================================ */
const navLinks = document.querySelectorAll("nav ul li a");
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.style.color = "#8f7f68";
        link.style.fontWeight = "600";
    }
});


/* ===============================
   SMOOTH SCROLL (kalau pakai anchor)
================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});


/* ===============================
   DEVELOPER MESSAGE
================================ */
window.onload = () => {
    console.log("✨ Portofolio Rosa Natasya berhasil dimuat");
};
