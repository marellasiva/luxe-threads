<h1 align="center">🛍️ LUXE THREADS</h1>

<h3 align="center">Fashion E-Commerce Web Application</h3>

<p align="center">
  Discover Fashion • Explore Collections • Personalize Your Shopping Experience
</p>

<p align="center">
  <a href="https://luxe-threads-three.vercel.app/">
    <img src="https://img.shields.io/badge/Live_Demo-Visit_Website-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo"/>
  </a>
  <a href="https://github.com/marellasiva/luxe-threads">
    <img src="https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github&logoColor=white" alt="Source Code"/>
  </a>
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,js,html,css,mongodb,nodejs,git,github,vercel" alt="Technology Stack"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=nextdotjs" alt="Next.js"/>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React"/>
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Zustand-State_Management-orange?style=flat-square" alt="Zustand"/>
  <img src="https://img.shields.io/badge/Tests-6_Passed-success?style=flat-square" alt="Tests"/>
  <img src="https://img.shields.io/badge/Deployment-Vercel-black?style=flat-square&logo=vercel" alt="Vercel"/>
</p>

---

## 📌 Project Overview

**Luxe Threads** is a modern fashion e-commerce application developed using Next.js, React, JavaScript and Zustand.

The application provides a responsive shopping experience that allows users to explore fashion collections, filter products, select product variants, manage wishlists and maintain a persistent shopping cart.

The project also includes MongoDB authentication routes, an administrator dashboard demonstration and Razorpay sandbox integration.

It demonstrates frontend development, backend API development, component-based architecture, state management, database integration and automated testing.

---

## 🌐 Live Demo

### [🚀 Explore Luxe Threads](https://luxe-threads-three.vercel.app/)

Explore the storefront, browse products, select sizes and colours, save favourites and manage your shopping bag.

The public demonstration focuses on the shopping experience. Authentication and payment features require additional service configuration.

---

## 📸 Application Screenshots

### 🏠 Homepage

![Luxe Threads Homepage](screenshots/home.png)

### 📱 Mobile Responsive View

<p align="center">
  <img src="screenshots/mobile.png" width="350" alt="Luxe Threads Mobile View"/>
</p>

### 🛠️ Administrator Dashboard

![Admin Dashboard](screenshots/admin.png)

---

## ✨ Key Features

### 🛍️ Product Discovery

- Browse a catalogue of 20 sample fashion products.
- Explore men's and women's collections.
- Browse new arrivals and trending products.
- Filter products by category.
- Filter products by size and price.
- Sort products according to preferences.
- View product details and specifications.
- Explore product image galleries.

### 👕 Product Customization

- Select product sizes.
- Choose available colours.
- Adjust product quantities.
- View discounted prices.
- Explore related products.
- Maintain separate cart items for different variants.

### 🛒 Shopping Cart

- Add products to the shopping bag.
- Remove individual products.
- Increase and decrease quantities.
- Calculate subtotals dynamically.
- Apply product discounts.
- Calculate shipping charges automatically.
- Display free shipping progress.
- Preserve cart contents after refreshing the browser.

### ❤️ Wishlist

- Save favourite products.
- Remove products from the wishlist.
- View saved products on a dedicated page.
- Add saved products to the shopping bag.
- Maintain wishlist data using browser local storage.
- Synchronize wishlist changes across components.

### 🔐 Authentication

The application includes backend support for:

- User registration
- User login
- JWT-based authentication
- Password hashing using bcryptjs
- Cookie-based authentication
- MongoDB user storage
- User account information

Authentication requires valid MongoDB and JWT configuration.

### 💳 Checkout and Payment Integration

- Multi-step checkout interface
- Shipping address form
- Order summary
- Product quantity verification
- Discount and shipping calculations
- Razorpay sandbox integration
- Payment signature verification route

Payment functionality is restricted to test mode.

### 👨‍💼 Administrator Dashboard

The demonstration dashboard includes interfaces for:

- Product management
- Product creation and editing
- Product deletion
- Customer management
- Order management
- Coupon management
- Dashboard statistics
- Store settings

Administrator features use sample and browser-side data. Production use requires server-side administrator authorization.

### 🎨 User Interface

