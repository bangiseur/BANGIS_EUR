
const treeContainer = document.getElementById("treeContainer");
const ornaments = document.getElementById("ornaments");
const decorationButtons = document.querySelectorAll("[data-decoration]");
const removeModeButton = document.getElementById("removeMode");

let selectedDecoration = "🧸";
let removeMode = false;

let myId = localStorage.getItem("visitorId");

if (!myId) {
    myId = crypto.randomUUID();
    localStorage.setItem("visitorId", myId);
}

decorationButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedDecoration = button.dataset.decoration;
        removeMode = false;
    });
});

removeModeButton.addEventListener("click", () => {
    removeMode = !removeMode;
});

treeContainer.addEventListener("click", event => {
    if (event.target.classList.contains("ornament")) {
        const owner = event.target.dataset.owner;

        if (removeMode && owner === myId) {
            event.target.remove();
        }

        return;
    }

    if (removeMode) return;

    const rect = treeContainer.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    const ornament = document.createElement("span");

    ornament.className = "ornament";
    ornament.textContent = selectedDecoration;
    ornament.style.left = x + "%";
    ornament.style.top = y + "%";
    ornament.dataset.owner = myId;

    ornaments.appendChild(ornament);
});
