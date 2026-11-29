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
    url: `/super_admin/packages/${id}`,
    enabled: Boolean(id) && !initialFromState,
  });

  const rawPackage = initialFromState || data?.data?.package;
  const initialData = rawPackage
    ? {
        ...rawPackage,
        name_ar: rawPackage.names?.ar || rawPackage.name || "",
        name_en: rawPackage.names?.en || "",
        orders_to:
          rawPackage.orders_to === null || rawPackage.orders_to === undefined
            ? ""
            : rawPackage.orders_to,
      }
    : undefined;

  const fields = [
    {
      name: "name_ar",
      label: "Package Name (Arabic)",
      required: true,
      placeholder: "باقة الأعمال",
    },
    {
      name: "name_en",
      label: "Package Name (English)",
      required: false,
      placeholder: "Business Package",
    },
    {
      name: "price",
      label: "Price",
      type: "number",
      required: true,
      placeholder: "299.00",
    },
    {
      name: "sort",
      label: "Sort Order",
      type: "number",
      required: true,
      placeholder: "1",
    },
    {
      name: "orders_from",
      label: "Orders From",
      type: "number",
      required: true,
      placeholder: "0",
    },
    {
      name: "orders_to",
      label: "Orders To (leave empty for unlimited)",
      type: "number",
      required: false,
      placeholder: "Unlimited",
    },
  ];

  return (
    <AddPage
      title="Package"
      apiUrl="/super_admin/packages"
      queryKey="packages"
      method={id ? "PUT" : "POST"}
      fields={fields}
      initialData={initialData}
      transformPayload={(values) => {
        const nameObj = { ar: values.name_ar };
        if (values.name_en?.trim()) nameObj.en = values.name_en.trim();

        const hasOrdersTo =
          values.orders_to !== "" &&
          values.orders_to !== null &&
          values.orders_to !== undefined &&
          !Number.isNaN(values.orders_to);

        return {
          name: nameObj,
          price: Number(values.price),
          orders_from: Number(values.orders_from),
          orders_to: hasOrdersTo ? Number(values.orders_to) : null,
          sort: Number(values.sort),
        };
      }}
      onSuccessAction={() => navigate("/packages")}
    />
  );
}