- Responsive desktop and mobile layouts
- Modern fashion-oriented design
- Reusable React components
- Interactive product cards
- Shopping cart drawer
- Toast notifications
- Confirmation dialogs
- Product image fallback handling
- Consistent typography and styling

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 16 |
| Frontend | React 19 |
| Programming Language | JavaScript |
| Web Technologies | HTML5, CSS3 |
| Backend | Next.js Route Handlers |
| Runtime | Node.js |
| Database | MongoDB |
| ODM | Mongoose |
| State Management | Zustand |
| Authentication | JSON Web Tokens |
| Password Hashing | bcryptjs |
| Payment Integration | Razorpay Test Mode |
| Icons | Lucide React |
| Browser Storage | Local Storage |
| Testing | Node.js Test Runner |
| Code Quality | ESLint |
| Package Management | npm |
| Version Control | Git, GitHub |
| Deployment | Vercel |

---

## 🏗️ System Architecture

Luxe Threads uses the Next.js App Router architecture to organize storefront pages, reusable components and backend API routes.

```mermaid
flowchart TD
    A[Customer] --> B[Next.js Application]
    B --> C[React Components]
    C --> D[Product Catalogue]
    C --> E[Zustand Store]
    E --> F[Shopping Cart]
    E --> G[Wishlist]
    E <--> H[Browser Local Storage]
    B --> I[Next.js API Routes]
    I --> J[Authentication Service]
    J --> K[(MongoDB)]
    I --> L[Razorpay Sandbox]
    B --> M[Admin Demo Dashboard]
```

### Architecture Components

| Component | Responsibility |
|---|---|
| Presentation Layer | User interface and product display |
| Application Layer | Navigation and shopping workflows |
| State Management | Cart, wishlist and product state |
| API Layer | Authentication and payment requests |
| Database Layer | User account persistence |
| Storage Layer | Browser-based shopping preferences |

---

## ⚙️ Shopping Workflow

```mermaid
flowchart TD
    A[Visit Store] --> B[Browse Collections]
    B --> C[Filter Products]
    C --> D[Select Product]
    D --> E[Choose Size and Colour]
    E --> F[Select Quantity]
    F --> G[Add to Shopping Bag]
    G --> H[Review Cart]
    H --> I[Calculate Total]
    I --> J[Enter Shipping Details]
    J --> K[Review Order]
    K --> L[Razorpay Test Checkout]
```

---

## 💡 Engineering Highlights

### 1. Centralized State Management

Zustand manages shared application state across different components.

Separate stores organize the shopping cart, wishlist, product information, coupons and sample customer data.

| Store | Responsibility |
|---|---|
| [Cart Store](src/lib/store/cartStore.js) | Shopping cart and price calculations |
| [Wishlist Store](src/lib/store/wishlistStore.js) | Favourite product management |
| [Product Store](src/lib/store/productStore.js) | Product catalogue management |
| [Coupon Store](src/lib/store/couponStore.js) | Coupon management |
| [Customer Store](src/lib/store/customerStore.js) | Sample customer records |

### 2. Persistent Shopping Cart

The application uses browser local storage to preserve shopping cart and wishlist selections.

When users refresh the browser, previously saved selections can be restored.

This provides continuity across browsing sessions on the same device and browser.

### 3. Product Variant Management

Products are grouped according to their selected size and colour.

| Product | Size | Colour | Quantity |
|---|---|---|---|
| Linen Blend Shirt | M | White | 2 |
| Linen Blend Shirt | L | White | 1 |
| Linen Blend Shirt | M | Black | 1 |

Matching product variants are combined into a single cart entry, while different variants remain separate.

### 4. Dynamic Shipping Calculation

The application calculates shipping charges based on the shopping cart subtotal.

| Cart Subtotal | Shipping Charge |
|---|---:|
| ₹0 | ₹0 |
| ₹1–₹998 | ₹99 |
| ₹999 and above | Free |

The simplified shipping calculation is shown below.

```javascript
const getShippingCost = (subtotal) => {
  return subtotal === 0 || subtotal >= 999 ? 0 : 99;
};
```

### 5. Product Discount Calculation

Discounted prices are calculated before updating the shopping cart.

```javascript
const discountedPrice = Math.round(
  basePrice * (1 - discountPercent / 100)
);
```

### 6. Image Fallback Handling

A reusable image component provides a fallback when an external product image becomes unavailable.

