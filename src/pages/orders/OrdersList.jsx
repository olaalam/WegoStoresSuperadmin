import GenericDataTable from "@/components/GenericDataTable";
import { Badge } from "@/components/ui/badge";
import { useGet } from "@/hooks/useGet";

export default function OrdersList() {
  const { data, isLoading } = useGet({
    key: "orders",
    url: "/orders",
    enabled: false, // Enable when your backend /orders endpoint is ready
  });

  const orders = data?.data || data || [];

  const columns = [
    { accessorKey: "orderNumber", header: "Order #" },
    { accessorKey: "customerName", header: "Customer" },
    { accessorKey: "total", header: "Total" },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <Badge variant="secondary" className="capitalize">
          {row.getValue("status") || "pending"}
        </Badge>
      ),
    },
  ];

  return (
    <GenericDataTable
      title="Order List"
      columns={columns}
      data={orders}
      isLoading={isLoading}
      queryKey="orders"
      deleteApiUrl="/orders"
    />
  );
}
