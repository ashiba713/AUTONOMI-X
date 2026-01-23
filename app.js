let revenue = 10000;
let inventory = 500;
let risk = "Medium";

function runAI() {
  const goal = document.getElementById("goal").value;

  document.getElementById("decisions").classList.remove("hidden");
  document.getElementById("actions").classList.remove("hidden");
  document.getElementById("metrics").classList.remove("hidden");
  document.getElementById("learning").classList.remove("hidden");

  const decisions = [];
  const actions = [];

  if (goal === "profit") {
    decisions.push("Increase prices on high-demand items");
    decisions.push("Pause low-ROI ad campaigns");

    actions.push("Prices increased by 8%");
    actions.push("3 ad campaigns stopped");

    revenue += 1200;
    risk = "Low";
  }

  if (goal === "growth") {
    decisions.push("Launch aggressive ad campaigns");
    decisions.push("Lower prices for fast movers");

    actions.push("Ad budget increased");
    actions.push("Prices reduced by 5%");

    revenue += 2000;
    inventory -= 80;
    risk = "High";
  }

  if (goal === "risk") {
    decisions.push("Reduce ad spend");
    decisions.push("Liquidate slow inventory");

    actions.push("Inventory clearance sale launched");
    actions.push("Ad spend reduced");

    inventory -= 120;
    risk = "Low";
  }

  document.getElementById("decisionList").innerHTML =
    decisions.map(d => `<li>${d}</li>`).join("");

  document.getElementById("actionList").innerHTML =
    actions.map(a => `<li>${a}</li>`).join("");

  document.getElementById("revenue").innerText = revenue;
  document.getElementById("inventory").innerText = inventory;
  document.getElementById("risk").innerText = risk;

  document.getElementById("learningText").innerText =
    `AUTONOMI-X learned how "${goal}" strategies affect revenue, inventory, and risk for this store.`;
}