[View StoreImage Component](src/components/StoreImage.js)

---

## 📂 Project Structure

```text
luxe-threads/
│
├── public/
│   └── images/
│
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── account/
│   │   │   ├── orders/
│   │   │   └── wishlist/
│   │   ├── admin/
│   │   │   ├── analytics/
│   │   │   ├── coupons/
│   │   │   ├── customers/
│   │   │   ├── orders/
│   │   │   ├── products/
│   │   │   └── settings/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   └── razorpay/
│   │   ├── auth/
│   │   ├── checkout/
│   │   ├── contact/
│   │   ├── faq/
│   │   ├── product/
│   │   ├── shop/
│   │   ├── layout.js
│   │   └── page.js
│   │
│   ├── components/
│   │   ├── admin/
│   │   ├── cart/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── shop/
│   │   └── StoreImage.js
│   │
│   ├── data/
│   ├── lib/
│   │   ├── models/
│   │   ├── store/
│   │   └── mongodb.js
│   └── styles/
│
├── screenshots/
│   ├── home.png
│   ├── mobile.png
│   └── admin.png
│
├── tests/
│   └── shopping.test.mjs
│
├── docs/
├── .env.example
├── .gitignore
├── next.config.js
├── package.json
├── package-lock.json
└── README.md
```

---

## 🚀 Installation and Setup

### Prerequisites

Install the following software.

| Software | Recommended Version |
|---|---|
| Node.js | 24 |
| npm | Included with Node.js |
| Git | Recent version |
| MongoDB | Optional for authentication |

