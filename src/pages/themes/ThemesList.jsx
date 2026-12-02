import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GenericDataTable from "@/components/GenericDataTable";
import { useGet } from "@/hooks/useGet";

export default function ThemesList() {
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  const { data, isLoading } = useGet({
    key: ["themes", pagination.pageIndex, pagination.pageSize],
    url: "/super_admin/themes",
    params: {
      page: pagination.pageIndex + 1,
      limit: pagination.pageSize,
    },
  });

  const themes = data?.data?.themes || [];
  const totalPages = data?.data?.pagination?.totalPages || 1;

  const columns = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "status", header: "Status" },
  ];

  return (
    <GenericDataTable
      title="Themes"
      columns={columns}
      data={themes}
      isLoading={isLoading}
      queryKey="themes"
      editApiUrl="/super_admin/themes"
      deleteApiUrl="/super_admin/themes"
      bulkDeleteApiUrl="/super_admin/themes/bulk"
      pagination={pagination}
      setPagination={setPagination}
      pageCount={totalPages}
      onAdd={() => navigate("/themes/add")}
      onEdit={(item) =>
        navigate(`/themes/edit/${item.id}`, { state: { item } })
      }
    />
  );
}
