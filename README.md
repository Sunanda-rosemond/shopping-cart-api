# Shopping Cart API

A RESTful backend system built with **NestJS + TypeScript** that simulates a retail shopping experience, including product catalogue, cart management, inventory reservation, checkout flow, and a discount engine.

---

## Features

- Product catalogue management (create, update, list)
- Inventory management with reservation model
- Shopping cart lifecycle (add/update/remove items)
- Checkout process with stock validation
- Rule-based discount engine
- In-memory persistence (no database required)
- Unit tests

---

## Approach

- **Reservation-based inventory system** to prevent overselling
- **Modular NestJS architecture** (Products, Cart, Inventory, Checkout, Discount)
- **Discount engine abstraction** for extensible promotions
- **Concurrency-aware design** (multiple carts competing for stock)
- Clean separation of concerns across services

---

## Tech Stack

- **NestJS**
- **TypeScript**
- **Jest**

---

## Getting Started

#### 1. Install dependencies

```bash
npm install
```

#### 2. Run the appliication

```bash
npm run start:dev
```

The API will be available at

```bash
http://localhost:3000
```

#### 3. Run the Tests

```bash
npm run test
```

## API Overview

1. Customer Endpoints
   1. Create cart  
      `POST /carts`
   2. Get cart details  
      `GET /carts/:cartId`
   3. Add item to cart  
      `POST /carts/:cartId/items`
   4. Update cart item quantity  
      `PATCH /carts/:cartId/items/:productId`
   5. Remove item from cart  
      `DELETE /carts/:cartId/items/:productId`
   6. Checkout cart  
      `POST /carts/:cartId/checkout`
   7. List products  
      `GET /products`
   8. Get product details  
      `GET /products/:productId`
   9. List discounts  
      `GET /discounts`
   10. Get discount details  
       `GET /discounts/:discountId`

2. Backoffice Endpoints
   1. Create product  
      `POST /admin/products`
   2. Update product  
      `PATCH /admin/products/:productId`
   3. Update product stock  
      `PATCH /admin/products/:productId/stock`
   4. Create discount  
      `POST /admin/discounts`
   5. Update discount  
      `PATCH /admin/discounts/:discountId``

## How it works

#### 1. Inventory Model

- Stock is reserved when items are added to cart
- Stock is committed only on checkout
- Prevents overselling across multiple carts

#### 2. Checkout Flow

- Validate stock availability
- Calculate subtotal
- Apply discounts
- Commit inventory
- Create order

#### 3. Discount Engine

- Percentage discounts
- Threshold-based discounts
- Product-specific discounts

## Project Structure

```javascript
  src/
    cart/
    products/
    inventory/
    checkout/
    discount/
```

## Documentation

See [`SOLUTION.md`](./SOLUTION.md) for:

- Detailed implementation approach
- Design decisions
- Assumptions
- Future improvements

## Notes

- Uses In-memory storage, data resets on restart
- No authentication implemented
- Checkout is simulated, no real payment integration

## Future Improvements

1. Persistence - Database integration

2. Concurrency - stock locking

3. Security - Authentication & authorization
