// DOM Elements
const quantityStep = document.getElementById("quantityStep");
const priceStep = document.getElementById("priceStep");
const resultsStep = document.getElementById("resultsStep");

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");

const nextToPriceBtn = document.getElementById("nextToPrice");
const backToQuantityBtn = document.getElementById("backToQuantity");
const calculateElasticityBtn = document.getElementById("calculateElasticity");
const backToPriceBtn = document.getElementById("backToPrice");
const newAnalysisBtn = document.getElementById("newAnalysis");

// Input fields
const q1Input = document.getElementById("q1");
const q2Input = document.getElementById("q2");
const p1Input = document.getElementById("p1");
const p2Input = document.getElementById("p2");

// Result fields
const deltaQResult = document.getElementById("deltaQResult");
const deltaPResult = document.getElementById("deltaPResult");
const epValue = document.getElementById("epValue");
const epCategory = document.getElementById("epCategory");
const interpretationText = document.getElementById("interpretationText");
const recommendationText = document.getElementById("recommendationText");
const resultEmoji = document.getElementById("resultEmoji");

// Navigation functions
nextToPriceBtn.addEventListener("click", function () {
  if (validateQuantityInputs()) {
    quantityStep.classList.add("hidden");
    priceStep.classList.remove("hidden");

    step1.classList.remove("active");
    step1.classList.add("completed");
    step2.classList.add("active");
  }
});

backToQuantityBtn.addEventListener("click", function () {
  priceStep.classList.add("hidden");
  quantityStep.classList.remove("hidden");

  step2.classList.remove("active");
  step1.classList.add("active");
  step1.classList.remove("completed");
});

calculateElasticityBtn.addEventListener("click", function () {
  if (validatePriceInputs()) {
    calculateAndDisplayResults();
    priceStep.classList.add("hidden");
    resultsStep.classList.remove("hidden");

    step2.classList.remove("active");
    step2.classList.add("completed");
    step3.classList.add("active");
  }
});

backToPriceBtn.addEventListener("click", function () {
  resultsStep.classList.add("hidden");
  priceStep.classList.remove("hidden");

  step3.classList.remove("active");
  step2.classList.add("active");
  step2.classList.remove("completed");
});

newAnalysisBtn.addEventListener("click", function () {
  // Reset form
  q1Input.value = "";
  q2Input.value = "";
  p1Input.value = "";
  p2Input.value = "";

  // Reset steps
  resultsStep.classList.add("hidden");
  quantityStep.classList.remove("hidden");

  step3.classList.remove("active");
  step2.classList.remove("completed");
  step1.classList.add("active");
});

// Validation functions
function validateQuantityInputs() {
  if (!q1Input.value || !q2Input.value) {
    alert("Bro, isi dulu kedua data kuantitasnya! Jangan ditelentangin 😅");
    return false;
  }

  if (parseFloat(q1Input.value) <= 0) {
    alert("Q1 harus lebih dari 0 dong! Jangan ngaco 😜");
    return false;
  }

  return true;
}

function validatePriceInputs() {
  if (!p1Input.value || !p2Input.value) {
    alert("Woi, data harganya mana? Jangan lupa diisi! 💸");
    return false;
  }

  if (parseFloat(p1Input.value) <= 0) {
    alert("Harga awal harus lebih dari 0! Gratisan kali ye? 🤔");
    return false;
  }

  return true;
}

// Calculation functions
function calculatePercentageChange(oldValue, newValue) {
  return ((newValue - oldValue) / oldValue) * 100;
}

function calculateElasticity(deltaQ, deltaP) {
  return deltaQ / deltaP;
}

