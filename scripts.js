const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
const errorMessage = document.getElementById('error-message');
 
let totalPrice = 0;


// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}
 
// Function to remove an item
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}

// Show a validation error message
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
}
 

function clearError() {
  errorMessage.hidden = true;
  errorMessage.textContent = '';
}

// Function to add a product to the cart
function addProduct() {
  const name = productNameInput.value.trim();
  const priceValue = productPriceInput.value;
  const price = parseFloat(priceValue);
 
  // Edge case: empty name
  if (name === '') {
    showError('Please enter a product name.');
    return;
  }
 
  // Edge case: empty, non-numeric, or invalid price
  if (priceValue === '' || isNaN(price)) {
    showError('Please enter a valid price.');
    return;
  }
 
  // Edge case: negative or zero price
  if (price <= 0) {
    showError('Price must be greater than $0.');
    return;
  }
 
  clearError();
 
  // Build the cart list item
  const li = document.createElement('li');
  li.dataset.price = price.toFixed(2);
 
  const label = document.createElement('span');
  label.textContent = `${name} - $${price.toFixed(2)}`;
 
  const removeButton = document.createElement('button');
  removeButton.textContent = 'Remove';
  removeButton.className = 'remove-btn';
  removeButton.addEventListener('click', removeItem);
 
  li.appendChild(label);
  li.appendChild(removeButton);
  cart.appendChild(li);
 
  updateTotalPrice(price);
 
  // Reset inputs for the next entry
  productNameInput.value = '';
  productPriceInput.value = '';
  productNameInput.focus();
}
 

addProductButton.addEventListener('click', addProduct);
 
// Allow pressing Enter in either field to add the product
productNameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addProduct();
});
productPriceInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addProduct();
});
 