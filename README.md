# AETHER // FORGE — Interactive Hardware & Workstation Store

An interactive, full-featured **Mini E-Commerce Web Application** built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** following all guidelines from **InternCircle Fullstack Web Development — Project 05**.

## Key Features
1. **48-Item Hardware Catalogue with Real Product Photography:** Dynamic rendering from a structured `products` JS array across 10 categories (`Keyboards`, `Peripherals`, `Displays`, `Connectivity`, `Storage`, `Desk Setup`, `Lighting`, `Audio`, `Tools`, `Stationery`) with live search, category filters, and price/name sorting.
2. **Unified Page Scroll & Responsive Layout:** The cart expands naturally with the main page flow so scrolling works seamlessly from top to bottom without trapped inner scrollbars.
3. **Interactive Cart, Tiered 5% Discount & Totals Engine:**
   - Cart state keyed strictly by `product.id` (`addToCart`, `changeQuantity`, `removeItem`) and persisted in `localStorage`.
   - Subtotals computed via `Array.reduce()`, automatic `₹40` delivery fee below `₹500` (free at `₹500+`), an automatic **5% tier discount** when `subtotal > ₹2,700`, and currency formatted via `toLocaleString('en-IN', { style: 'currency', currency: 'INR' })`.
4. **End-to-End Post-Checkout Receipt & Print System:**
   - **Step 1 (Review):** Native HTML5 `<dialog>` checkout preview summarizing line items, 5% tier discount, delivery fees, and optional recipient label (zero payment/card details collected).
   - **Step 2 (Simulate Order Placement):** Confirms the demonstration order, archives it into `localStorage` **Order History**, clears the active cart, and generates an **Official Printable Receipt**.
   - **Step 3 (Print / Download Receipt):** Includes a single-page `@media print` stylesheet (`window.print()`) so printing or saving as PDF outputs a clean, 1-page paper invoice, plus a `.txt` receipt download button and past-order reprint archive.

## How to Run
1. Open the `aether-forge-store` folder in **VS Code**.
2. Right-click `index.html` and select **Open with Live Server** (or open `index.html` directly in any browser).


## vercel link
https://kinetic-gear-e-commerce.vercel.app/
