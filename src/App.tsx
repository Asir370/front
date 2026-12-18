import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { ToastProvider } from './context/ToastContext';
import { ROLE_ROUTES, type UserRole } from './types';

import { LoginPage } from './pages/LoginPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { UserManagementPage } from './pages/admin/UserManagementPage';
import {
  AdminDealersPage,
  AdminRetailersPage,
  AdminProductsPage,
  AdminSuppliersPage,
  AdminPriceListsPage,
  AdminOrdersPage,
  AdminInventoryPage,
  AdminReportsPage,
  AdminSettingsPage,
} from './pages/admin/AdminModules';
import { SalesDashboard } from './pages/sales/SalesDashboard';
import { InventoryDashboard } from './pages/inventory/InventoryDashboard';
import { FinanceDashboard } from './pages/finance/FinanceDashboard';
import { DealerDashboard } from './pages/dealer/DealerDashboard';

const ProtectedRoute: React.FC<{ allowedRole: UserRole; children: React.ReactNode }> = ({
  allowedRole,
  children,
}) => {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  if (currentUser.role !== allowedRole) {
    return <Navigate to={ROLE_ROUTES[currentUser.role]} replace />;
  }
  return <>{children}</>;
};

const RootRedirect: React.FC = () => {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/login" replace />;
  return <Navigate to={ROLE_ROUTES[currentUser.role]} replace />;
};

const LoginGuard: React.FC = () => {
  const { currentUser } = useAuth();
  if (currentUser) return <Navigate to={ROLE_ROUTES[currentUser.role]} replace />;
  return <LoginPage />;
};

export function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <DataProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<RootRedirect />} />
              <Route path="/login" element={<LoginGuard />} />

              {/* Admin Routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRole="ADMIN">
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute allowedRole="ADMIN">
                    <UserManagementPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/dealers"
                element={
                  <ProtectedRoute allowedRole="ADMIN">
                    <AdminDealersPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/retailers"
                element={
                  <ProtectedRoute allowedRole="ADMIN">
                    <AdminRetailersPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/products"
                element={
                  <ProtectedRoute allowedRole="ADMIN">
                    <AdminProductsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/suppliers"
                element={
                  <ProtectedRoute allowedRole="ADMIN">
                    <AdminSuppliersPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/price-lists"
                element={
                  <ProtectedRoute allowedRole="ADMIN">
                    <AdminPriceListsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/orders"
                element={
                  <ProtectedRoute allowedRole="ADMIN">
                    <AdminOrdersPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/inventory"
                element={
                  <ProtectedRoute allowedRole="ADMIN">
                    <AdminInventoryPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/reports"
                element={
                  <ProtectedRoute allowedRole="ADMIN">
                    <AdminReportsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/settings"
                element={
                  <ProtectedRoute allowedRole="ADMIN">
                    <AdminSettingsPage />
                  </ProtectedRoute>
                }
              />

              {/* Sales Team Routes */}
              <Route
                path="/sales/dashboard"
                element={
                  <ProtectedRoute allowedRole="SALES">
                    <SalesDashboard section="overview" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/sales/dealers"
                element={
                  <ProtectedRoute allowedRole="SALES">
                    <SalesDashboard section="dealers" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/sales/retailers"
                element={
                  <ProtectedRoute allowedRole="SALES">
                    <SalesDashboard section="retailers" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/sales/orders"
                element={
                  <ProtectedRoute allowedRole="SALES">
                    <SalesDashboard section="orders" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/sales/follow-ups"
                element={
                  <ProtectedRoute allowedRole="SALES">
                    <SalesDashboard section="followups" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/sales/targets"
                element={
                  <ProtectedRoute allowedRole="SALES">
                    <SalesDashboard section="targets" />
                  </ProtectedRoute>
                }
              />

              {/* Inventory & Dispatch Routes */}
              <Route
                path="/inventory/dashboard"
                element={
                  <ProtectedRoute allowedRole="INVENTORY">
                    <InventoryDashboard section="overview" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/inventory/stock"
                element={
                  <ProtectedRoute allowedRole="INVENTORY">
                    <InventoryDashboard section="stock" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/inventory/dispatch"
                element={
                  <ProtectedRoute allowedRole="INVENTORY">
                    <InventoryDashboard section="dispatch" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/inventory/movements"
                element={
                  <ProtectedRoute allowedRole="INVENTORY">
                    <InventoryDashboard section="movements" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/inventory/tracking"
                element={
                  <ProtectedRoute allowedRole="INVENTORY">
                    <InventoryDashboard section="tracking" />
                  </ProtectedRoute>
                }
              />

              {/* Finance Routes */}
              <Route
                path="/finance/dashboard"
                element={
                  <ProtectedRoute allowedRole="FINANCE">
                    <FinanceDashboard section="overview" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/finance/invoices"
                element={
                  <ProtectedRoute allowedRole="FINANCE">
                    <FinanceDashboard section="invoices" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/finance/payments"
                element={
                  <ProtectedRoute allowedRole="FINANCE">
                    <FinanceDashboard section="payments" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/finance/overdue"
                element={
                  <ProtectedRoute allowedRole="FINANCE">
                    <FinanceDashboard section="overdue" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/finance/reports"
                element={
                  <ProtectedRoute allowedRole="FINANCE">
                    <FinanceDashboard section="reports" />
                  </ProtectedRoute>
                }
              />

              {/* Dealer / Retailer Routes */}
              <Route
                path="/dealer/dashboard"
                element={
                  <ProtectedRoute allowedRole="DEALER">
                    <DealerDashboard section="overview" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dealer/catalog"
                element={
                  <ProtectedRoute allowedRole="DEALER">
                    <DealerDashboard section="catalog" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dealer/orders"
                element={
                  <ProtectedRoute allowedRole="DEALER">
                    <DealerDashboard section="orders" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dealer/tracking"
                element={
                  <ProtectedRoute allowedRole="DEALER">
                    <DealerDashboard section="tracking" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dealer/invoices"
                element={
                  <ProtectedRoute allowedRole="DEALER">
                    <DealerDashboard section="invoices" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dealer/payments"
                element={
                  <ProtectedRoute allowedRole="DEALER">
                    <DealerDashboard section="payments" />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<RootRedirect />} />
            </Routes>
          </BrowserRouter>
        </DataProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
