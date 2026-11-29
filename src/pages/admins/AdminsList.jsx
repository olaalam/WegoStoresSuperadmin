import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GenericDataTable from "@/components/GenericDataTable";
import { useGet } from "@/hooks/useGet";

export default function AdminsList() {
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  const { data, isLoading } = useGet({
    key: ["admins", pagination.pageIndex, pagination.pageSize],
    url: "/super_admin/admins",
    params: {
      page: pagination.pageIndex + 1,
      limit: pagination.pageSize,
    },
  });

  const admins = data?.data?.admins || [];
  const totalPages = data?.data?.pagination?.totalPages || 1;

  const columns = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "email", header: "Email" },
    {
      accessorKey: "createdAt",
      header: "Created At",
      cell: ({ row }) =>
        row.original.createdAt
          ? new Date(row.original.createdAt).toLocaleDateString()
          : "-",
    },
  ];

  return (
    <GenericDataTable
      title="Admins"
      columns={columns}
      data={admins}
      isLoading={isLoading}
      queryKey="admins"
      deleteApiUrl="/super_admin/admins"
      pagination={pagination}
      setPagination={setPagination}
      pageCount={totalPages}
      onAdd={() => navigate("/admins/add")}
      onEdit={(item) =>
        navigate(`/admins/edit/${item.id}`, { state: { item } })
      }
    />
  );
}
