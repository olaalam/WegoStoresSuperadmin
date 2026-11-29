import { useState } from "react";
import GenericDataTable from "@/components/GenericDataTable";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGet } from "@/hooks/useGet";

export default function OrdersList() {
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [filters, setFilters] = useState({
    user_id: "all",
    from: "",
    to: "",
  });

  const { data: listsRes } = useGet({
    key: ["orders-summary-lists"],
    url: "/super_admin/orders/lists",
  });

  const params = {
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
    ...(filters.user_id !== "all" ? { user_id: filters.user_id } : {}),
    ...(filters.from ? { from: filters.from } : {}),
    ...(filters.to ? { to: filters.to } : {}),
  };

  const { data, isLoading } = useGet({
    key: ["orders-summary", params],
    url: "/super_admin/orders",
    params,
  });

  const orders = data?.data?.orders || [];
  const totalPages = data?.data?.pagination?.totalPages || 1;
  const usersList = listsRes?.data?.users || [];

  const columns = [
    { accessorKey: "name", header: "Merchant Name" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "phone", header: "Phone" },
    {
      accessorKey: "total_orders",
      header: "Total Orders Value",
      cell: ({ row }) => (
        <span className="font-bold text-primary">
          {Number(row.original.total_orders || 0).toFixed(2)}
        </span>
      ),
    },
  ];

  const filterSlot = (
    <>
      <div className="space-y-1">
        <Label className="text-xs">Merchant</Label>
        <Select
          value={filters.user_id}
          onValueChange={(v) => {
            setPagination((p) => ({ ...p, pageIndex: 0 }));
            setFilters((f) => ({ ...f, user_id: v }));
          }}
        >
          <SelectTrigger className="w-48 h-9">
            <SelectValue placeholder="All Merchants" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Merchants</SelectItem>
            {usersList.map((u) => (
              <SelectItem key={u.id} value={u.id}>
                {u.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1">
        <Label className="text-xs">From</Label>
        <Input
          type="date"
          className="h-9 w-36"
          value={filters.from}
          onChange={(e) => setFilters((f) => ({ ...f, from: e.target.value }))}
        />
      </div>

      <div className="space-y-1">
        <Label className="text-xs">To</Label>
        <Input
          type="date"
          className="h-9 w-36"
          value={filters.to}
          onChange={(e) => setFilters((f) => ({ ...f, to: e.target.value }))}
        />
      </div>
    </>
  );

  return (
    <GenericDataTable
      title="Orders Summary"
      columns={columns}
      data={orders}
      isLoading={isLoading}
      queryKey="orders-summary"
      actions={false}
      hideSearch
      filterSlot={filterSlot}
      pagination={pagination}
      setPagination={setPagination}
      pageCount={totalPages}
    />
  );
}
