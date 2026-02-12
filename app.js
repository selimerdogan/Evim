const companies = [
  { id: "fuzulev", name: "Fuzulev", feeRate: 0.095, preDeliveryRate: 0.33 },
  { id: "birevim", name: "Birevim", feeRate: 0.082, preDeliveryRate: 0.35 },
  { id: "eminevim", name: "Emin Evim", feeRate: 0.089, preDeliveryRate: 0.3 },
];

const currencyFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

const companySettings = document.getElementById("company-settings");
const form = document.getElementById("calculator-form");
const resultsBody = document.getElementById("results-body");
const formMessage = document.getElementById("form-message");

function buildCompanySettings() {
  companies.forEach((company) => {
    const card = document.createElement("article");
    card.className = "company-card";

    card.innerHTML = `
      <h3>${company.name}</h3>
      <div class="field">
        <label>
          Organizasyon Ücreti (%)
          <input type="number" min="0" max="20" step="0.1" value="${(company.feeRate * 100).toFixed(1)}" data-company="${company.id}" data-field="feeRate" />
        </label>
      </div>
      <div class="field">
        <label>
          Teslimat Öncesi Ödeme Oranı (%)
          <input type="number" min="0" max="100" step="1" value="${Math.round(company.preDeliveryRate * 100)}" data-company="${company.id}" data-field="preDeliveryRate" />
        </label>
      </div>
    `;

    companySettings.appendChild(card);
  });
}

function updateCompanyValues() {
  companySettings.querySelectorAll("input").forEach((input) => {
    const company = companies.find((item) => item.id === input.dataset.company);
    if (!company) return;

    const numericValue = Number(input.value);
    if (input.dataset.field === "feeRate") {
      company.feeRate = numericValue / 100;
    } else {
      company.preDeliveryRate = numericValue / 100;
    }
  });
}


function validateBaseInputs(base) {
  if (base.term <= 0) return "Vade 0'dan büyük olmalıdır.";
  if (base.amount <= 0) return "Finansman tutarı 0'dan büyük olmalıdır.";
  if (base.downPayment < 0) return "Peşinat negatif olamaz.";
  if (base.downPayment > base.amount) return "Peşinat, finansman tutarından büyük olamaz.";
  if (base.deliveryMonth > base.term) return "Teslimat ayı, vade ayını geçemez.";
  return "";
}

function calculateCompanyResult(base, company) {
  const financedAmount = Math.max(base.amount - base.downPayment, 0);
  const fee = financedAmount * company.feeRate;
  const principalMonthly = financedAmount / base.term;
  const supportAdjustedMonthly = Math.max(principalMonthly - base.monthlySupport, 0);

  const deliveryLimitedMonths = Math.min(base.deliveryMonth, base.term);
  const requiredBeforeDelivery = financedAmount * company.preDeliveryRate;
  const payUntilDelivery = Math.max(requiredBeforeDelivery, supportAdjustedMonthly * deliveryLimitedMonths);

  const totalCost = base.downPayment + fee + supportAdjustedMonthly * base.term;

  return {
    name: company.name,
    fee,
    monthly: supportAdjustedMonthly,
    payUntilDelivery,
    totalCost,
  };
}

function renderResults(results) {
  resultsBody.innerHTML = "";
  const bestCost = Math.min(...results.map((item) => item.totalCost));

  results.forEach((result) => {
    const row = document.createElement("tr");
    const bestClass = result.totalCost === bestCost ? "best" : "";

    row.innerHTML = `
      <td class="${bestClass}">${result.name}</td>
      <td>${currencyFormatter.format(result.fee)}</td>
      <td>${currencyFormatter.format(result.monthly)}</td>
      <td>${currencyFormatter.format(result.payUntilDelivery)}</td>
      <td class="${bestClass}">${currencyFormatter.format(result.totalCost)}</td>
    `;

    resultsBody.appendChild(row);
  });
}

function calculateAndRender(event) {
  if (event) event.preventDefault();

  updateCompanyValues();

  const base = {
    amount: Number(document.getElementById("amount").value),
    downPayment: Number(document.getElementById("downPayment").value),
    term: Number(document.getElementById("term").value),
    deliveryMonth: Number(document.getElementById("deliveryMonth").value),
    monthlySupport: Number(document.getElementById("monthlySupport").value),
  };

  const validationError = validateBaseInputs(base);

  if (validationError) {
    formMessage.textContent = validationError;
    formMessage.classList.add("warning");
    resultsBody.innerHTML = "";
    return;
  }

  formMessage.textContent = "";
  formMessage.classList.remove("warning");

  const results = companies.map((company) => calculateCompanyResult(base, company));
  renderResults(results);
}

buildCompanySettings();
form.addEventListener("submit", calculateAndRender);
form.addEventListener("input", calculateAndRender);
companySettings.addEventListener("input", calculateAndRender);
calculateAndRender();
