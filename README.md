# 🏠 RentEase – Furniture & Appliance Rental Platform

RentEase is a full-stack web application that allows users to rent furniture and home appliances at affordable monthly prices. It provides a convenient rental experience with flexible rental durations, secure authentication, product management, shopping cart functionality, and order tracking.

## 🚀 Project Overview

Buying furniture and home appliances can be expensive, especially for students, working professionals, and people who frequently relocate.

RentEase solves this problem by providing an online platform where customers can browse products, select rental durations, place orders, and schedule deliveries without purchasing products permanently.

## ✨ Features

### 👤 Customer Features
- User registration and login.
- Browse furniture and appliances.
- Search and filter products.
- View detailed product information.
- Select flexible rental durations.
- Add products to shopping cart.
- Update product quantities.
- Calculate rental amount and security deposit.
- Checkout with delivery information.
- Schedule delivery dates.
- Choose payment methods.
- View order history.
- Cancel eligible orders.

### 🔐 Admin Features
- Admin authentication.
- Admin dashboard.
- Add new products.
- Update product information.
- Delete products.
- Manage product inventory.
- View customer orders.
- Update order statuses.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Lucide React
- Vite

### Backend
- Node.js
- Express.js
- REST API
- JWT Authentication
- bcryptjs

### Database
- MongoDB
- Mongoose

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman

## 📂 Project Structure

```text
RentEase/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Auth.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── MyOrders.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── OrderSuccess.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductCatalog.jsx
│   │   │   └── ProductDetails.jsx
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/jassu71/RentEase.git
```

Navigate into the project:

```bash
cd RentEase
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd RentEase/client
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/profile` | Get user profile |

### Products

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product details |
| POST | `/api/products` | Add a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

### Cart

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cart` | Get user cart |
| POST | `/api/cart/add` | Add product to cart |
| PUT | `/api/cart/update` | Update cart quantity |
| DELETE | `/api/cart/remove` | Remove cart product |

### Orders

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Place an order |
| GET | `/api/orders/my-orders` | Get customer orders |
| GET | `/api/orders/:id` | Get order details |
| PUT | `/api/orders/:id/cancel` | Cancel an order |
| GET | `/api/orders/admin/all` | Admin order listing |
| PUT | `/api/orders/admin/:id/status` | Update order status |

## 🔒 Security

- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected customer and admin routes.
- Environment variables for sensitive configuration.
- `.env` files excluded from Git tracking.

## 🎯 Project Objectives

- Provide affordable monthly rental options.
- Offer flexible rental durations.
- Simplify furniture and appliance access.
- Support students and working professionals.
- Reduce unnecessary product purchases.
- Promote sustainable consumption.

## 🔮 Future Enhancements

- Online payment gateway integration.
- Email and SMS notifications.
- Product reviews and ratings.
- Rental extension functionality.
- Delivery tracking.
- Advanced analytics dashboard.
- Cloud deployment.

## 📸 Project Screenshots

### 1. Homepage

![RentEase Homepage](screenshots/homepage.webp)

### 2. Product Catalog

![Product Catalog](screenshots/products.webp)

### 3. Product Details & Rental Pricing

![Product Details](screenshots/product-details.webp)

### 4. My Orders

![My Orders](screenshots/myorders.webp)

### 5. Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.webp)

---

## 👨‍💻 Developer

**Jaswanth Kumar**

GitHub: https://github.com/jassu71

Project: RentEase – Furniture & Appliance Rental Platform

---

⭐ If you find this project interesting, consider giving the repository a star!
