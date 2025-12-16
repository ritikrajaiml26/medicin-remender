// 🧑‍💻 Display username
const user = JSON.parse(localStorage.getItem("medicineUser"));
document.getElementById("userName").textContent = user ? user.name : "User";

// 🚪 Logout button
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("medicineUser");
  window.location.href = "index.html";
});

// 🩺 Medicine Handling
const form = document.getElementById("medicineForm");
const tableBody = document.querySelector("#medicineTable tbody");
const reminderSound = document.getElementById("reminderSound");
let medicines = JSON.parse(localStorage.getItem("medicines")) || [];

// ➕ Add Medicine
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("medicineName").value;
  const dosage = document.getElementById("dosage").value;
  const time = document.getElementById("medicineTime").value;

  const med = { name, dosage, time, taken: false };
  medicines.push(med);
  localStorage.setItem("medicines", JSON.stringify(medicines));
  form.reset();
  displayMedicines();
});

// 📋 Display Table
function displayMedicines() {
  tableBody.innerHTML = "";
  medicines.forEach((m, i) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${m.name}</td>
      <td>${m.dosage}</td>
      <td>${m.time}</td>
      <td class="${m.taken ? "status-taken" : "status-pending"}">
        ${m.taken ? "Taken" : "Pending"}
      </td>
      <td>
        <button class="action-btn" onclick="markTaken(${i})">✅ Taken</button>
        <button class="edit-btn" onclick="editMedicine(${i})">✏️ Edit</button>
        <button class="delete-btn" onclick="deleteMedicine(${i})">🗑 Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
  updateSummary();
}
displayMedicines();

// ✅ Mark as Taken
function markTaken(index) {
  medicines[index].taken = true;
  localStorage.setItem("medicines", JSON.stringify(medicines));
  displayMedicines();
}

// ✏️ Edit Medicine
function editMedicine(index) {
  const med = medicines[index];
  document.getElementById("medicineName").value = med.name;
  document.getElementById("dosage").value = med.dosage;
  document.getElementById("medicineTime").value = med.time;

  medicines.splice(index, 1);
  localStorage.setItem("medicines", JSON.stringify(medicines));
  displayMedicines();
}

// 🗑 Delete Medicine
function deleteMedicine(index) {
  const confirmDelete = confirm(`Are you sure you want to delete "${medicines[index].name}"?`);
  if (confirmDelete) {
    medicines.splice(index, 1);
    localStorage.setItem("medicines", JSON.stringify(medicines));
    displayMedicines();
  }
}

// 🔔 Reminder System
setInterval(() => {
  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(
    now.getMinutes()
  ).padStart(2, "0")}`;

  medicines.forEach((m) => {
    if (m.time === currentTime && !m.taken) {
      reminderSound.play(); // play sound
      alert(`💊 It's time to take your medicine: ${m.name} (${m.dosage})`);
    }
  });
}, 60000);

// 📊 Update Summary
function updateSummary() {
  const total = medicines.length;
  const taken = medicines.filter((m) => m.taken).length;
  const pending = total - taken;

  document.getElementById("totalMeds").textContent = total;
  document.getElementById("takenMeds").textContent = taken;
  document.getElementById("pendingMeds").textContent = pending;
}
