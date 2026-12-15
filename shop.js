(() => {
  const dialog = document.querySelector("[data-bag]");
  const opener = document.querySelector("[data-open-bag]");
  const count = document.querySelector("[data-bag-count]");
  const items = document.querySelector("[data-bag-items]");
  const status = document.querySelector("[data-shop-status]");
  const buttons = [...document.querySelectorAll("[data-product]")];
  const products = buttons.map(button => ({
    id: button.dataset.product,
    name: button.closest(".product").querySelector("h3").textContent,
    button,
  }));
  const storageKey = "aestage-demo-bag";

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
  const bag = new Map(products.map(({ id }) => [
    id,
    Number.isInteger(saved[id]) && saved[id] > 0 ? Math.min(saved[id], 99) : 0,
  ]));

  function renderBag() {
    count.textContent = [...bag.values()].reduce((total, quantity) => total + quantity, 0);
    items.replaceChildren();
    for (const { id, name } of products) {
      const quantity = bag.get(id);
      if (!quantity) continue;

      const row = document.createElement("div");
      row.className = "bag-row";
      const label = document.createElement("div");
      label.textContent = name;
      const detail = document.createElement("small");
      detail.textContent = `Quantity: ${quantity}`;
      label.append(detail);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Remove one";
      remove.setAttribute("aria-label", `Remove one ${name}`);
      remove.addEventListener("click", () => {
        const rowIndex = [...items.children].indexOf(row);
        update(id, -1);
        const controls = items.querySelectorAll("button");
        (controls[Math.min(rowIndex, controls.length - 1)] || dialog.querySelector("button")).focus();
      });
      row.append(label, remove);
      items.append(row);
    }
    if (!items.childElementCount) items.textContent = "Your bag is empty.";
  }

  function update(id, change) {
    bag.set(id, Math.min(99, bag.get(id) + change));
    try { localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(bag))); } catch {}
    renderBag();
  }

  for (const { id, name, button } of products) {
    button.hidden = false;
    button.setAttribute("aria-label", `Add ${name} to bag`);
    button.addEventListener("click", () => {
      if (bag.get(id) === 99) {
        status.textContent = `Your bag already contains 99 of ${name}.`;
        return;
      }
      update(id, 1);
      status.textContent = `Added ${name}. Quantity in bag: ${bag.get(id)}.`;
    });
  }

  renderBag();
  opener.hidden = false;
  opener.addEventListener("click", () => dialog.showModal());
})();
