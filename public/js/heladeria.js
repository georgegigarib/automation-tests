document.addEventListener('DOMContentLoaded', () => {
  const btnAdd = document.getElementById('btn-add');
  const btnReset = document.getElementById('btn-reset');
  const btnConfirm = document.getElementById('btn-confirm');
  const cartItems = document.getElementById('cart-items');
  const totalPriceSpan = document.getElementById('total-price');
  const messageArea = document.getElementById('message-area');

  let total = 0;

  btnAdd.addEventListener('click', () => {
    const flavors = document.querySelectorAll('input[name="flavor"]:checked');
    const toppings = document.querySelectorAll('input[name="topping"]:checked');
    const quantityInput = document.getElementById('quantity');
    const quantity = parseFloat(quantityInput.value); // BUG: parseFloat accepts "2abc" as 2

    // BUG: Validation missing for name

    if (flavors.length === 0) {
      alert('Selecciona al menos un sabor');
      return;
    }

    // BUG: "Limon" button doesn't work (logic skips it if checked? or maybe just specific interaction)
    // Let's implement: if Limon is selected, it throws an error or ignores it
    let hasLimon = false;
    flavors.forEach((f) => {
      if (f.value === 'limon') hasLimon = true;
    });

    if (hasLimon) {
      console.log('Error: Limon stock logic undefined'); // BUG: Silent failure or weird behavior
      // It just doesn't add Limon specific logic? Or maybe we can make the button not respond.
      // Requirement says "Add to cart button doesn't work for specific flavor"
      return;
    }

    let itemPrice = 0;
    flavors.forEach((f) => (itemPrice += parseFloat(f.dataset.price)));
    toppings.forEach((t) => (itemPrice += parseFloat(t.dataset.price)));

    // BUG: Math calculation error.
    // If quantity is > 1, maybe we multiply incorrect?
    // Or maybe consistent floating point error
    let lineTotal = itemPrice * quantity;

    // BUG: Discount logic that is broken?
    // Let's stick to simple math error.
    // Example: it adds $1 extra for no reason if chocolate is selected
    let hasChocolate = false;
    flavors.forEach((f) => {
      if (f.value === 'chocolate') hasChocolate = true;
    });
    if (hasChocolate) {
      lineTotal = lineTotal + 10; // BUG: Huge extra charge for chocolate without warning
    }

    total += lineTotal;

    const li = document.createElement('li');
    li.textContent = `Helado (${quantity} x $${itemPrice.toFixed(2)}) - Subtotal: $${lineTotal.toFixed(2)}`;
    cartItems.appendChild(li);

    // BUG: Total doesn't update correctly in UI sometimes?
    // or formatting is weird
    totalPriceSpan.textContent = total; // BUG: Missing .toFixed(2), so it looks like 12.5000001
  });

  btnReset.addEventListener('click', () => {
    // BUG: Only clears flavors, not toppings or text inputs
    const flavors = document.querySelectorAll('input[name="flavor"]');
    flavors.forEach((f) => (f.checked = false));
    // Explicitly NOT clearing toppings or name or quantity
  });

  btnConfirm.addEventListener('click', () => {
    // BUG: Success message appears even if cart is empty
    messageArea.innerHTML = '<p class="success">¡Gracias por tu compra!</p>';
    messageArea.style.color = 'green'; // BUG: hardcoded color override logic?

    // BUG: State doesn't reset after purchase
  });
});
