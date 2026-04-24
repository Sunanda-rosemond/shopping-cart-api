# Solution

## Implementation Approach

This project implements a RESTful shopping cart API using NestJS and TypeScript.

The application is split into focused modules:

- ProductsModule manages products.
- InventoryModule manages stock levels and stock reservations.
- CartModule manages customer carts and cart items.
- DiscountModule manages discount rules and discount calculation.
- CheckoutModule coordinates checkout, order creation, discount application, and inventory updates.

The system uses in-memory repositories instead of a real database, as required by the exercise.

A reservation-based inventory approach is used:

- Adding an item to a cart reserves stock.
- Updating/removing an item adjusts the reservation.
- Checkout commits reserved stock and updates inventory.
- If checkout fails, stock is not committed.
- Inactive carts release reserved stock after the configured expiry period.

The discount engine is rule-based and supports multiple discount types, such as percentage, threshold, and product-specific discounts. This keeps discount logic separate from checkout logic and makes the engine easier to extend.

Customer-facing endpoints allow users to view products, manage carts, and checkout. Backoffice-style endpoints allow product, stock, and discount management.

## How to Run the Application

Install dependencies:

npm install

Start the application in development mode:

npm run start:dev

The API will run locally, usually at:

http://localhost:3000

Build the application:

npm run build

Run the built application:

npm run start:prod

## How to Run the Tests

Run the test suite:

npm run test

Run tests in watch mode:

npm run test:watch

Run test coverage:

npm run test:cov

## Assumptions Made

- No authentication or authorization is implemented.
- Backoffice and customer APIs are separated by route naming only, not by enforced roles.
- All persistence is in-memory and will reset when the application restarts.
- No real payment provider is integrated; checkout is simulated.
- Product stock is managed through the inventory module rather than a database.
- Stock reservations are used to reduce overselling risk across multiple active carts.
- Checkout validates stock again before committing inventory.
- Discount rules are applied automatically during checkout.
- Discounts are assumed to be stackable unless changed in future.
- Cart expiry is handled within the application process.
- Since storage is in-memory, the solution is not designed for multiple running server instances.
