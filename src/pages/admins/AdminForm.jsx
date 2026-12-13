import { useLocation, useNavigate, useParams } from "react-router-dom";
import AddPage from "@/components/AddPage";
import { useGet } from "@/hooks/useGet";

export default function AdminForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initialFromState = location.state?.item;

  const { data } = useGet({
    key: ["admin", id],
    url: `/super_admin/admins/${id}`,
    enabled: Boolean(id) && !initialFromState,
  });

  const initialData = initialFromState || data?.data?.admin;

  const fields = [
    { name: "name", label: "Name", required: true, placeholder: "Super Admin" },
    {
      name: "email",
      label: "Sign-in email",
      type: "email",
      required: true,
      placeholder: "admin@wegostores.com",
      fullWidth: true,
      copyable: true,
      helpText:
        "This email will be used to sign in to the admin dashboard. Make sure it is valid and accessible.",
    },
    {
      name: "password",
      label: id ? "New Password (optional)" : "Password",
      type: "password",
      required: !id,
      placeholder: "Min 6 characters",
    },
  ];

  return (
    <AddPage
      title="Admin Account"
      description="Create secure dashboard access for an administrator."
      apiUrl="/super_admin/admins"
      queryKey="admins"
      method={id ? "PUT" : "POST"}
      fields={fields}
      initialData={initialData}
      transformPayload={(values) => {
        const payload = { name: values.name, email: values.email };
        if (values.password) payload.password = values.password;
        return payload;
      }}
      onSuccessAction={() => navigate("/admins")}
    />
  );
}
