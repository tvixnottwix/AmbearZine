const totalPages = 46;

const pages = Array.from(
    { length: totalPages },
    (_, i) => `./pages/page-${String(i + 1).padStart(2, "0")}.png`
);

const book = document.getElementById("book");

pages.forEach((src, i) => {
    const page = document.createElement("div");
    page.className = "page";

    const img = document.createElement("img");
    img.alt = `Page ${i + 1}`;
    img.onerror = () => console.error("Cannot load:", src);
    img.src = src;

    page.appendChild(img);
    book.appendChild(page);
});

const pageFlip = new St.PageFlip(
    book,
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

pageFlip.loadFromHTML(document.querySelectorAll(".page"));

function centerCovers(state) {
    const index = pageFlip.getCurrentPageIndex();
    const twoPages = pageFlip.getOrientation() === "landscape";
    const still = state !== "flipping";
    const backIsAlone = totalPages % 2 === 0;

    book.classList.toggle("on-front", twoPages && still && index === 0);
    book.classList.toggle(
        "on-back",
        twoPages && still && backIsAlone && index === totalPages - 1
    );
}

pageFlip.on("changeState", (event) => centerCovers(event.data));
pageFlip.on("changeOrientation", () => centerCovers(pageFlip.getState()));
centerCovers("read");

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

