// ====== GLOBALS ======
let selectedSlots = [null, null];   // Crucible holds 2 items
let discovered = new Set();

// ====== UI ELEMENTS ======
const elementsPanel = document.getElementById("elements-panel");
const slotsContainer = document.getElementById("slots");
const logBox = document.getElementById("log");
const discoveredPanel = document.getElementById("discovered-panel");
const mixBtn = document.getElementById("mixBtn");
const clearBtn = document.getElementById("clearBtn");
const hintBtn = document.getElementById("hintBtn");

// =====================
//  RENDER ELEMENTS LIST
// =====================
function renderElements() {
    ELEMENTS.forEach(el => {
        const card = document.createElement("div");
        card.className = "element";
        card.draggable = true;

        card.innerHTML = `
            <div class="symbol">${el.id}</div>
            <div class="name">${el.name}</div>
        `;

        card.addEventListener("dragstart", e => {
            e.dataTransfer.setData("text/plain", el.id);
        });

        elementsPanel.appendChild(card);
    });
}

// =====================
// RENDER SLOTS (2 slots)
// =====================
function renderSlots() {
    slotsContainer.innerHTML = "";

    for (let i = 0; i < 2; i++) {
        const slot = document.createElement("div");
        slot.className = "slot";
        slot.dataset.index = i;

        slot.addEventListener("dragover", e => e.preventDefault());

        slot.addEventListener("drop", e => {
            const elementId = e.dataTransfer.getData("text/plain");
            const element = ELEMENTS.find(e => e.id === elementId);
            selectedSlots[i] = element;
            updateSlots();
        });

        slotsContainer.appendChild(slot);
    }
}

function updateSlots() {
    const slotDivs = document.querySelectorAll(".slot");

    slotDivs.forEach((slot, i) => {
        const el = selectedSlots[i];

        if (!el) {
            slot.innerHTML = "";
        } else {
            slot.innerHTML = `
                <div class="symbol">${el.id}</div>
                <div class="name">${el.name}</div>
            `;
        }
    });
}

// ===============
//  MIXING ENGINE
// ===============
function mixElements() {
    if (!selectedSlots[0] || !selectedSlots[1]) {
        log("❗ Add two elements before mixing.");
        return;
    }

    let a = selectedSlots[0].id;
    let b = selectedSlots[1].id;

    // Sorted combo key
    const key = [a, b].sort().join("+");

    if (KNOWN_RECIPES[key]) {
        const r = KNOWN_RECIPES[key];
        log(`🧪 Reaction successful: <b>${r.name}</b> (${r.formula})`);
        addDiscovered(r);
    } else {
        const guess = heuristicGuess(selectedSlots[0], selectedSlots[1]);
        log(`⚗️ No recipe found → heuristic result: <b>${guess}</b>`);
    }
}

// ======================
// HEURISTIC PREDICTIONS
// ======================
function heuristicGuess(a, b) {
    if (a.type === "metal" && b.type === "nonmetal") {
        return "Ionic Compound";
    }
    if (a.type === "nonmetal" && b.type === "nonmetal") {
        return "Covalent Compound";
    }
    if (a.props.state === b.props.state) {
        return `Mixture (${a.props.state})`;
    }
    return "Unstable mixture";
}

// ======================
// LOGGING SYSTEM
// ======================
function log(msg) {
    const line = document.createElement("div");
    line.innerHTML = msg;
    logBox.appendChild(line);
    logBox.scrollTop = logBox.scrollHeight;
}

// ===========================
// DISCOVERED SUBSTANCES PANEL
// ===========================
function addDiscovered(r) {
    if (discovered.has(r.name)) return;
    discovered.add(r.name);

    const card = document.createElement("div");
    card.className = "element";

    card.innerHTML = `
        <div class="symbol">${r.formula}</div>
        <div class="name">${r.name}</div>
    `;

    discoveredPanel.appendChild(card);
}

// ==============
// CLEAR BUTTON
// ==============
clearBtn.addEventListener("click", () => {
    selectedSlots = [null, null];
    updateSlots();
    log("🧹 Crucible cleared.");
});

// ==============
// HINT BUTTON
// ==============
hintBtn.addEventListener("click", () => {
    let unused = ELEMENTS.filter(e => !selectedSlots.includes(e));

    const suggestion = unused[Math.floor(Math.random() * unused.length)];

    log(`💡 Hint: Try mixing <b>${suggestion.name}</b> (${suggestion.id}) with something.`);
});

// ==============
// MIX BUTTON
// ==============
mixBtn.addEventListener("click", mixElements);

// ==============
// INIT GAME
// ==============
renderElements();
renderSlots();
