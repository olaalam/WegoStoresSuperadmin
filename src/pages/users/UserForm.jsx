import { useLocation, useNavigate, useParams } from "react-router-dom";
import AddPage from "@/components/AddPage";
import { useGet } from "@/hooks/useGet";

export default function UserForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initialFromState = location.state?.item;

  const { data } = useGet({
    key: ["user", id],
    url: `/super_admin/users/${id}`,
    enabled: Boolean(id) && !initialFromState,
  });

  const { data: listsRes } = useGet({
    key: ["users-lists"],
    url: "/super_admin/users/lists",
  });

  const packages = listsRes?.data?.packages || [];
  const initialData = initialFromState || data?.data?.user;

  const fields = [
    { name: "name", label: "Store / User Name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "subdomain", label: "Subdomain", required: true, placeholder: "ahmed" },
    { name: "phone", label: "Phone", required: true, placeholder: "01012345678" },
    {
      name: "password",
      label: id ? "New Password (optional)" : "Password",
      type: "password",
      required: !id,
    },
    {
      name: "package_id",
      label: "Package",
      type: "select",
      required: false,
      options: packages.map((pkg) => ({
        label: `${pkg.name} (${pkg.price})`,
        value: pkg.id,
      })),
    },
    {
      name: "wallet",
      label: "Wallet Balance",
      type: "number",
      required: false,
      placeholder: "0",
    },
  ];

  return (
    <AddPage
      title="User (Tenant)"
      apiUrl="/super_admin/users"
      queryKey="users"
      method={id ? "PUT" : "POST"}
      fields={fields}
      initialData={initialData}
      transformPayload={(values) => {
        const payload = {
          name: values.name,
          email: values.email,
          subdomain: values.subdomain,
          phone: values.phone,
          package_id: values.package_id || null,
          wallet:
            values.wallet !== "" &&
            values.wallet !== undefined &&
            !Number.isNaN(values.wallet)
              ? Number(values.wallet)
              : 0,
        };
        if (values.password) payload.password = values.password;
        return payload;
      }}
      onSuccessAction={() => navigate("/users")}
    />
  );
}