function calculateAndDisplayResults() {
  const q1 = parseFloat(q1Input.value);
  const q2 = parseFloat(q2Input.value);
  const p1 = parseFloat(p1Input.value);
  const p2 = parseFloat(p2Input.value);

  // Calculate percentage changes
  const deltaQ = calculatePercentageChange(q1, q2);
  const deltaP = calculatePercentageChange(p1, p2);

  // Calculate elasticity
  const ep = calculateElasticity(deltaQ, deltaP);
  const absEp = Math.abs(ep);

  // Display results
  deltaQResult.textContent = `${deltaQ.toFixed(2)}%`;
  deltaPResult.textContent = `${deltaP.toFixed(2)}%`;
  epValue.textContent = ep.toFixed(2);

  // Determine category and set interpretation (Gen Z style)
  let category = "";
  let interpretation = "";
  let recommendation = "";
  let emoji = "😎";

  if (!isFinite(ep)) {
    category = "ELASTIS SEMPURNA! 😱";
    interpretation =
      "WADIDAW! Barang lu super sensitif banget! Cuma naik harga dikit, pembeli langsung kabur semua. Kayaknya barang lu punya banyak saingan yang lebih murah nih.";
    recommendation =
      "Jangan coba-coba naikin harga! Mending fokus ke diskon atau bundling. Atau bikin alasan kuat kenapa barang lu worth it.";
    emoji = "😱";
  } else if (absEp > 1) {
    category = "ELASTIS BANGET! 🤑";
    interpretation =
      "Harga naik dikit, yang beli langsung berkurang banyak. Biasanya gini nih kalo barangnya fancy kayak iPhone, sneakers hype, atau barang yang gampang dicari penggantinya.";
    recommendation =
      "Main aman aja bro! Mending kasih diskon atau promo biar pembeli tetep loyal. Jangan asal naikin harga nanti sepi!";
    emoji = "🤑";
  } else if (absEp === 1) {
    category = "PAS BANGET! ⚖️";
    interpretation =
      "Harga naik, jumlah pembeli turun pas. Pendapatan total lu tetep stabil. Lumayan chill sih kondisinya.";
    recommendation =
      "Bisa eksperimen dikit dengan harga. Naik atau turunin gapapa, hasilnya ya balance aja. Cocok buat uji coba strategi.";
    emoji = "⚖️";
  } else if (absEp > 0 && absEp < 1) {
    category = "GA SENSITIF 😬";
    interpretation =
      "Harga naik? Ya tetep aja dibeli! Biasanya barang kayak gini tuh kebutuhan pokok kayak nasi, pulsa, atau BBM. Mau mahal tetep dicari.";
    recommendation =
      "Bisa naikin harga pelan-pelan bro! Tapi jangan sampe kesannya ngerampok ya. Pembeli tetep bakal beli sih, tapi jangan dieksploitasi.";
    emoji = "😬";
  } else if (absEp === 0) {
    category = "BATU! 🧍";
    interpretation =
      "Harga mau naik turun kayak roller coaster, yang beli tetep segitu aja! Biasanya barang kayak gini tuh super penting kayak obat-obatan atau kebutuhan darurat.";
    recommendation =
      "Bisa naikin harga buat nambah profit, tapi inget etika ya! Jangan sampe dimanfaatin buat cari untung gede-gedean.";
    emoji = "🧍";
  } else {
    category = "ANEH NIH! 😵‍💫";
    interpretation =
      "Hmm... datanya kayaknya ada yang aneh nih. Coba cek lagi inputnya, jangan-jangan ada yang kelebihan nol atau typo.";
    recommendation =
      "Cek lagi data yang lu masukin. Pastiin angka-angkanya bener dan masuk akal. Jangan sampe salah input!";
    emoji = "😵‍💫";
  }

  // Set category and texts
  epCategory.textContent = category;
  interpretationText.textContent = interpretation;
  recommendationText.textContent = recommendation;
  resultEmoji.textContent = emoji;

  // Set badge color based on category
  if (
    category.includes("ELASTIS SEMPURNA") ||
    category.includes("ELASTIS BANGET")
  ) {
    epCategory.className = "category-badge bg-warning text-dark";
  } else if (category.includes("PAS BANGET")) {
    epCategory.className = "category-badge bg-info text-white";
  } else if (category.includes("GA SENSITIF") || category.includes("BATU")) {
    epCategory.className = "category-badge bg-success text-white";
  } else {
    epCategory.className = "category-badge bg-secondary text-white";
  }
}
