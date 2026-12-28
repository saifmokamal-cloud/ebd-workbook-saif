// 12-dom-write — create, remove and update product cards
export function addProduct(name, price) {
  const card = document.createElement("li");
  card.className = "card";

  const heading = document.createElement("h3");
  heading.textContent = name;

  const priceText = document.createElement("p");
  priceText.className = "price";
  priceText.textContent = `${price} EGP`;

  card.append(heading);
  card.append(priceText);
  document.querySelector("#list").append(card);
}

export function removeProduct(name) {
  const cards = Array.from(document.querySelectorAll("#list .card"));
  const card = cards.find((item) => item.querySelector("h3").textContent === name);
  if (card) {
    card.remove();
  }
}

export function markSoldOut(name) {
  const cards = Array.from(document.querySelectorAll("#list .card"));
  const card = cards.find((item) => item.querySelector("h3").textContent === name);
  if (card) {
    card.classList.add("sold-out");
  }
}

export function clearProducts() {
  const list = document.querySelector("#list");
  while (list.firstElementChild) {
    list.firstElementChild.remove();
  }
}

export function wireButtons() {
  document.querySelector("#add").addEventListener("click", () => {
    addProduct("Notebook", 45);
  });

  document.querySelector("#reset").addEventListener("click", () => {
    clearProducts();
  });
}

wireButtons();

// Connect the page's buttons when the module loads in the browser.
wireButtons();
