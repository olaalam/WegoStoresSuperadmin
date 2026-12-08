import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GenericDataTable from "@/components/GenericDataTable";
import { useGet } from "@/hooks/useGet";

export default function SectionsList() {
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  const { data, isLoading } = useGet({
    key: ["sections", pagination.pageIndex, pagination.pageSize],
    url: "/super_admin/sections",
    params: {
      page: pagination.pageIndex + 1,
      limit: pagination.pageSize,
    },
  });

  const sections = data?.data?.sections || [];
  const totalPages = data?.data?.pagination?.totalPages || 1;

  const columns = [
    { accessorKey: "name", header: "Name" },
    {
      id: "theme",
      accessorFn: (section) => section.theme?.name || "—",
      header: "Theme",
      cell: ({ row }) => row.original.theme?.name || "—",
    },
    { accessorKey: "status", header: "Status" },
  ];

  return (
    <GenericDataTable
      title="Sections"
      columns={columns}
      data={sections}
      isLoading={isLoading}
      queryKey="sections"
      editApiUrl="/super_admin/sections"
      deleteApiUrl="/super_admin/sections"
      bulkDeleteApiUrl="/super_admin/sections/bulk"
      pagination={pagination}
      setPagination={setPagination}
      pageCount={totalPages}
      onAdd={() => navigate("/sections/add")}
      onEdit={(item) =>
        navigate(`/sections/edit/${item.id}`, { state: { item } })
      }
    />
  );
}
