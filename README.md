# Dynamic Shopping Cart
 
A simple vanilla JavaScript shopping cart. Add products with a name and price, remove them individually, and see the total update live.
 
## Files
 
- `index.html` — page structure and form inputs
- `styles.css` — basic styling
- `script.js` — cart logic (add, remove, validate, update total)

## Features
 
- **Add a product** — enter a name and price, click "Add Product" (or press Enter in either field). It appears in the cart list and the total updates.
- **Remove a product** — click "Remove" next to any item. The total updates accordingly.
- **Input validation**:
  - Empty product name → error shown, nothing added
  - Empty or non-numeric price → error shown, nothing added
  - Price ≤ 0 → error shown, nothing added
- **Total price** is rounded to 2 decimal places and clamped at 0 to avoid floating-point drift or negative display.
