import { useNavigate } from "react-router-dom";
import AddPage from "@/components/AddPage";
import { useGet } from "@/hooks/useGet";

export default function WalletOrderForm() {
  const navigate = useNavigate();

  const { data: listsRes } = useGet({
    key: ["wallet-orders-lists"],
    url: "/super_admin/wallet_orders/lists",
  });

  const users = listsRes?.data?.users || [];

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
      name: "wallet",
      label: "Wallet Amount",
      type: "number",
      required: true,
      placeholder: "500.00",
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
      title="Wallet Order"
      apiUrl="/super_admin/wallet_orders"
      queryKey="wallet-orders"
      method="POST"
      fields={fields}
      useFormData
      onSuccessAction={() => navigate("/wallet-orders")}
    />
  );
}
