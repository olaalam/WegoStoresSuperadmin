import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GenericDataTable from "@/components/GenericDataTable";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGet } from "@/hooks/useGet";

export default function SectionThemesList() {
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [filters, setFilters] = useState({
    section_id: "all",
    status: "all",
  });

  const params = {
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
    ...(filters.section_id !== "all"
      ? { section_id: filters.section_id }
      : {}),
    ...(filters.status !== "all" ? { status: filters.status } : {}),
  };

  const { data: sectionsData } = useGet({
    key: ["section-themes-sections"],
    url: "/super_admin/section_themes/lists",
  });

  const { data, isLoading } = useGet({
    key: ["section-themes"],
    url: "/super_admin/section_themes",
    params,
  });

  const sectionThemes = data?.data?.sectionThemes || [];
  const sections = sectionsData?.data?.sections || [];
  const totalPages =
    data?.data?.pagination?.pages ??
    data?.data?.pagination?.totalPages ??
    1;

  const updateFilter = (key, value) => {
    setPagination((current) => ({ ...current, pageIndex: 0 }));
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const columns = [
    { accessorKey: "name", header: "Name" },
    {
      id: "section",
      accessorFn: (sectionTheme) => sectionTheme.section?.name || "—",
      header: "Section",
      cell: ({ row }) => row.original.section?.name || "—",
    },
    { accessorKey: "status", header: "Status" },
  ];

  const filterSlot = (
    <>
      <div className="space-y-1">
        <Label className="text-xs">Section</Label>
        <Select
          value={filters.section_id}
          onValueChange={(value) => updateFilter("section_id", value)}
        >
          <SelectTrigger className="h-9 w-52">
            <SelectValue placeholder="All Sections" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sections</SelectItem>
            {sections.map((section) => (
              <SelectItem key={section.id} value={section.id}>
                {section.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1">
        <Label className="text-xs">Status</Label>
        <Select
          value={filters.status}
          onValueChange={(value) => updateFilter("status", value)}
        >
          <SelectTrigger className="h-9 w-40">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="true">Active</SelectItem>
            <SelectItem value="false">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </>
  );

  return (
    <GenericDataTable
      title="Section Themes"
      columns={columns}
      data={sectionThemes}
      isLoading={isLoading}
      queryKey="section-themes"
      editApiUrl="/super_admin/section_themes"
      deleteApiUrl="/super_admin/section_themes"
      bulkDeleteApiUrl="/super_admin/section_themes/bulk"
      pagination={pagination}
      setPagination={setPagination}
      pageCount={totalPages}
      filterSlot={filterSlot}
      onAdd={() => navigate("/section-themes/add")}
      onEdit={(item) =>
        navigate(`/section-themes/edit/${item.id}`, { state: { item } })
      }
    />
  );
}
