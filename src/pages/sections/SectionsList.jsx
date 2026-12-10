import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GenericDataTable from "@/components/GenericDataTable";
import { useGet } from "@/hooks/useGet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export default function SectionsList() {
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [themeId, setThemeId] = useState("all");
  const [status, setStatus] = useState("all");

  const params = {
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
    ...(themeId !== "all" && { theme_id: themeId }),
    ...(status !== "all" && { status }),
  };

  const { data, isLoading } = useGet({
    key: ["sections", pagination.pageIndex, pagination.pageSize],
    url: "/super_admin/sections",
    params,
  });

  const { data: themesData } = useGet({
    key: ["section-themes"],
    url: "/super_admin/sections/lists",
  });

  const sections = data?.data?.sections || [];
  const totalPages = data?.data?.pagination?.totalPages || 1;
  const themes = Array.isArray(themesData?.data?.themes)
    ? themesData.data.themes
    : Array.isArray(themesData?.data)
      ? themesData.data
      : [];

  const columns = [
    { accessorKey: "name", header: "Name" },
    {
      id: "themes",
      accessorFn: (section) =>
        section.themes?.map((theme) => theme.name).join(", ") || "—",
      header: "Themes",
      cell: ({ row }) =>
        row.original.themes?.map((theme) => theme.name).join(", ") || "—",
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
      filterSlot={
        <>
          <div className="space-y-1.5">
            <Label htmlFor="theme-filter">Theme</Label>
            <Select
              value={themeId}
              onValueChange={(value) => {
                setThemeId(value);
                setPagination((previous) => ({ ...previous, pageIndex: 0 }));
              }}
            >
              <SelectTrigger id="theme-filter" className="w-48">
                <SelectValue placeholder="All themes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All themes</SelectItem>
                {themes.map((theme) => (
                  <SelectItem key={theme.id} value={String(theme.id)}>
                    {theme.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="status-filter">Status</Label>
            <Select
              value={status}
              onValueChange={(value) => {
                setStatus(value);
                setPagination((previous) => ({ ...previous, pageIndex: 0 }));
              }}
            >
              <SelectTrigger id="status-filter" className="w-40">
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="true">Active</SelectItem>
                <SelectItem value="false">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </>
      }
    />
  );
}
