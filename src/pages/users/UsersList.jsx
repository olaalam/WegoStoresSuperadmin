import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GenericDataTable from "@/components/GenericDataTable";
import { useGet } from "@/hooks/useGet";

export default function UsersList() {
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  const { data, isLoading } = useGet({
    key: ["users", pagination.pageIndex, pagination.pageSize],
    url: "/super_admin/users",
    params: {
      page: pagination.pageIndex + 1,
      limit: pagination.pageSize,
    },
  });

  const users = data?.data?.users || [];
  const totalPages = data?.data?.pagination?.totalPages || 1;

  const columns = [
    { accessorKey: "name", header: "Store Name" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "subdomain", header: "Subdomain" },
    { accessorKey: "phone", header: "Phone" },
    {
      accessorKey: "package_name",
      header: "Package",
      cell: ({ row }) => row.original.package_name || "-",
    },
    { accessorKey: "wallet", header: "Wallet" },
    { accessorKey: "orders_count", header: "Orders" },
    {
      accessorKey: "date_blocked",
      header: "Blocked",
      cell: ({ row }) => row.original.date_blocked || "-",
    },
    {
      accessorKey: "end_date",
      header: "Subscription End",
      cell: ({ row }) => row.original.end_date || "-",
    },
  ];

  return (
    <GenericDataTable
      title="Users (Tenants)"
      columns={columns}
      data={users}
      isLoading={isLoading}
      queryKey="users"
      deleteApiUrl="/super_admin/users"
      pagination={pagination}
      setPagination={setPagination}
      pageCount={totalPages}
      onAdd={() => navigate("/users/add")}
      onEdit={(item) =>
        navigate(`/users/edit/${item.id}`, { state: { item } })
      }
    />
  );
}
