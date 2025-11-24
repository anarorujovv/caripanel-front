import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import MainLayout from './layout/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import CustomersPage from './pages/CustomersPage';
import CustomerFormPage from './pages/CustomerFormPage';
import SalespeoplePage from './pages/SalespeoplePage';
import SalespersonFormPage from './pages/SalespersonFormPage';
import OrdersPage from './pages/OrdersPage';
import OrderFormPage from './pages/OrderFormPage';
import SalesPage from './pages/SalesPage';
import SaleFormPage from './pages/SaleFormPage';
import PaymentsPage from './pages/PaymentsPage';
import PaymentFormPage from './pages/PaymentFormPage';
import DebtsPage from './pages/DebtsPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes */}
        <Route path="/" element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="customers" element={<CustomersPage />} />
            <Route path="customers/new" element={<CustomerFormPage />} />
            <Route path="customers/edit/:id" element={<CustomerFormPage />} />
            <Route path="salespeople" element={<SalespeoplePage />} />
            <Route path="salespeople/new" element={<SalespersonFormPage />} />
            <Route path="salespeople/edit/:id" element={<SalespersonFormPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="orders/new" element={<OrderFormPage />} />
            <Route path="orders/edit/:id" element={<OrderFormPage />} />
            <Route path="sales" element={<SalesPage />} />
            <Route path="sales/new" element={<SaleFormPage />} />
            <Route path="sales/edit/:id" element={<SaleFormPage />} />
            <Route path="payments" element={<PaymentsPage />} />
            <Route path="payments/new" element={<PaymentFormPage />} />
            <Route path="payments/edit/:id" element={<PaymentFormPage />} />
            <Route path="debts" element={<DebtsPage />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
