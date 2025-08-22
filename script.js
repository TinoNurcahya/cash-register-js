// =====================
// Global variables
// =====================
let price = 20;
let cid = [
  ["PENNY", 1.01],
  ["NICKEL", 2.05],
  ["DIME", 3.1],
  ["QUARTER", 4.25],
  ["ONE", 90],
  ["FIVE", 55],
  ["TEN", 20],
  ["TWENTY", 60],
  ["ONE HUNDRED", 100],
];

const cash = document.getElementById("cash");
const purchaseBtn = document.getElementById("purchase-btn");
const displayChangeDue = document.getElementById("change-due");

// =====================
// Function checkRegister
// =====================
const checkRegister = () => {
  if (cash.value === "") {
    alert("Please enter cash amount");
    return;
  }

  let cashInt = parseFloat(cash.value);
  let change = Number((cashInt - price).toFixed(2));
  let totalCid = Number(cid.reduce((total, sum) => total + sum[1], 0).toFixed(2));

  document.getElementById("change").innerHTML = `<b>Change:</b> ${change}`;

  if (cashInt < price) {
    alert("Customer does not have enough money to purchase the item");
    cash.value = "";
    return;
  }

  if (cashInt === price) {
    displayChangeDue.innerHTML = "<b>No change due - customer paid with exact cash</b>";
    cash.value = "";
    return;
  }

  let currencyUnit = {
    PENNY: 0.01,
    NICKEL: 0.05,
    DIME: 0.1,
    QUARTER: 0.25,
    ONE: 1,
    FIVE: 5,
    TEN: 10,
    TWENTY: 20,
    "ONE HUNDRED": 100,
  };

  let changeArr = [];

  for (let i = cid.length - 1; i >= 0; i--) {
    let coinName = cid[i][0];
    let coinTotal = cid[i][1];
    let coinValue = currencyUnit[coinName];
    let coinAmount = (coinTotal / coinValue).toFixed(0);
    let returnedCoins = 0;

    while (change >= coinValue && coinAmount > 0) {
      change = Number((change - coinValue).toFixed(2));
      coinAmount--;
      returnedCoins++;
    }

    if (returnedCoins > 0) {
      changeArr.push([coinName, returnedCoins * coinValue]);
    }
  }

  let changeSum = Number(changeArr.reduce((sum, coin) => sum + coin[1], 0).toFixed(2));

  if (change > 0) {
    displayChangeDue.innerHTML = "<b>Status: INSUFFICIENT_FUNDS</b>";
  } else if (changeSum < totalCid) {
    displayChangeDue.innerHTML =
      "Status: <b>OPEN</b> <br><br>" +
      changeArr.map((cash) => `<b>${cash[0]}</b>: $${cash[1].toFixed(2)} <br>`).join("");
  } else {
    displayChangeDue.innerHTML =
      "Status: <b>CLOSED</b> <br><br>" +
      changeArr.map((cash) => `<b>${cash[0]}</b>: $${cash[1].toFixed(2)} <br>`).join("");
  }

  cash.value = ""; // reset input
};

// =====================
// Event listeners
// =====================
purchaseBtn.addEventListener("click", checkRegister);
cash.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkRegister();
  }
});
