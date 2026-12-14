const softwareLightbox = document.querySelector("#software-lightbox");
const lightboxStage = softwareLightbox.querySelector(".lightbox-stage");
const lightboxImage = softwareLightbox.querySelector("img");
const resetButton = softwareLightbox.querySelector('[data-zoom="reset"]');

let zoom = 1;
let offsetX = 0;
let offsetY = 0;
let dragStartX = 0;
let dragStartY = 0;

function updateLightboxImage() {
    lightboxImage.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${zoom})`;
    lightboxImage.classList.toggle("zoomed", zoom > 1);
    resetButton.textContent = `${Math.round(zoom * 100)}%`;
}

function setZoom(nextZoom) {
    zoom = Math.min(5, Math.max(1, nextZoom));

    if (zoom === 1) {
        offsetX = 0;
        offsetY = 0;
    }

    updateLightboxImage();
}

function closeLightbox() {
    softwareLightbox.classList.remove("open");
    zoom = 1;
    offsetX = 0;
    offsetY = 0;
    updateLightboxImage();
}

document.querySelectorAll("#sobre-image img, #eletronica-image img, #software-image img, #resultados-image img").forEach((image) => {
    image.style.cursor = "zoom-in";

    image.addEventListener("click", () => {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        zoom = 1;
        offsetX = 0;
        offsetY = 0;
        updateLightboxImage();
        softwareLightbox.classList.add("open");
    });
});

softwareLightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);

softwareLightbox.querySelectorAll("[data-zoom]").forEach((button) => {
    button.addEventListener("click", (event) => {
        event.stopPropagation();

        if (button.dataset.zoom === "in") {
            setZoom(zoom + 0.25);
        } else if (button.dataset.zoom === "out") {
            setZoom(zoom - 0.25);
        } else {
            setZoom(1);
        }
    });
});

lightboxStage.addEventListener("wheel", (event) => {
    event.preventDefault();
    setZoom(zoom + (event.deltaY < 0 ? 0.25 : -0.25));
}, { passive: false });

lightboxImage.addEventListener("mousedown", (event) => {
    if (zoom === 1) return;

    event.preventDefault();
    dragStartX = event.clientX - offsetX;
    dragStartY = event.clientY - offsetY;
    lightboxImage.classList.add("dragging");
});

document.addEventListener("mousemove", (event) => {
    if (!lightboxImage.classList.contains("dragging")) return;

    offsetX = event.clientX - dragStartX;
    offsetY = event.clientY - dragStartY;
    updateLightboxImage();
});

document.addEventListener("mouseup", () => {
    lightboxImage.classList.remove("dragging");
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeLightbox();
    } else if (softwareLightbox.classList.contains("open") && event.key === "+") {
        setZoom(zoom + 0.25);
    } else if (softwareLightbox.classList.contains("open") && event.key === "-") {
        setZoom(zoom - 0.25);
    }
});