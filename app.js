const material = document.querySelector("#material");
const quantity = document.querySelector("#quantity");
const price = document.querySelector("#price");
const printPrice = document.querySelector("#print-price");
const materialHelp = document.querySelector("#material-help");
const fileInput = document.querySelector("#model-file");
const dropZone = document.querySelector("#drop-zone");
const uploadTitle = document.querySelector("#upload-title");
const uploadHint = document.querySelector("#upload-hint");
const uploadNote = document.querySelector("#upload-note");
const continueButton = document.querySelector("#continue-button");
const shippingDialog = document.querySelector("#shipping-dialog");
const shippingForm = document.querySelector("#shipping-form");
const formMessage = document.querySelector("#form-message");

const materials = {
  pla: { name: "PLA", unitPrice: 12, description: "A smooth, versatile choice for everyday objects." },
  petg: { name: "PETG", unitPrice: 16, description: "A durable, slightly flexible material for hardworking parts." },
  resin: { name: "Resin", unitPrice: 22, description: "A crisp, detailed finish for small models and intricate designs." },
};

function updateEstimate() {
  const selected = materials[material.value];
  const amount = Math.min(20, Math.max(1, Number.parseInt(quantity.value, 10) || 1));
  quantity.value = String(amount);
  const subtotal = selected.unitPrice * amount;
  const total = subtotal + 6;
  printPrice.textContent = `$${subtotal.toFixed(2)}`;
  price.innerHTML = `$${Math.floor(total)}<span>.${String(Math.round((total % 1) * 100)).padStart(2, "0")}</span>`;
  materialHelp.textContent = selected.description;
}

function showFile(file) {
  if (!file) return;
  const extension = file.name.split(".").pop().toLowerCase();
  const allowedTypes = ["stl", "obj", "3mf", "step", "stp"];
  if (!allowedTypes.includes(extension)) {
    uploadTitle.textContent = "That file type isn’t supported";
    uploadHint.textContent = "Choose an STL, OBJ, 3MF, STEP, or STP file";
    uploadNote.textContent = "Your file has not been selected";
    fileInput.value = "";
    return;
  }
  if (file.size > 100 * 1024 * 1024) {
    uploadTitle.textContent = "This file is over 100 MB";
    uploadHint.textContent = "Choose a smaller model file";
    uploadNote.textContent = "Your file has not been selected";
    fileInput.value = "";
    return;
  }
  uploadTitle.textContent = file.name;
  uploadHint.textContent = "Ready for your print estimate";
  uploadNote.textContent = `${(file.size / (1024 * 1024)).toFixed(2)} MB · selected on this device`;
}

material.addEventListener("change", updateEstimate);
quantity.addEventListener("input", updateEstimate);
document.querySelector("#quantity-minus").addEventListener("click", () => {
  quantity.value = String(Math.max(1, Number.parseInt(quantity.value, 10) - 1));
  updateEstimate();
});
document.querySelector("#quantity-plus").addEventListener("click", () => {
  quantity.value = String(Math.min(20, Number.parseInt(quantity.value, 10) + 1));
  updateEstimate();
});
fileInput.addEventListener("change", () => showFile(fileInput.files[0]));

for (const eventName of ["dragenter", "dragover"]) {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.add("is-dragging");
  });
}
for (const eventName of ["dragleave", "drop"]) {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.remove("is-dragging");
  });
}
dropZone.addEventListener("drop", (event) => showFile(event.dataTransfer.files[0]));

continueButton.addEventListener("click", () => {
  formMessage.textContent = "";
  shippingDialog.showModal();
});
shippingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "Your demo order is ready to review. No information has been sent.";
  shippingForm.querySelector('button[type="submit"]').textContent = "Demo order ready ✓";
});

updateEstimate();
