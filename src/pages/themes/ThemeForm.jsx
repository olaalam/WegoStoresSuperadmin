import { useLocation, useNavigate, useParams } from "react-router-dom";
import AddPage from "@/components/AddPage";
import { useGet } from "@/hooks/useGet";

export default function ThemeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initialFromState = location.state?.item;

  const { data } = useGet({
    key: ["theme", id],
    url: `/super_admin/themes/${id}`,
    enabled: Boolean(id) && !initialFromState,
  });

  const initialData = initialFromState || data?.data?.theme;

  const fields = [
    {
      name: "name",
      label: "Name",
      required: true,
      placeholder: "Modern Store",
    },
    {
      name: "status",
      label: "Active",
      type: "switch",
      required: false,
    },
  ];

  return (
    <AddPage
      title="Theme"
      apiUrl="/super_admin/themes"
      queryKey="themes"
      method={id ? "PUT" : "POST"}
      fields={fields}
      initialData={initialData}
      transformPayload={(values) => ({
        name: values.name,
        status: Boolean(values.status),
      })}
      onSuccessAction={() => navigate("/themes")}
    />
  );
}
