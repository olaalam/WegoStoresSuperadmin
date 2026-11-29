import { useLocation, useNavigate, useParams } from "react-router-dom";
import AddPage from "@/components/AddPage";
import { useGet } from "@/hooks/useGet";

export default function PaymentMethodForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initialFromState = location.state?.item;

  const { data } = useGet({
    key: ["payment-method", id],
    url: `/super_admin/payment_methods/${id}`,
    enabled: Boolean(id) && !initialFromState,
  });

  const initialData = initialFromState || data?.data?.paymentMethod;

  const fields = [
    {
      name: "name",
      label: "Name",
      required: true,
      placeholder: "Visa & MasterCard",
    },
    {
      name: "icon",
      label: "Icon Image",
      type: "file",
      accept: "image/*",
      required: !id,
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      fullWidth: true,
      required: false,
      placeholder: "Payment method description...",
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
      title="Payment Method"
      apiUrl="/super_admin/payment_methods"
      queryKey="payment-methods"
      method={id ? "PUT" : "POST"}
      fields={fields}
      initialData={initialData}
      useFormData
      transformPayload={(values) => ({
        name: values.name,
        icon: values.icon,
        description: values.description || "",
        status: Boolean(values.status),
      })}
      onSuccessAction={() => navigate("/payment-methods")}
    />
  );
}
