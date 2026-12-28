// 13-forms — keep the data in an array and redraw the page
export function readForm() {
  return {
    name: document.querySelector("#name").value.trim(),
    price: Number(document.querySelector("#price").value),
  };
}

export function clearForm() {
  document.querySelector("#name").value = "";
  document.querySelector("#price").value = "";
}

export function renderList(items) {
  const list = document.querySelector("#list");
  list.innerHTML = "";

  for (const item of items) {
    const card = document.createElement("li");
    card.className = "card";

    const heading = document.createElement("h3");
    heading.textContent = item.name;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `${item.price} EGP`;

    card.append(heading);
    card.append(price);
    list.append(card);
  }
}

const wiredForms = new WeakSet();

export function wireForm() {
  const form = document.querySelector("#product-form");
  if (wiredForms.has(form)) {
    return;
  }
  wiredForms.add(form);

  const items = [];
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const item = readForm();
    const error = document.querySelector("#error");

    if (item.name === "") {
      error.textContent = "Give the product a name.";
      return;
    }

    if (document.querySelector("#price").value.trim() === "" || !Number.isFinite(item.price) || item.price <= 0) {
      error.textContent = "Give the product a price.";
      return;
    }

    error.textContent = "";
    items.push(item);
    renderList(items);
    clearForm();
  });
}

wireForm();
