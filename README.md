# Helping Hands Shop

Unit 3 Professional Practice: an online store made with React for the Helping Hands Foundation charity.

## How to run it

1. Install Node.js.
2. Open this folder in the terminal and run `npm install`.
3. Run `npm run dev`. This starts the backend (json-server on port 3001) and the React app (Vite).
4. Open the address Vite shows, for example http://localhost:5173.

## Other commands

- `npm test` runs the tests (Vitest).
- `npm run build` makes the final files in the `dist` folder.

## Folders

- `src/pages` - the pages (Home, Products, Product details, Cart, Contact, Admin, 404)
- `src/components` - Header, Footer and ProductCard
- `src/context` - the cart, shared with useContext
- `src/api.js` - the fetch calls to the backend (CRUD)
- `src/i18n.js` - English and Arabic text
- `db.json` - the backend data (products and messages)
- `docs/design` - the design frames
- `docs/screenshots` - screenshots used in the report
