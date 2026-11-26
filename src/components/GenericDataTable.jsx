import { useState, useMemo, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Pencil,
  Trash2,
  Plus,
  Search,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  X,
} from "lucide-react";
import DeleteDialog from "./DeleteDialog";
import LoadingSpinner from "./LoadingSpinner";
import { useMutation } from "@/hooks/useMutation";

const getPaginationRange = (currentPage, totalPages) => {
  const current = currentPage + 1;

  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (current <= 3) {
    return [1, 2, 3, 4, "...", totalPages];
  }
  if (current >= totalPages - 2) {
    return [1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }
  return [1, "...", current - 1, current, current + 1, "...", totalPages];
};

const getSavedPageSize = () => {
  const savedSize = localStorage.getItem("tablePageSize");
  return savedSize ? Number(savedSize) : 15;
};

export default function GenericDataTable({
  columns,
  data = [],
  title,
  onAdd,
  onEdit,
  editApiUrl,
  deleteApiUrl,
  queryKey,
  isLoading,
  actions = true,
  highlightedId,
  pagination: controlledPagination,
  setPagination: setControlledPagination,
  requireInactiveReason = false,
  deleteWithoutId = false,
  pageCount: controlledPageCount,
  statusWithoutId = false,
  hideSearch = false,
  isRTL = false,
}) {
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);
  const [deleteId, setDeleteId] = useState(null);

  const [inactiveDialog, setInactiveDialog] = useState({
    isOpen: false,
    rowId: null,
    keyName: null,
    newStatus: null,
  });
  const [inactiveReason, setInactiveReason] = useState("");

  const location = useLocation();
  const activeHighlightedId = highlightedId ?? location.state?.highlightedId;

  const [internalPagination, setInternalPagination] = useState({
    pageIndex: location.state?.pageIndex ?? location.state?.fromPage ?? 0,
    pageSize: getSavedPageSize(),
  });
  const pagination = controlledPagination ?? internalPagination;
  const setPagination = setControlledPagination ?? setInternalPagination;

  useEffect(() => {
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, [globalFilter, setPagination]);

  const sortedData = useMemo(() => {
    if (!Array.isArray(data)) return [];
    return [...data].sort((a, b) => {
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return bTime - aTime;
    });
  }, [data]);

  useEffect(() => {
    if (activeHighlightedId && sortedData.length) {
      const index = sortedData.findIndex(
        (item) => String(item.id || item._id) === String(activeHighlightedId)
      );
      if (index !== -1) {
        const targetPageIndex = Math.floor(index / pagination.pageSize);
        setPagination((prev) =>
          prev.pageIndex === targetPageIndex
            ? prev
            : { ...prev, pageIndex: targetPageIndex }
        );
      }
    } else if (location.state?.pageIndex !== undefined && sortedData.length) {
      setPagination((prev) =>
        prev.pageIndex === location.state.pageIndex
          ? prev
          : { ...prev, pageIndex: location.state.pageIndex }
      );
    }
  }, [
    activeHighlightedId,
    sortedData,
    pagination.pageSize,
    setPagination,
    location.state?.pageIndex,
  ]);

  const closeInactiveDialog = () => {
    setInactiveDialog({
      isOpen: false,
      rowId: null,
      keyName: null,
      newStatus: null,
    });
    setInactiveReason("");
  };

  const updateStatusMutation = useMutation({
    url: ({ id }) =>
      !statusWithoutId && id ? `${editApiUrl}/${id}` : editApiUrl,
    method: "put",
    invalidateKeys: queryKey
      ? Array.isArray(queryKey)
        ? queryKey
        : [queryKey]
      : [],
    successMessage: "Status updated successfully",
    errorMessage: "Failed to update status",
    onSuccess: () => {
      closeInactiveDialog();
    },
  });

  const submitInactiveReason = () => {
    const { rowId, keyName, newStatus } = inactiveDialog;
    updateStatusMutation.mutate({
      id: rowId,
      data: {
        [keyName]: newStatus,
        ...(inactiveReason ? { inactiveReason } : {}),
      },
    });
  };

  const tableColumns = useMemo(() => {
    const baseColumns = [
      {
        id: "rowNumber",
        header: "#",
        cell: ({ row, table }) => {
          const pageIndex = table.getState().pagination.pageIndex;
          const pageSize = table.getState().pagination.pageSize;
          const indexInCurrentPage = table
            .getRowModel()
            .rows.findIndex((r) => r.id === row.id);

          return (
            <span className="font-mono text-xs font-semibold text-muted-foreground">
              {pageIndex * pageSize + indexInCurrentPage + 1}
            </span>
          );
        },
        size: 60,
      },
    ];

    columns.forEach((col) => {
      if (col.cell) {
        baseColumns.push(col);
        return;
      }

      const isStatusField =
        col.accessorKey === "status" || col.accessorKey === "isActive";

      if (isStatusField && editApiUrl) {
        baseColumns.push({
          ...col,
          cell: ({ row }) => {
            const currentStatus = row.getValue(col.accessorKey);
            const isActive =
              currentStatus === "active" ||
              currentStatus === true ||
              currentStatus === 1;
            const isBlocked = currentStatus === "blocked";
            const rowId = row.original.id || row.original._id;

            return (
              <div className="flex items-center justify-center gap-2">
                <Switch
                  checked={isActive}
                  disabled={updateStatusMutation.isPending}
                  onCheckedChange={(checked) => {
                    const newStatus =
                      col.accessorKey === "isActive"
                        ? checked
                        : checked
                          ? "active"
                          : "inactive";

                    if (!checked && requireInactiveReason) {
                      setInactiveDialog({
                        isOpen: true,
                        rowId,
                        keyName: col.accessorKey,
                        newStatus,
                      });
                    } else {
                      updateStatusMutation.mutate({
                        id: rowId,
                        data: { [col.accessorKey]: newStatus },
                      });
                    }
                  }}
                />
                <span
                  className={cn(
                    "text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full",
                    isActive
                      ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400"
                      : isBlocked
                        ? "bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400"
                        : "bg-muted text-muted-foreground"
                  )}
                >
                  {isActive ? "Active" : isBlocked ? "Blocked" : "Inactive"}
                </span>
              </div>
            );
          },
        });
      } else {
        baseColumns.push(col);
      }
    });

    if (actions) {
      baseColumns.push({
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const rowId = row.original.id || row.original._id;
          return (
            <div className="flex items-center justify-center gap-1">
              {onEdit && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    try {
                      window.history.replaceState(
                        {
                          ...window.history.state,
                          usr: {
                            ...window.history.state?.usr,
                            highlightedId: rowId,
                            pageIndex: pagination.pageIndex,
                          },
                        },
                        document.title
                      );
                    } catch (e) {
                      console.error("Error saving history state:", e);
                    }
                    onEdit(row.original);
                  }}
                  className="h-8 w-8 text-muted-foreground hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors"
                >
                  <Pencil className="h-4 w-4" />
                </Button>
              )}
              {deleteApiUrl && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setDeleteId(deleteWithoutId ? "single" : rowId)}
                  className="h-8 w-8 text-muted-foreground hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          );
        },
      });
    }

    return baseColumns;
  }, [
    columns,
    onEdit,
    deleteApiUrl,
    actions,
    editApiUrl,
    updateStatusMutation,
    requireInactiveReason,
    deleteWithoutId,
    pagination.pageIndex,
  ]);

  const table = useReactTable({
    data: sortedData,
    columns: tableColumns,
    state: {
      globalFilter,
      pagination,
      sorting,
    },
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    autoResetPageIndex: false,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: controlledPageCount
      ? undefined
      : getPaginationRowModel(),
    manualPagination: !!controlledPageCount,
    pageCount: controlledPageCount ?? undefined,
    initialState: {
      pagination: {
        pageSize: getSavedPageSize(),
      },
    },
  });

  const currentPage = table.getState().pagination.pageIndex;
  const totalPages = controlledPageCount ?? table.getPageCount();
  const paginationRange = useMemo(
    () => getPaginationRange(currentPage, totalPages),
    [currentPage, totalPages]
  );

  return (
    <div className="relative w-full min-w-0 space-y-4 sm:space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/20 to-primary/5 text-primary shadow-sm sm:h-12 sm:w-12">
            <span className="text-xl font-black uppercase">{title?.[0]}</span>
          </div>

          <div className="space-y-0.5">
            <h2 className="truncate text-lg font-bold tracking-tight sm:text-xl">
              {title}
            </h2>
            <p className="text-xs text-muted-foreground font-medium">
              Manage and monitor{" "}
              <span className="font-semibold text-primary">{title}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-end sm:self-center w-full sm:w-auto">
          <Select
            value={String(pagination.pageSize)}
            onValueChange={(value) => {
              const newSize = Number(value);
              localStorage.setItem("tablePageSize", newSize);
              setPagination((prev) => ({
                ...prev,
                pageSize: newSize,
                pageIndex: 0,
              }));
            }}
          >
            <SelectTrigger className="w-[75px] h-10 text-xs rounded-xl bg-background shadow-sm">
              <SelectValue placeholder={pagination.pageSize} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="15">15</SelectItem>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>

          {!hideSearch && (
            <div className="relative w-full sm:w-64">
              <Search
                className={cn(
                  "absolute top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground",
                  isRTL ? "right-3" : "left-3"
                )}
              />
              <Input
                placeholder="Search..."
                value={globalFilter ?? ""}
                onChange={(e) => setGlobalFilter(e.target.value)}
                className={cn(
                  "h-10 rounded-xl bg-background shadow-sm text-sm",
                  isRTL ? "pr-9 pl-4" : "pl-9 pr-4"
                )}
              />
            </div>
          )}

          {onAdd && (
            <Button
              onClick={() => {
                try {
                  window.history.replaceState(
                    {
                      ...window.history.state,
                      usr: {
                        ...window.history.state?.usr,
                        pageIndex: pagination.pageIndex,
                      },
                    },
                    document.title
                  );
                } catch (e) {
                  console.error("Error saving history state:", e);
                }
                onAdd();
              }}
              className="h-10 rounded-xl font-medium shadow-sm gap-2 shrink-0"
            >
              <Plus className="h-4 w-4" />
              <span>Add New</span>
            </Button>
          )}
        </div>
      </div>

      {/* TABLE BOX */}
      <div className="rounded-2xl border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table className="min-w-[680px]">
            <TableHeader className="bg-muted/50 border-b">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow
                  key={headerGroup.id}
                  className="hover:bg-transparent border-none"
                >
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className="h-14 align-middle text-xs font-bold uppercase tracking-wider text-muted-foreground py-4 px-6 text-center"
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={tableColumns.length}
                    className="text-center h-48"
                  >
                    <div className="flex flex-col items-center justify-center gap-2">
                      <LoadingSpinner className="h-6 w-6 text-primary" />
                    </div>
                  </TableCell>
                </TableRow>
              ) : table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => {
                  const rowId = row.original.id || row.original._id;
                  const isHighlighted =
                    String(rowId) === String(activeHighlightedId);
                  return (
                    <TableRow
                      key={row.id}
                      className={cn(
                        "group border-b transition-colors duration-300",
                        isHighlighted
                          ? "bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100/70 border-l-4 border-l-amber-500 font-semibold"
                          : "hover:bg-muted/40"
                      )}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell
                          key={cell.id}
                          className="py-4 px-6 align-middle text-sm font-medium text-center"
                        >
                          <div className="flex items-center justify-center w-full">
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </div>
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={tableColumns.length}
                    className="text-center h-48 text-sm text-muted-foreground font-medium"
                  >
                    No data found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="h-9 w-9 p-0 rounded-lg"
            >
              {isRTL ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </Button>

            {paginationRange.map((page, index) => {
              if (page === "...") {
                return (
                  <span
                    key={`dots-${index}`}
                    className="h-9 w-7 flex items-center justify-center text-muted-foreground text-xs font-bold select-none"
                  >
                    ...
                  </span>
                );
              }

              const pageIndex = page - 1;
              const isSelected = currentPage === pageIndex;

              return (
                <Button
                  key={page}
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  onClick={() => table.setPageIndex(pageIndex)}
                  className="h-9 w-9 p-0 rounded-lg font-semibold text-xs"
                >
                  {page}
                </Button>
              );
            })}

            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="h-9 w-9 p-0 rounded-lg"
            >
              {isRTL ? (
                <ChevronLeft className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      )}

      {/* INACTIVE REASON DIALOG */}
      {inactiveDialog.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-card rounded-2xl shadow-xl w-[90%] max-w-md p-6 relative border">
            <button
              onClick={closeInactiveDialog}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-100 text-orange-600 rounded-full">
                <AlertCircle size={24} />
              </div>
              <h3 className="text-lg font-bold">Inactive Reason</h3>
            </div>

            <p className="text-sm text-muted-foreground mb-4">
              Please enter the reason for setting this item to inactive.
            </p>

            <Input
              value={inactiveReason}
              onChange={(e) => setInactiveReason(e.target.value)}
              placeholder="Enter reason..."
              className="mb-6 h-12"
              autoFocus
            />

            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={closeInactiveDialog}>
                Cancel
              </Button>
              <Button
                onClick={submitInactiveReason}
                className="bg-orange-600 hover:bg-orange-700 text-white"
                disabled={updateStatusMutation.isPending}
              >
                {updateStatusMutation.isPending && (
                  <LoadingSpinner className="h-4 w-4 mr-2 text-white" />
                )}
                Confirm
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE DIALOG */}
      <DeleteDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        apiUrl={deleteApiUrl}
        onSuccessKey={queryKey}
        id={deleteWithoutId ? null : deleteId}
      />
    </div>
  );
}
