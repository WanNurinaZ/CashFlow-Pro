
function getInput(id) {
    return Number(document.getElementById(id).value);
}

function formatRM(amount) {
    return "RM" + amount.toLocaleString("en-MY", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function calculateCashFlow() {

    const cogs = getInput("cogs");
    const inventory = getInput("inventory");
    const sales = getInput("sales");
    const receivables = getInput("receivables");
    const payables = getInput("payables");
    const currentAssets = getInput("currentAssets");
    const currentLiabilities = getInput("currentLiabilities");

    // Check the financial inputs
    if (
        cogs <= 0 ||
        sales <= 0 ||
        currentLiabilities <= 0 ||
        inventory < 0 ||
        receivables < 0 ||
        payables < 0 ||
        currentAssets < 0
    ) {
        alert("Please enter valid financial information.");
        return;
    }

    // Calculate working capital ratios
    const dio = (inventory / cogs) * 365;
    const dso = (receivables / sales) * 365;
    const dpo = (payables / cogs) * 365;

    // Calculate Cash Conversion Cycle
    const ccc = dio + dso - dpo;

    // Calculate liquidity ratios
    const currentRatio = currentAssets / currentLiabilities;

    const quickRatio =
        (currentAssets - inventory) / currentLiabilities;

    // Calculate Net Working Capital
    const workingCapital = currentAssets - currentLiabilities;

    // Display results
    document.getElementById("dio").textContent =
        dio.toFixed(2) + " days";

    document.getElementById("dso").textContent =
        dso.toFixed(2) + " days";

    document.getElementById("dpo").textContent =
        dpo.toFixed(2) + " days";

    document.getElementById("ccc").textContent =
        ccc.toFixed(2) + " days";

    document.getElementById("currentRatio").textContent =
        currentRatio.toFixed(2) + " : 1";

    document.getElementById("quickRatio").textContent =
        quickRatio.toFixed(2) + " : 1";

    document.getElementById("workingCapital").textContent =
        formatRM(workingCapital);

    // Update scenario analysis
    calculateScenario();
}

function calculateScenario() {

    const sales = getInput("sales");
    const reductionDays = getInput("reductionDays");

    const dio = getInput("inventory") / getInput("cogs") * 365;
    const dso = getInput("receivables") / sales * 365;
    const dpo = getInput("payables") / getInput("cogs") * 365;

    if (
        sales <= 0 ||
        reductionDays < 0 ||
        !Number.isFinite(reductionDays)
    ) {
        alert("Please enter valid scenario information.");
        return;
    }

    // Calculate estimated cash released
    const dailyCreditSales = sales / 365;
    const cashReleased = dailyCreditSales * reductionDays;

    // Calculate new DSO and CCC
    const newDSO = dso - reductionDays;
    const newCCC = dio + newDSO - dpo;

    document.getElementById("cashReleased").textContent =
        formatRM(cashReleased);

    document.getElementById("newCCC").textContent =
        newCCC.toFixed(2) + " days";
}

// Display initial calculations when the website opens
window.onload = function () {
    calculateCashFlow();
};
