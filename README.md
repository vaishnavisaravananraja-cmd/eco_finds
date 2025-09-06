# EcoFinds - Sustainable Second-Hand Marketplace

A modern, responsive web application for buying and selling second-hand items, promoting sustainable consumption and circular economy.

## 🌱 Features

### User Authentication
- User registration and login with email and password
- Secure session management
- User profile management with editable fields

### Product Management
- Create, read, update, and delete product listings
- Product attributes: title, description, category, price, and image placeholder
- Category-based filtering and keyword search
- Product detail views with full information

### Shopping Experience
- Shopping cart functionality
- Add/remove items from cart
- Quantity management
- Purchase history tracking

### User Interface
- Responsive design for both mobile and desktop
- Modern, clean UI with Tailwind CSS
- Intuitive navigation and user experience
- Category filtering and search capabilities

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ecofinds
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## 🛠️ Technology Stack

- **Frontend**: Next.js 14 with React 18
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Icons**: Lucide React
- **State Management**: React Context API
- **Data Storage**: Local Storage (for demo purposes)

## 📱 Pages and Features

### Authentication
- **Login/Signup Page** (`/`): User authentication with email and password
- **Profile Page** (`/profile`): User profile management and editing

### Product Management
- **Dashboard** (`/dashboard`): Main product feed with search and filtering
- **Add Product** (`/add-product`): Create new product listings
- **My Listings** (`/my-listings`): Manage user's product listings
- **Edit Product** (`/edit-product/[id]`): Edit existing product listings
- **Product Detail** (`/product/[id]`): View detailed product information

### Shopping
- **Cart** (`/cart`): Shopping cart with quantity management
- **Purchase History** (`/purchases`): View previous purchases

## 🎨 Design System

The application uses a consistent design system with:
- Primary colors: Green palette for sustainability theme
- Secondary colors: Gray palette for neutral elements
- Responsive grid layouts
- Consistent spacing and typography
- Accessible color contrasts

## 🔧 Data Structure

### User
```typescript
interface User {
  id: string;
  email: string;
  password: string;
  username: string;
  createdAt: Date;
}
```

### Product
```typescript
interface Product {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  imageUrl?: string;
  sellerId: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## 📦 Categories

The application supports the following product categories:
- Electronics
- Clothing
- Furniture
- Books
- Sports
- Home & Garden
- Toys
- Beauty
- Automotive
- Other

## 🔒 Security Features

- Client-side validation for all forms
- Secure password handling (in demo mode)
- User session management
- Access control for product editing

## 🚀 Future Enhancements

- Image upload functionality
- Real-time notifications
- Advanced search filters
- User ratings and reviews
- Payment integration
- Email notifications
- Admin dashboard
- API integration with backend services

## 📄 License

This project is created for educational and demonstration purposes.

## 🤝 Contributing

This is a hackathon project. For questions or suggestions, please contact the development team.

---

**EcoFinds** - Empowering sustainable consumption through a second-hand marketplace 🌱
