// Checkpoint B — personalized stock filter page
import { items } from "./items.js";

export function renderItems(list) {
  const target = document.querySelector("#list");
  target.innerHTML = "";

  for (const item of list) {
    const row = document.createElement("li");
    row.className = "entry";
    row.textContent = `${item.name} - ${item.price} EGP`;
    target.append(row);
  }
}

export function matching() {
  return items.filter((item) => item.inStock === false);
}

export function start() {
  renderItems(items);

  document.querySelector("#pick").addEventListener("click", () => {
    renderItems(matching());
  });
}

start();
