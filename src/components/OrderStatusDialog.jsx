import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation } from "@/hooks/useMutation";

export default function OrderStatusDialog({
  open,
  onOpenChange,
  orderId,
  actionType, // "approve" | "reject"
  apiBaseUrl, // e.g. "/super_admin/user_orders" or "/super_admin/wallet_orders"
  queryKey,
}) {
  const [rejectReason, setRejectReason] = useState("");

  const statusMutation = useMutation({
    url: `${apiBaseUrl}/${orderId}/status`,
    method: "patch",
    invalidateKeys: Array.isArray(queryKey) ? queryKey : [queryKey],
    onSuccess: () => {
      setRejectReason("");
      onOpenChange(false);
    },
  });

  const isReject = actionType === "reject";

  const handleConfirm = () => {
    if (isReject && !rejectReason.trim()) return;
    statusMutation.mutate(
      isReject
        ? { status: "reject", reject_reason: rejectReason.trim() }
        : { status: "approve" }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isReject ? "Reject Order" : "Approve Order"}
          </DialogTitle>
          <DialogDescription>
            {isReject
              ? "Please provide a reason for rejecting this order."
              : "Are you sure you want to approve this order?"}
          </DialogDescription>
        </DialogHeader>

        {isReject && (
          <div className="space-y-2 py-2">
            <Label htmlFor="reject_reason">Reject Reason *</Label>
            <Input
              id="reject_reason"
              placeholder="e.g. Receipt is unclear"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              autoFocus
            />
          </div>
        )}

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={statusMutation.isPending}
          >
            Cancel
          </Button>
          <Button
            variant={isReject ? "destructive" : "default"}
            onClick={handleConfirm}
            disabled={
              statusMutation.isPending || (isReject && !rejectReason.trim())
            }
          >
            {statusMutation.isPending
              ? "Processing..."
              : isReject
                ? "Confirm Reject"
                : "Confirm Approve"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
