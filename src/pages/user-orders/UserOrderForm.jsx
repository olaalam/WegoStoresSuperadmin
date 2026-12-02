import { useNavigate } from "react-router-dom";
import AddPage from "@/components/AddPage";
import { useGet } from "@/hooks/useGet";

export default function UserOrderForm() {
  const navigate = useNavigate();

  const { data: listsRes } = useGet({
    key: ["user-orders-lists"],
    url: "/super_admin/user_orders/lists",
  });

  const users = listsRes?.data?.users || [];
  const packages = listsRes?.data?.packages || [];
  const paymentMethods = listsRes?.data?.payment_methods || [];

  const fields = [
    {
      name: "user_id",
      label: "User (Tenant)",
      type: "select",
      required: true,
      options: users.map((u) => ({
        label: `${u.name} (${u.phone})`,
        value: u.id,
      })),
    },
    {
      name: "package_id",
      label: "Package",
      type: "select",
      required: true,
      options: packages.map((pkg) => ({
        label: `${pkg.name} - ${pkg.price}`,
        value: pkg.id,
      })),
    },
    {
      name: "price",
      label: "Price",
      type: "number",
      required: true,
      placeholder: "299.00",
    },
    {
      name: "payment_method_id",
      label: "Payment Method",
      type: "select",
      required: false,
      options: paymentMethods.map((method) => ({
        label: method.name,
        value: method.id,
      })),
    },
    {
      name: "payment_method",
      label: "Payment Type",
      required: false,
      placeholder: "manuel",
    },
    {
      name: "receipt",
      label: "Receipt (Image or PDF)",
      type: "file",
      accept: "image/*,application/pdf",
      required: false,
    },
  ];

  return (
    <AddPage
      title="User Order"
      apiUrl="/super_admin/user_orders"
      queryKey="user-orders"
      method="POST"
      fields={fields}
      useFormData
      onSuccessAction={() => navigate("/user-orders")}
    />
  );
}
