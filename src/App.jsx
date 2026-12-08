import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "@/components/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import LandingPage from "@/pages/LandingPage";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import AdminsList from "@/pages/admins/AdminsList";
import AdminForm from "@/pages/admins/AdminForm";
import PackagesList from "@/pages/packages/PackagesList";
import PackageForm from "@/pages/packages/PackageForm";
import UsersList from "@/pages/users/UsersList";
import UserForm from "@/pages/users/UserForm";
import UserOrdersList from "@/pages/user-orders/UserOrdersList";
import UserOrderForm from "@/pages/user-orders/UserOrderForm";
import WalletOrdersList from "@/pages/wallet-orders/WalletOrdersList";
import WalletOrderForm from "@/pages/wallet-orders/WalletOrderForm";
import OrdersList from "@/pages/orders/OrdersList";
import PaymentMethodsList from "@/pages/payment-methods/PaymentMethodsList";
import PaymentMethodForm from "@/pages/payment-methods/PaymentMethodForm";
import PaymobSettings from "@/pages/paymob/PaymobSettings";
import SettingsPage from "@/pages/settings/SettingsPage";
import ThemesList from "@/pages/themes/ThemesList";
import ThemeForm from "@/pages/themes/ThemeForm";
import SectionsList from "@/pages/sections/SectionsList";
import SectionForm from "@/pages/sections/SectionForm";
import SectionThemesList from "@/pages/section-themes/SectionThemesList";
import SectionThemeForm from "@/pages/section-themes/SectionThemeForm";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/admin" element={<Dashboard />} />

          {/* Admins */}
          <Route path="/admins" element={<AdminsList />} />
          <Route path="/admins/add" element={<AdminForm />} />
          <Route path="/admins/edit/:id" element={<AdminForm />} />

          {/* Packages */}
          <Route path="/packages" element={<PackagesList />} />
          <Route path="/packages/add" element={<PackageForm />} />
          <Route path="/packages/edit/:id" element={<PackageForm />} />

          {/* Users (Tenants) */}
          <Route path="/users" element={<UsersList />} />
          <Route path="/users/add" element={<UserForm />} />
          <Route path="/users/edit/:id" element={<UserForm />} />

          {/* User Orders */}
          <Route path="/user-orders" element={<UserOrdersList />} />
          <Route path="/user-orders/add" element={<UserOrderForm />} />

          {/* Wallet Orders */}
          <Route path="/wallet-orders" element={<WalletOrdersList />} />
          <Route path="/wallet-orders/add" element={<WalletOrderForm />} />

          {/* Merchant Orders Summary */}
          <Route path="/orders" element={<OrdersList />} />

          {/* Payment Methods */}
          <Route path="/payment-methods" element={<PaymentMethodsList />} />
          <Route path="/payment-methods/add" element={<PaymentMethodForm />} />
          <Route path="/payment-methods/edit/:id" element={<PaymentMethodForm />} />

          {/* Paymob & General Settings */}
          <Route path="/paymob" element={<PaymobSettings />} />
          <Route path="/settings" element={<SettingsPage />} />

          {/* Themes */}
          <Route path="/themes" element={<ThemesList />} />
          <Route path="/themes/add" element={<ThemeForm />} />
          <Route path="/themes/edit/:id" element={<ThemeForm />} />

          {/* Sections */}
          <Route path="/sections" element={<SectionsList />} />
          <Route path="/sections/add" element={<SectionForm />} />
          <Route path="/sections/edit/:id" element={<SectionForm />} />

          {/* Section Themes */}
          <Route path="/section-themes" element={<SectionThemesList />} />
          <Route path="/section-themes/add" element={<SectionThemeForm />} />
          <Route
            path="/section-themes/edit/:id"
            element={<SectionThemeForm />}
          />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
