import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GenericDataTable from "@/components/GenericDataTable";
import { useGet } from "@/hooks/useGet";

export default function PaymentMethodsList() {
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  const { data, isLoading } = useGet({
    key: ["payment-methods", pagination.pageIndex, pagination.pageSize],
    url: "/super_admin/payment_methods",
    params: {
      page: pagination.pageIndex + 1,
      limit: pagination.pageSize,
    },
  });

  const paymentMethods = data?.data?.paymentMethods || [];
  const totalPages = data?.data?.pagination?.totalPages || 1;

  const columns = [
    {
      accessorKey: "icon",
      header: "Icon",
      cell: ({ row }) =>
        row.original.icon ? (
          <img
            src={row.original.icon}
            alt={row.original.name}
            className="h-9 w-9 rounded-lg object-contain border bg-white p-0.5"
          />
        ) : (
          "-"
        ),
    },
    { accessorKey: "name", header: "Name" },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => (
        <span className="max-w-[220px] truncate block">
          {row.original.description || "-"}
        </span>
      ),
    },
    { accessorKey: "status", header: "Status" },
  ];

  return (
    <GenericDataTable
      title="Payment Methods"
      columns={columns}
      data={paymentMethods}
      isLoading={isLoading}
      queryKey="payment-methods"
      editApiUrl="/super_admin/payment_methods"
      deleteApiUrl="/super_admin/payment_methods"
      pagination={pagination}
      setPagination={setPagination}
      pageCount={totalPages}
      onAdd={() => navigate("/payment-methods/add")}
      onEdit={(item) =>
        navigate(`/payment-methods/edit/${item.id}`, { state: { item } })
      }
    />
  );
}
