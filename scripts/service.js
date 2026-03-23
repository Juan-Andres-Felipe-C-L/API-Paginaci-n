import { setState, getState } from "./state.js";
import { render } from "./ui.js";

const URL = "https://api.artic.edu/api/v1/artworks";

export async function loadArtworks() {
    try {
        setState("loading", true);
        setState("error", null);
        render();

        const limit = getState("limit");
        const page = getState("page");

        // Control de timeout (5s)
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);

        const res = await fetch(`${URL}?page=${page}&limit=${limit}`, {
            signal: controller.signal
        });

        clearTimeout(timeout);

        if (!res.ok) {
            throw new Error(`Error HTTP: ${res.status}`);
        }

        const data = await res.json();

        setState("artworks", data.data);
        setState("totalPages", data.pagination.total_pages);

    } catch (error) {
        if (error.name === "AbortError") {
            setState("error", "⏱️ La solicitud tardó demasiado. Intenta de nuevo.");
        } else if (error.message.includes("Failed to fetch")) {
            setState("error", "🌐 No hay conexión con la API.");
        } else {
            setState("error", "❌ No se pudieron cargar los datos.");
        }

    } finally {
        setState("loading", false);
        render();
    }
}

export async function goNextPage() {
    const currentPage = getState("page");
    const totalPages = getState("totalPages");

    if (currentPage < totalPages) {
        setState("page", currentPage + 1);
        await loadArtworks();
    }
}

export async function goPrevPage() {
    const currentPage = getState("page");

    if (currentPage > 1) {
        setState("page", currentPage - 1);
        await loadArtworks();
    }
}

export async function goNext10Pages() {
    const currentPage = getState("page");
    const totalPages = getState("totalPages");

    let newPage = currentPage + 10;

    if (newPage > totalPages) {
        newPage = totalPages;
    }

    setState("page", newPage);
    await loadArtworks();
}

export async function goPrev10Pages() {
    const currentPage = getState("page");

    let newPage = currentPage - 10;

    if (newPage < 1) {
        newPage = 1;
    }

    setState("page", newPage);
    await loadArtworks();
}