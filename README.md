# CornerGO Admin

CornerGO Admin is the web application staff used to manage a Chilean grocery store. It brings sales, inventory and purchasing into one place so staff can decide what to reorder and check deliveries against supplier invoices.

## From sales to a supplier order

1. A buyer opens the [orders page](src/pages/orders/docs.vue) and selects a supplier.
2. The [orders store](src/stores/orders.js) requests a proposed order from CornerGO API. The API uses recent sales, stock counts and supplier pack sizes to calculate quantities.
3. When the API publishes a `providerUpdate` event, the orders page updates the supplier information. Another employee can see the change without reloading the page.
4. When goods arrive, staff can review the [incoming tax documents](src/pages/receiveddtes/docs.vue). This view listens for `receiveDte` events.

## How the frontend works

```mermaid
flowchart LR
  Page[Vue page] --> Store[Pinia store] -->|Axios| API[CornerGO API]
  API -->|Socket.IO| Page
```

The [router](src/router/loader.js) builds lazy-loaded routes from file names. For example, `orders/docs.vue` provides the list view and `orders/doc.vue` provides the detail view. This convention lets each retail module keep its pages together.

## Developer guide

### Technologies

- **Vue 3** with **Quasar 2** (CLI Vite)
- **Pinia** for global state
- **Vue Router 5** (history mode)
- **Axios** for HTTP and **socket.io-client** for real-time
- **Chart.js** and **jsPDF** for visualization and reports

### Requirements

- Node.js 22.24+ (22.x) or 24.x
- npm 10+

### Scripts

- `npm run dev`: starts Quasar development server
- `npm run build`: generates production build in `dist/`
- `npm run deploy`: deploys to Vercel (uses `@vercel/static-build`)
- `npm run up`: updates dependencies to latest compatible version
- `npm run icons`: generates PWA icons from `src/assets/icon.png`

### Environment Configuration

The backend base URL is defined in `quasar.config.js`:

Set `build.defineEnv.API_URL` to a development instance of CornerGO API before running the application. The existing URLs refer to the original deployment. A working login requires a database with a user account. This repository does not include demo accounts or sample data.

This is injected into `import.meta.env.API_URL` and used by `src/boot/axios.js` and `src/boot/socket.js`.

### Development Execution

1. Install dependencies
   ```bash
   npm ci
   ```
2. Start local environment
   ```bash
   npm run dev
   ```
3. For a local API using the default port, set the development URL to `http://localhost:3015`.

### Production Build

```bash
npm run build
```

Output in `dist/` (configured via `quasar.config.js`).

### Deployment (Vercel)

The `vercel.json` file uses `@vercel/static-build` reading `package.json` and serving `dist/`. Route rules:

- First tries static files
- SPA fallback: redirects `/*` to `/index.html`

Manual deployment:

```bash
npm run deploy
```

### Main Structure

- `src/boot/`: Quasar startup files
  - `vueErrors.js`: global Vue error handler
  - `axios.js`: Axios instance, interceptors and Bearer token
  - `socket.js`: `socket.io` client with `import.meta.env.API_URL`
  - `pinia.js`: Pinia registration (if used)
- `src/router/`
  - `routes.js`: main layout and pages; applies auth/admin metadata
  - `index.js`: creates router and implements `beforeEach` guards
  - `loader.js`: auto-loads routes from `src/pages/**` with convention:
    - `docs.vue` or `index.vue` => `/<folder>`
    - `doc.vue` => `/<folder>/:id`
    - `create.vue` => `/<folder>/create`
- `src/stores/`: Pinia stores (auth, companies, items, etc.)
- `src/pages/`: views for each module (clients, inventory, sales...)
- `src/components/`: UI components (tables, inputs, layouts)
- `src/tools/notify.js`: Quasar Notify wrapper

### Authentication and Permissions

- Store `src/stores/auth.js` handles `login`/`logout`, user and token in `LocalStorage`
- After `login`, adds `Authorization: Bearer <token>` to Axios
- IP verification for non-admin users against `companies` whitelist
- Route guards (`src/router/index.js`):
  - Requires authentication based on `meta.requiresAuth`
  - Requires admin based on `meta.requiresAdmin`
  - Notifies and redirects using `tools/notify`

### Automatic Routing

`src/router/loader.js` scans `src/pages/**` with `import.meta.glob` and creates routes dynamically, omitting:

- `components` folders
- Files prefixed with `_` (used as internal/partials)

Names and paths are generated with the convention described in Structure.

### Key Utilities

- `tools/notify.js`: `info|positive|warning|negative` helpers
- `boot/axios.js`: `api` and `addBererToken(token)` to set header
- `boot/socket.js`: `io` from `socket.io-client` pointing to `API_URL`

### Main Modules (pages)

- Clients: payments, purchases and detail by id
- Inventory: general views and support components
- Sales, products, providers, emitted/received DTE, orders, transfers, etc.

### Conventions and Tips

- Use `npm ci` for locked installs
- If you change the backend URL, modify `quasar.config.js` (`build.defineEnv.API_URL`)
- For PWA icons, run `npm run icons` after changing `src/assets/icon.png`

### Troubleshooting

- 401/Token errors: Axios interceptor logs out and redirects to login
- 404/Authorization: see friendly messages from `ServerErrors` in `boot/axios.js`
- Router in Vercel: see `vercel.json` for SPA fallback to `index.html`

---

© CornerGO. Quasar SPA project for administration.
