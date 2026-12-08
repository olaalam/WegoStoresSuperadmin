import { useLocation, useNavigate, useParams } from "react-router-dom";
import AddPage from "@/components/AddPage";
import { useGet } from "@/hooks/useGet";

export default function SectionForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initialFromState = location.state?.item;

  const { data } = useGet({
    key: ["section", id],
    url: `/super_admin/sections/${id}`,
    enabled: Boolean(id) && !initialFromState,
  });

  const { data: themesData } = useGet({
    key: ["section-themes"],
    url: "/super_admin/sections/lists",
  });

  const initialData = initialFromState || data?.data?.section;
  const themes = themesData?.data?.themes || [];

  const fields = [
    {
      name: "name",
      label: "Name",
      required: true,
      placeholder: "hero_banner",
    },
    {
      name: "theme_id",
      label: "Theme",
      type: "select",
      required: true,
      options: themes.map((theme) => ({
        value: theme.id,
        label: theme.name,
      })),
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
      title="Section"
      apiUrl="/super_admin/sections"
      queryKey="sections"
      method={id ? "PUT" : "POST"}
      fields={fields}
      initialData={initialData}
      transformPayload={(values) => ({
        name: values.name,
        theme_id: values.theme_id,
        status: Boolean(values.status),
      })}
      onSuccessAction={() => navigate("/sections")}
    />
  );
}
