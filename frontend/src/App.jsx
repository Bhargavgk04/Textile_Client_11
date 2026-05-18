import { Routes, Route } from 'react-router-dom';
import UserLayout from './components/layout/UserLayout';
import Home from './pages/user/Home';
import About from './pages/user/About';
import Contact from './pages/user/Contact';
import CategoryView from './pages/user/CategoryView';
import Categories from './pages/user/Categories';
import ProductDetails from './pages/user/ProductDetails';
import Cart from './pages/user/Cart';
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageCategories from './pages/admin/ManageCategories';
import ManageProducts from './pages/admin/ManageProducts';
import AdminProtectedRoute from './components/layout/AdminProtectedRoute';
import { ToastProvider } from './context/ToastContext';

function App() {
  return (
    <ToastProvider>
      <Routes>
      {/* User Routes */}
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="cart" element={<Cart />} />
        <Route path="categories" element={<Categories />} />
        <Route path="category/:categoryName" element={<CategoryView />} />
        <Route path="product/:id" element={<ProductDetails />} />
      </Route>

      {/* Admin Login Route */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Admin Protected Routes */}
      <Route element={<AdminProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="categories" element={<ManageCategories />} />
          <Route path="products" element={<ManageProducts />} />
        </Route>
      </Route>
    </Routes>
    </ToastProvider>
  );
}

export default App;
