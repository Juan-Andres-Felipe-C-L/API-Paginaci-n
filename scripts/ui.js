import { getState, setState } from "./state.js";
import { loadArtworks } from "./service.js";

export function addPrevPageBtnEvent(action) {
    document.getElementById("prev-btn").addEventListener("click", async () => {
        await action();
        render();
    });
}

export function addNextPageBtnEvent(action) {
    document.getElementById("next-btn").addEventListener("click", async () => {
        await action();
        render();
    });
}

// SELECT
export function addSelectEvent() {
    const select = document.getElementById("items-per-page");

    select.addEventListener("change", async (e) => {
        setState("limit", Number(e.target.value));
        setState("page", 1);
        await loadArtworks();
        render();
    });
}

function getArtworkCard(art) {
    const imageUrl = art.image_id
        ? `https://www.artic.edu/iiif/2/${art.image_id}/full/843,/0/default.jpg`
        : "";

    return `
    <div class="artwork-card">
        <img class="obra" src="${imageUrl}" />
        <h2>${art.title}</h2>
        <div class="info">
            <p><strong>ID:</strong> ${art.id}</p>
            <p><strong>Autor:</strong> ${art.artist_title || "Desconocido"}</p>
            <p><strong>Fecha:</strong> ${art.date_display || "N/A"}</p>
        </div>
    </div>`;
}

export function render() {
    const container = document.getElementById("galeria");
    const loader = document.getElementById("loader");
    const errorDiv = document.getElementById("error");
    const pageInfo = document.getElementById("page-info");

    const artworks = getState("artworks");
    const loading = getState("loading");
    const error = getState("error");
    const page = getState("page");
    const totalPages = getState("totalPages");

    // Loader
    loader.style.display = loading ? "block" : "none";

    // Error
    if (error) {
    container.innerHTML = ""; // limpiar galería
    errorDiv.textContent = error;

    return;
    } else {
        errorDiv.textContent = "";
    }

    // Render
    container.innerHTML = "";
    artworks.forEach((art) => {
        container.innerHTML += getArtworkCard(art);
    });

    // Info página
    pageInfo.textContent = `Página ${page} de ${totalPages}`;

    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const prev10Btn = document.getElementById("prev-10-btn");
    const next10Btn = document.getElementById("next-10-btn");

    prevBtn.disabled = page <= 1;
    prev10Btn.disabled = page <= 1;

    nextBtn.disabled = page >= totalPages;
    next10Btn.disabled = page >= totalPages;

    if (loading) {
    container.innerHTML = "";
    }
}

export function addNext10BtnEvent(action) {
    document.getElementById("next-10-btn").addEventListener("click", async () => {
        await action();
        render();
    });
}

export function addPrev10BtnEvent(action) {
    document.getElementById("prev-10-btn").addEventListener("click", async () => {
        await action();
        render();
    });
}