- [Download Node.js](https://nodejs.org/)
- [Download Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/marellasiva/luxe-threads.git
```

### 2. Navigate to the Project Directory

```bash
cd luxe-threads
```

### 3. Install Dependencies

```bash
npm ci
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Open the following URL in your browser.

```text
http://localhost:3000
```

The storefront, product catalogue, shopping cart and wishlist can be explored without database or payment credentials.

---

## 🔧 Environment Configuration

Additional services require environment variables.

Refer to the [.env.example](.env.example) file.

Create a `.env.local` file in the project root.

```env
MONGODB_URI=
JWT_SECRET=

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
NEXT_PUBLIC_RAZORPAY_KEY_ID=
```

### Environment Variables

| Variable | Purpose |
|---|---|
| MONGODB_URI | MongoDB database connection |
| JWT_SECRET | Private JWT signing secret |
| RAZORPAY_KEY_ID | Razorpay test key identifier |
| RAZORPAY_KEY_SECRET | Private Razorpay sandbox secret |
| NEXT_PUBLIC_RAZORPAY_KEY_ID | Public Razorpay test key identifier |

### Security Guidelines

- Never commit `.env.local` files.
- Keep database credentials private.
- Use a randomly generated JWT secret.
- Use Razorpay test credentials only.
- Keep private payment secrets on the server.
- Use fictional customer information for demonstrations.

---

## 📡 API Documentation

The application includes backend API routes implemented using Next.js Route Handlers.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve authenticated user information |

### Payment APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/razorpay/order` | Create a sandbox payment order |
| POST | `/api/razorpay/verify` | Verify a payment signature |

### Source Code References

- [Authentication Routes](src/app/api/auth/)
- [Payment Routes](src/app/api/razorpay/)
- [MongoDB Configuration](src/lib/mongodb.js)
- [Database Models](src/lib/models/)
- [Application State](src/lib/store/)

---

## 🧪 Testing and Quality Assurance

The project includes automated tests for shopping cart functionality, product variants, discounts, shipping calculations and wishlist management.

### Automated Test Results

| Test Scenario | Result |
|---|---|
| Empty shopping cart shipping calculation | ✅ Passed |
| Product variant grouping | ✅ Passed |
| Product discount calculation | ✅ Passed |
| Free shipping threshold | ✅ Passed |
| Quantity and shipping recalculation | ✅ Passed |
| Wishlist addition and removal | ✅ Passed |

### Verification Summary

| Category | Result |
|---|---|
| Automated Tests | 6 Passed |
| Failed Tests | 0 |
| Production Build | Successful |
| ESLint Errors | 0 |
| ESLint Warnings | 0 |
| MongoDB Authentication | Requires integration testing |
| Razorpay Sandbox | Requires integration testing |

These results represent the previously verified project snapshot.

### Run Automated Tests

```bash
npm test
```

### Run ESLint

```bash
npm run lint
```

### Generate Production Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

[View Automated Test Cases](tests/shopping.test.mjs)

---

## 🛒 Try the Shopping Experience

Visit the [Live Website](https://luxe-threads-three.vercel.app/) and explore the shopping workflow.

1. Open the homepage.
2. Click **Shop Now**.
3. Browse available fashion collections.
4. Select a product.
5. Choose a size and colour.
6. Add the product to your wishlist.
7. Add the product to your shopping bag.
8. Increase or decrease the quantity.
9. Verify the updated subtotal.
10. Refresh the browser.
11. Check whether the shopping bag and wishlist retain your selections.

---

## ☁️ Deployment

The application is deployed on Vercel.

| Configuration | Details |
|---|---|
| Hosting Platform | Vercel |
| Framework | Next.js |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Package Manager | npm |
| Repository | GitHub |
| Production URL | [Luxe Threads](https://luxe-threads-three.vercel.app/) |

### Live Website

https://luxe-threads-three.vercel.app/

---

## 📚 Technical Concepts Demonstrated

- Full-stack web development
- Next.js App Router
- React component architecture
- React Hooks
- JavaScript ES6+
- Dynamic routing
- REST API development
- MongoDB integration
- JSON Web Token authentication
- Password hashing
- State management using Zustand
- Browser local storage
- Shopping cart business logic
- Product filtering and sorting
- Form validation
- Error handling
- Responsive web design
- Payment gateway sandbox integration
- Automated unit testing
- Git version control
- Cloud deployment

---

## 📋 Project Scope

Luxe Threads is a portfolio demonstration of a fashion e-commerce application.

The current storefront supports product browsing, filtering, variant selection, wishlists and shopping cart management.

The application also includes authentication and sandbox payment integration code.

### Current Limitations

- Product catalogue uses sample data.
- Shopping cart and wishlist information are stored in the browser.
- Administrator screens are intended for demonstration.
- Authentication requires MongoDB configuration.
- Payment functionality is restricted to test mode.
- External product images depend on third-party availability.
- Production use requires server-side pricing, persistent order management and administrator authorization.

---

## 🔮 Future Enhancements

- [ ] Server-side product and inventory management
- [ ] Persistent order history
- [ ] Product reviews and ratings
- [ ] Product recommendation system
- [ ] Advanced product search
- [ ] Server-side administrator authorization
- [ ] Email order confirmations
- [ ] Order tracking
- [ ] Multiple delivery address management
- [ ] Database-backed wishlist
- [ ] Dark mode
- [ ] Advanced sales analytics
- [ ] End-to-end testing using Playwright
- [ ] CI/CD using GitHub Actions
- [ ] Docker containerization

---

## 📖 Additional Resources

| Resource | Link |
|---|---|
| Live Application | [Visit Website](https://luxe-threads-three.vercel.app/) |
| Source Code | [View Source](src/) |
| Product Catalogue | [View Products](src/data/products.js) |
| React Components | [View Components](src/components/) |
| API Routes | [View APIs](src/app/api/) |
| State Management | [View Stores](src/lib/store/) |
| Automated Tests | [View Tests](tests/) |
| Application Screenshots | [View Screenshots](screenshots/) |
| Development Notes | [View Documentation](docs/) |

---

## 👨‍💻 Developer

### Marella Siva

**MCA | Java Full Stack Developer | Aspiring Software Engineer**

Interested in full-stack development, backend engineering, database management, cloud computing and building practical software applications.

<p align="left">
  <a href="https://github.com/marellasiva">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
  <a href="https://www.linkedin.com/in/marellasiva/">
    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/>
  </a>
  <a href="https://marellasiva.github.io/">
    <img src="https://img.shields.io/badge/Portfolio-121011?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio"/>
  </a>
</p>

---

<p align="center">
  <b>LUXE THREADS • Fashion E-Commerce Application</b>
</p>

<p align="center">
  Built with Next.js, React, JavaScript and Zustand
</p>

<p align="center">
  <a href="https://luxe-threads-three.vercel.app/">
    🌐 Explore Live Application
  </a>
</p>
