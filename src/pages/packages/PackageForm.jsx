import { useLocation, useNavigate, useParams } from "react-router-dom";
import AddPage from "@/components/AddPage";
import { useGet } from "@/hooks/useGet";

export default function PackageForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initialFromState = location.state?.item;

  const { data } = useGet({
    key: ["package", id],
    url: `/packages/${id}`,
    enabled: Boolean(id) && !initialFromState,
  });

  const initialData = initialFromState || data?.data || data;

  const fields = [
    { name: "name", label: "Package Name", required: true, placeholder: "e.g. Pro Plan" },
    { name: "price", label: "Price", type: "number", required: true, placeholder: "e.g. 99" },
    { name: "duration", label: "Duration (days)", type: "number", required: true, placeholder: "30" },
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      options: [
        { label: "Active", value: "active" },
        { label: "Inactive", value: "inactive" },
      ],
    },
  ];

  return (
    <AddPage
      title="Package"
      apiUrl="/packages"
      queryKey="packages"
      method={id ? "PUT" : "POST"}
      fields={fields}
      initialData={initialData}
      onSuccessAction={() => navigate("/packages")}
    />
  );
}
