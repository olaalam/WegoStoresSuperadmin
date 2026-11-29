import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GenericDataTable from "@/components/GenericDataTable";
import { useGet } from "@/hooks/useGet";

export default function PackagesList() {
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  const { data, isLoading } = useGet({
    key: ["packages", pagination.pageIndex, pagination.pageSize],
    url: "/super_admin/packages",
    params: {
      page: pagination.pageIndex + 1,
      limit: pagination.pageSize,
    },
  });

  const packages = data?.data?.packages || [];
  const totalPages = data?.data?.pagination?.totalPages || 1;

  const columns = [
    {
      accessorKey: "name",
      header: "Package Name",
      cell: ({ row }) => (
        <div className="text-left">
          <div className="font-semibold">{row.original.name}</div>
          {row.original.names?.en && (
            <div className="text-xs text-muted-foreground">
              {row.original.names.en}
            </div>
          )}
        </div>
      ),
    },
    { accessorKey: "price", header: "Price" },
    { accessorKey: "orders_from", header: "Orders From" },
    {
      accessorKey: "orders_to",
      header: "Orders To",
      cell: ({ row }) =>
        row.original.orders_to === null || row.original.orders_to === undefined
          ? "Unlimited"
          : row.original.orders_to,
    },
    { accessorKey: "sort", header: "Sort" },
  ];

  return (
    <GenericDataTable
      title="Packages"
      columns={columns}
      data={packages}
      isLoading={isLoading}
      queryKey="packages"
      deleteApiUrl="/super_admin/packages"
      bulkDeleteApiUrl="/super_admin/packages/bulk"
      pagination={pagination}
      setPagination={setPagination}
      pageCount={totalPages}
      onAdd={() => navigate("/packages/add")}
      onEdit={(item) =>
        navigate(`/packages/edit/${item.id}`, { state: { item } })
      }
    />
  );
}
