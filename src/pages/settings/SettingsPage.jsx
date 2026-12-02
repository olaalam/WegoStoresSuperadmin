import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGet } from "@/hooks/useGet";
import { useMutation } from "@/hooks/useMutation";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function SettingsPage() {
  const { data, isLoading } = useGet({
    key: ["general-settings"],
    url: "/super_admin/settings",
  });

  const settings = data?.data?.settings;
  const [permissionDays, setPermissionDays] = useState(7);

  useEffect(() => {
    if (settings?.perimission_days !== undefined) {
      setPermissionDays(settings.perimission_days);
    }
  }, [settings]);

  const saveMutation = useMutation({
    url: "/super_admin/settings",
    method: "post",
    invalidateKeys: ["general-settings"],
    successMessage: "Settings updated successfully",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    saveMutation.mutate({ perimission_days: Number(permissionDays) });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner className="h-8 w-8" />
      </div>
    );
  }

  return (
    <Card className="max-w-xl mx-auto shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-neutral-950 via-zinc-700 to-zinc-500 dark:from-white dark:via-zinc-300 dark:to-zinc-500 bg-clip-text text-transparent">
          General Settings
        </CardTitle>
        <CardDescription>
          Manage global Super Admin configuration.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="perimission_days">Permission Days</Label>
            <Input
              id="perimission_days"
              type="number"
              min={0}
              value={permissionDays}
              onChange={(e) => setPermissionDays(e.target.value)}
              required
            />
          </div>

          <div className="flex justify-end pt-4 border-t">
            <Button type="submit" disabled={saveMutation.isPending}>
              {saveMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Settings
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
