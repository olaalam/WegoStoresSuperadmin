import { Route, Routes } from "react-router-dom";
import Layout from "@/components/Layout";
import Dashboard from "@/pages/Dashboard";
import PackagesList from "@/pages/packages/PackagesList";
import PackageForm from "@/pages/packages/PackageForm";
import UsersList from "@/pages/users/UsersList";
import UserForm from "@/pages/users/UserForm";
import OrdersList from "@/pages/orders/OrdersList";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/packages" element={<PackagesList />} />
        <Route path="/packages/add" element={<PackageForm />} />
        <Route path="/packages/edit/:id" element={<PackageForm />} />
        <Route path="/users" element={<UsersList />} />
        <Route path="/users/add" element={<UserForm />} />
        <Route path="/users/edit/:id" element={<UserForm />} />
        <Route path="/orders" element={<OrdersList />} />
      </Route>
    </Routes>
  );
}

export default App;
