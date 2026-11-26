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
    url: `/users/${id}`,
    enabled: Boolean(id) && !initialFromState,
  });

  const initialData = initialFromState || data?.data || data;

  const fields = [
    { name: "name", label: "Full Name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    ...(id
      ? []
      : [{ name: "password", label: "Password", type: "password", required: true }]),
    {
      name: "role",
      label: "Role",
      type: "select",
      required: true,
      options: [
        { label: "Super Admin", value: "super_admin" },
        { label: "Admin", value: "admin" },
        { label: "Customer", value: "customer" },
      ],
    },
  ];

  return (
    <AddPage
      title="User"
      apiUrl="/users"
      queryKey="users"
      method={id ? "PUT" : "POST"}
      fields={fields}
      initialData={initialData}
      onSuccessAction={() => navigate("/users")}
    />
  );
}
