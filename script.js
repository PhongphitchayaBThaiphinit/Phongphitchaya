const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

const scroller = document.querySelector(".works-scroller");
const prevBtn = document.getElementById("works-prev");
const nextBtn = document.getElementById("works-next");

if (scroller && prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
        scroller.scrollBy({ left: -340, behavior: "smooth" });
    });
    nextBtn.addEventListener("click", () => {
        scroller.scrollBy({ left: 340, behavior: "smooth" });
    });
}

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

if (lightbox && lightboxImg && lightboxClose) {
    let isZoomed = false;

    const setZoom = (zoomed) => {
        isZoomed = zoomed;
        lightboxImg.classList.toggle("zoomed", isZoomed);
        lightboxImg.style.transform = isZoomed ? "scale(1.85)" : "scale(1)";
        lightboxImg.style.cursor = isZoomed ? "zoom-out" : "zoom-in";
    };

    const openLightbox = (src, alt) => {
        setZoom(false);
        lightboxImg.src = src;
        lightboxImg.alt = alt || "";
        if (lightboxCaption) lightboxCaption.textContent = alt || "";
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
    };

    const closeLightbox = () => {
        setZoom(false);
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
    };

    document.querySelectorAll('#works img, img[data-lightbox="true"]').forEach((img) => {
        img.style.cursor = "zoom-in";
        img.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            openLightbox(img.currentSrc || img.src, img.alt);
        });
    });

    lightboxImg.addEventListener("click", (e) => {
        e.stopPropagation();
        setZoom(!isZoomed);
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
    });
}