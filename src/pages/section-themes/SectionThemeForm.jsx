import { useLocation, useNavigate, useParams } from "react-router-dom";
import AddPage from "@/components/AddPage";
import { useGet } from "@/hooks/useGet";

export default function SectionThemeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initialFromState = location.state?.item;

  const { data } = useGet({
    key: ["section-theme", id],
    url: `/super_admin/section_themes/${id}`,
    enabled: Boolean(id) && !initialFromState,
  });

  const { data: sectionsData } = useGet({
    key: ["section-themes-sections"],
    url: "/super_admin/section_themes/lists",
  });

  const initialData =
    initialFromState || data?.data?.sectionTheme;
  const sections = sectionsData?.data?.sections || [];

  const fields = [
    {
      name: "name",
      label: "Name",
      required: true,
      placeholder: "Theme 1",
    },
    {
      name: "section_id",
      label: "Section",
      type: "select",
      required: true,
      options: sections.map((section) => ({
        value: section.id,
        label: section.name,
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
      title="Section Theme"
      apiUrl="/super_admin/section_themes"
      queryKey="section-themes"
      method={id ? "PUT" : "POST"}
      fields={fields}
      initialData={initialData}
      transformPayload={(values) => ({
        name: values.name,
        section_id: values.section_id,
        status: Boolean(values.status),
      })}
      onSuccessAction={() => navigate("/section-themes")}
    />
  );
}
