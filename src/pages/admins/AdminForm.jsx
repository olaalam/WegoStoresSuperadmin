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
      label: "Email",
      type: "email",
      required: true,
      placeholder: "admin@wegostores.com",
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
      title="Admin"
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
