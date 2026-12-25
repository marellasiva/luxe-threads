# Luxe Threads

A fashion storefront built with Next.js 16, React 19 and Zustand. Browse 20 sample products, save favourites and choose sizes and colours before adding items to the bag. Prices are in Indian rupees.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![React](https://img.shields.io/badge/React-19-087EA4) ![JavaScript](https://img.shields.io/badge/JavaScript-ES_modules-F7DF1E)

![Luxe Threads desktop storefront with the summer collection](screenshots/home.png)

[Mobile layout](screenshots/mobile.png) · [Admin demo](screenshots/admin.png) · [Shopping tests](tests/shopping.test.mjs)

## Try the storefront

Use Node.js 24 and npm. Open a terminal in the folder containing package.json.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Browsing, the bag and the wishlist work without credentials.

1. Select **Shop Now** and open the Premium Linen Blend Shirt.
2. Pick a size and tap the heart. Add the shirt to the bag.
3. Add the same variant again to increase its quantity. A different size creates a separate line.
4. Refresh the page and open the wishlist. Remove the saved product and check that the bag remains unchanged.

## Implementation

| Area | Design |
| --- | --- |
| [Catalogue](src/data/products.js) | Sample products with images, sizes, colours and discounts. Remote photos depend on Unsplash. Unavailable images show an LT placeholder. |
| [Cart](src/lib/store/cartStore.js) | Groups by product, size and colour. Shipping costs ₹99 for a non-empty bag below ₹999 and is free from ₹999. |
| [Wishlist](src/lib/store/wishlistStore.js) | Uses a shared Zustand store and local storage. Saved items stay in the current browser. |
| [Accounts](src/app/api/auth/) | Next.js route handlers, MongoDB, Mongoose, bcryptjs and JWT cookies. |
| [Admin](src/app/admin/) | Demonstration screens with sample and browser-side data. These pages do not enforce administrator access on the server. |

## Optional services

Copy [.env.example](.env.example) to `.env.local` and restart the development server after editing it. Keep the local file private.

- Accounts require a development MongoDB connection in `MONGODB_URI` and a random `JWT_SECRET` of at least 32 characters. Generate a value with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
- For sandbox checkout, set `RAZORPAY_KEY_ID` and `NEXT_PUBLIC_RAZORPAY_KEY_ID` to the same test ID and set `RAZORPAY_KEY_SECRET` on the server only. The demo rejects live key IDs.

## Quality checks

| Command | Purpose |
| --- | --- |
| `npm test` | Six Node tests covering variants, discounts, shipping and wishlist toggling |
| `npm run lint` | ESLint checks |
| `npm run build` | Build the Next.js application |
| `npm start` | Serve the build locally |

## Deployment scope

Use a Next.js server or Vercel with the repository root as the project directory. Leave optional credentials unset for a catalogue-only preview. Use sample data only. MongoDB authentication and Razorpay sandbox transactions have not been verified in this snapshot.

Before accepting orders, enforce administrator permissions on the server, calculate prices from a trusted server catalogue and persist orders and inventory in a database. The current checkout uses browser-supplied totals. The policy and contact pages are sample content.

Maintained by [Marella Siva](https://github.com/marellasiva).
