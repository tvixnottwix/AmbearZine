const totalPages = 4;

const pages = Array.from(
    { length: totalPages },
    (_, i) => `./pages/page-${String(i + 1).padStart(2, "0")}.png`
);

pages.forEach(src => {
    const img = new Image();
    img.onerror = () => console.error("Cannot load:", src);
    img.src = src;
});

const pageFlip = new St.PageFlip(
    document.getElementById("book"),
    {
        width: 500,
        height: 700,
        size: "stretch",
        minWidth: 250,
        maxWidth: 500,
        minHeight: 350,
        maxHeight: 700,
        maxShadowOpacity: 0.5,
        showCover: true,
        startPage: 0,
        autoSize: true,
        usePortrait: true,
        mobileScrollSupport: false,
        flippingTime: 900,
        drawShadow: true
    }
);

pageFlip.loadFromImages(pages);

document.getElementById("prev").onclick = () => {
    pageFlip.flipPrev();
};

document.getElementById("next").onclick = () => {
    pageFlip.flipNext();
};

pageFlip.on("flip", (event) => {
    document.getElementById("page-number").textContent =
        `${event.data + 1} / ${totalPages}`;
});

document.getElementById("page-number").textContent =
    `1 / ${totalPages}`;

document.getElementById("fullscreen").onclick = () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.();
    } else {
        document.exitFullscreen?.();
    }
};

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") pageFlip.flipNext();
    if (event.key === "ArrowLeft") pageFlip.flipPrev();
});

