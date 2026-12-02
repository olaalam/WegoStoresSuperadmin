import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, X, ExternalLink } from "lucide-react";
import GenericDataTable from "@/components/GenericDataTable";
import OrderStatusDialog from "@/components/OrderStatusDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

const STATUS_BADGE = {
  pending: "bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300",
  approve: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300",
  reject: "bg-rose-100 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300",
};

export default function UserOrdersList() {
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [filters, setFilters] = useState({
    status: "all",
    user_id: "all",
    package_id: "all",
    from: "",
    to: "",
  });
  const [statusModal, setStatusModal] = useState({
    open: false,
    orderId: null,
    actionType: "approve",
  });

  const { data: listsRes } = useGet({
    key: ["user-orders-lists"],
    url: "/super_admin/user_orders/lists",
  });

  const params = {
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
    ...(filters.status !== "all" ? { status: filters.status } : {}),
    ...(filters.user_id !== "all" ? { user_id: filters.user_id } : {}),
    ...(filters.package_id !== "all" ? { package_id: filters.package_id } : {}),
    ...(filters.from ? { from: filters.from } : {}),
    ...(filters.to ? { to: filters.to } : {}),
  };

  const { data, isLoading } = useGet({
    key: ["user-orders", params],
    url: "/super_admin/user_orders",
    params,
  });

  const orders = data?.data?.user_orders || [];
  const totalPages = data?.data?.pagination?.totalPages || 1;
  const usersList = listsRes?.data?.users || [];
  const packagesList = listsRes?.data?.packages || [];

  const columns = [
    { accessorKey: "user_name", header: "User / Store" },
    { accessorKey: "user_phone", header: "Phone" },
    { accessorKey: "package_name", header: "Package" },
    { accessorKey: "price", header: "Price" },
    {
      accessorKey: "payment_method",
      header: "Payment Method",
      cell: ({ row }) => {
        const method = row.original.payment_method_id;
        if (method && typeof method === "object") return method.name || "-";
        if (row.original.payment_method) return row.original.payment_method;
        return "-";
      },
    },
    {
      accessorKey: "receipt",
      header: "Receipt",
      cell: ({ row }) =>
        row.original.receipt ? (
          <a
            href={row.original.receipt}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            View <ExternalLink className="h-3 w-3" />
          </a>
        ) : (
          "-"
        ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const st = row.original.status;
        return (
          <div className="flex flex-col items-center gap-1">
            <Badge className={STATUS_BADGE[st] || ""}>{st}</Badge>
            {st === "reject" && row.original.reject_reason && (
              <span className="text-[11px] text-rose-500 max-w-[160px] truncate">
                {row.original.reject_reason}
              </span>
            )}
          </div>
        );
      },
    },
  ];

  const filterSlot = (
    <>
      <div className="space-y-1">
        <Label className="text-xs">Status</Label>
        <Select
          value={filters.status}
          onValueChange={(v) => {
            setPagination((p) => ({ ...p, pageIndex: 0 }));
            setFilters((f) => ({ ...f, status: v }));
          }}
        >
          <SelectTrigger className="w-36 h-9">
            <SelectValue placeholder="All" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approve">Approved</SelectItem>
            <SelectItem value="reject">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1">
        <Label className="text-xs">User</Label>
        <Select
          value={filters.user_id}
          onValueChange={(v) => {
            setPagination((p) => ({ ...p, pageIndex: 0 }));
            setFilters((f) => ({ ...f, user_id: v }));
          }}
        >
          <SelectTrigger className="w-44 h-9">
            <SelectValue placeholder="All Users" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Users</SelectItem>
            {usersList.map((u) => (
              <SelectItem key={u.id} value={u.id}>
                {u.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1">
        <Label className="text-xs">Package</Label>
        <Select
          value={filters.package_id}
          onValueChange={(v) => {
            setPagination((p) => ({ ...p, pageIndex: 0 }));
            setFilters((f) => ({ ...f, package_id: v }));
          }}
        >
          <SelectTrigger className="w-44 h-9">
            <SelectValue placeholder="All Packages" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Packages</SelectItem>
            {packagesList.map((pkg) => (
              <SelectItem key={pkg.id} value={pkg.id}>
                {pkg.name}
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
    <>
      <GenericDataTable
        title="User Orders"
        columns={columns}
        data={orders}
        isLoading={isLoading}
        queryKey="user-orders"
        deleteApiUrl="/super_admin/user_orders"
        bulkDeleteApiUrl="/super_admin/user_orders/bulk"
        pagination={pagination}
        setPagination={setPagination}
        pageCount={totalPages}
        hideSearch
        filterSlot={filterSlot}
        onAdd={() => navigate("/user-orders/add")}
        customActions={(row) =>
          row.status === "pending" && (
            <>
              <Button
                variant="ghost"
                size="icon"
                title="Approve"
                onClick={() =>
                  setStatusModal({
                    open: true,
                    orderId: row.id,
                    actionType: "approve",
                  })
                }
                className="h-8 w-8 text-emerald-600 hover:bg-emerald-50"
              >
                <Check className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                title="Reject"
                onClick={() =>
                  setStatusModal({
                    open: true,
                    orderId: row.id,
                    actionType: "reject",
                  })
                }
                className="h-8 w-8 text-rose-600 hover:bg-rose-50"
              >
                <X className="h-4 w-4" />
              </Button>
            </>
          )
        }
      />

      <OrderStatusDialog
        open={statusModal.open}
        onOpenChange={(open) => setStatusModal((s) => ({ ...s, open }))}
        orderId={statusModal.orderId}
        actionType={statusModal.actionType}
        apiBaseUrl="/super_admin/user_orders"
        queryKey="user-orders"
      />
    </>
  );
}
