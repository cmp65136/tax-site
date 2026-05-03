// ================= TAX CALCULATOR =================
const taxInput = document.getElementById("taxamount");
const billInput = document.getElementById("billamount");
const taxResult = document.getElementById("taxresult");
const totalResult = document.getElementById("totalresult");

// ================= TIP ELEMENTS =================
const tipForm = document.getElementById("tipform");
const tipInput = document.getElementById("tipamount");
const tipDollarInput = document.getElementById("tipdollars");
const tipResult = document.getElementById("tipresult");
const finalTotalResult = document.getElementById("finaltotalresult");

const tipButtons = document.querySelectorAll(".tip-btn");
const tipMethodRadios = document.querySelectorAll('input[name="tip-method"]');

// ================= TIP STATE =================
let activeTipPercent = null;
let activeTipDollars = null;

// Disable tip inputs/buttons initially
tipInput.disabled = true;
tipDollarInput.disabled = true;
tipButtons.forEach(btn => btn.disabled = true);

// ================= EVENT LISTENERS =================

// Calculate button / form submit
document.getElementById("taxForm").addEventListener("submit", function (event) {
    event.preventDefault();
    calculateTax();
    recalculateTip();
});

// Live updates when bill or tax changes
billInput.addEventListener("input", function () {
    calculateTax();
    recalculateTip();
});

taxInput.addEventListener("input", function () {
    calculateTax();
    recalculateTip();
});

// Recalculate when tip method changes
tipMethodRadios.forEach(radio => {
    radio.addEventListener("change", recalculateTip);
});

// Tip form submit
tipForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const percent = parseFloat(tipInput.value);
    const dollars = parseFloat(tipDollarInput.value);

    if (!isNaN(dollars) && dollars > 0) {
        activeTipDollars = dollars;
        activeTipPercent = null;
        tipInput.value = "";
        tipButtons.forEach(btn => btn.classList.remove("active"));
    } else if (!isNaN(percent) && percent > 0) {
        activeTipPercent = percent;
        activeTipDollars = null;
        tipDollarInput.value = "";
        tipButtons.forEach(btn => btn.classList.remove("active"));
    } else {
        return;
    }

    applyTip(activeTipPercent, activeTipDollars);
});

// Preset tip buttons
tipButtons.forEach(button => {
    button.addEventListener("click", function () {
        const percent = parseFloat(this.dataset.tip);

        tipButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        tipInput.value = percent;
        tipDollarInput.value = "";

        activeTipPercent = percent;
        activeTipDollars = null;

        applyTip(activeTipPercent, activeTipDollars);
    });
});

// Clear tip inputs when user starts typing in the opposite field
tipInput.addEventListener("input", function () {
    if (this.value) {
        tipDollarInput.value = "";
    }
});

tipDollarInput.addEventListener("input", function () {
    if (this.value) {
        tipInput.value = "";
        tipButtons.forEach(btn => btn.classList.remove("active"));
    }
});

// ================= FUNCTIONS =================

function calculateTax() {
    const salesTax = parseFloat(taxInput.value);
    const billAmount = parseFloat(billInput.value);

    if (isNaN(salesTax) || isNaN(billAmount)) {
        taxResult.textContent = "";
        totalResult.textContent = "";
        return;
    }

    taxResult.textContent = `$${(billAmount * salesTax).toFixed(2)}`;
    totalResult.textContent = `$${(billAmount + billAmount * salesTax).toFixed(2)}`;

    // Enable tip inputs/buttons
    tipInput.disabled = false;
    tipDollarInput.disabled = false;
    tipButtons.forEach(btn => btn.disabled = false);
}

function recalculateTip() {
    if (activeTipPercent !== null || activeTipDollars !== null) {
        applyTip(activeTipPercent, activeTipDollars);
    }
}

function applyTip(tipPercent, tipDollars) {
    const billSubtotal = parseFloat(billInput.value);
    const totalWithTax = parseFloat(totalResult.textContent.replace("$", ""));

    if (isNaN(billSubtotal) || isNaN(totalWithTax)) return;

    let tipAmount = 0;

    if (tipDollars !== null && !isNaN(tipDollars)) {
        tipAmount = tipDollars;
    } else if (tipPercent !== null && !isNaN(tipPercent)) {
        const percent = tipPercent > 1 ? tipPercent / 100 : tipPercent;
        const tipMethod = document.querySelector('input[name="tip-method"]:checked').value;
        const tipBase = tipMethod === "pre" ? billSubtotal : totalWithTax;
        tipAmount = tipBase * percent;
    }

    tipResult.textContent = `$${tipAmount.toFixed(2)}`;
    finalTotalResult.textContent = `$${(totalWithTax + tipAmount).toFixed(2)}`;

    animateTotals();
}

function animateTotals() {
    tipResult.classList.add("total-update");
    finalTotalResult.classList.add("total-update");

    setTimeout(() => {
        tipResult.classList.remove("total-update");
        finalTotalResult.classList.remove("total-update");
    }, 250);
}