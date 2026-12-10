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

  const section = initialFromState || data?.data?.section;
  const themes = Array.isArray(themesData?.data?.themes)
    ? themesData.data.themes
    : Array.isArray(themesData?.data)
      ? themesData.data
      : [];
  const initialData = section
    ? {
        ...section,
        theme_ids:
          section.theme_ids ||
          section.themes?.map((theme) => theme.id) ||
          (section.theme?.id ? [section.theme.id] : []),
      }
    : undefined;

  const fields = [
    {
      name: "name",
      label: "Name",
      required: true,
      placeholder: "hero_banner",
    },
    {
      name: "theme_ids",
      label: "Themes",
      type: "multi-select",
      required: true,
      fullWidth: true,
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
        theme_ids: values.theme_ids,
        status: Boolean(values.status),
      })}
      onSuccessAction={() => navigate("/sections")}
    />
  );
}
