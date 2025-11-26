const input = document.getElementById("input_adress");
const box = document.getElementById("autocomplete");

let debounceTimer = null;

input.addEventListener("input", () => {
    const q = input.value.trim();

    if (!q) {
        box.innerHTML = "";
        return;
    }

    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        fetchSuggestions(q);
    }, 500);
});

async function fetchSuggestions(query) {
    try {
        const res = await fetch(`https://pakkeboks.aleksanderstrand2.workers.dev/suggestions?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        renderSuggestions(data.addresses);
    } catch (e) {
        console.error("Error:", e);
    }
}

function renderSuggestions(list) {
    box.innerHTML = "";

    if (!Array.isArray(list) || list.length === 0) return;

    list.forEach(addr => {
        const text = addr.display_name || addr.formatted || (
            [
                addr.street_name,
                addr.house_number,
                addr.letter,
                addr.postal_code,
                addr.city
            ].filter(Boolean).join(" ")
        );

        const el = document.createElement("div");
        el.textContent = text;

        el.addEventListener("click", () => {
            input.value = text;
            box.innerHTML = "";
        });

        box.appendChild(el);
    });
}

let map = L.map('map').setView([59.9139, 10.7380], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

function test() {
    document.querySelector(".selector_map").style.display = "block";
    map.invalidateSize(); // leaflet fix for hidden maps
}