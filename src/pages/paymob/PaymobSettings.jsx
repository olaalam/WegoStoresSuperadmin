import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGet } from "@/hooks/useGet";
import { useMutation } from "@/hooks/useMutation";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function PaymobSettings() {
  const { data, isLoading } = useGet({
    key: ["paymob-settings"],
    url: "/super_admin/paymob",
  });

  const paymob = data?.data?.paymob;

  const [form, setForm] = useState({
    name_ar: "باي موب",
    name_en: "Paymob",
    api_key: "",
    iframe_id: "",
    integration_id: "",
    hmac: "",
    type: "test",
    status: true,
    callback_url: "",
    logo: null,
  });

  useEffect(() => {
    if (paymob) {
      setForm({
        name_ar: paymob.names?.ar || paymob.name || "باي موب",
        name_en: paymob.names?.en || "Paymob",
        api_key: paymob.api_key || "",
        iframe_id: paymob.iframe_id || "",
        integration_id: paymob.integration_id || "",
        hmac: paymob.hmac || "",
        type: paymob.type || "test",
        status: paymob.status ?? true,
        callback_url: paymob.callback_url || "",
        logo: paymob.logo || null,
      });
    }
  }, [paymob]);

  const saveMutation = useMutation({
    url: "/super_admin/paymob",
    method: "post",
    invalidateKeys: ["paymob-settings"],
    successMessage: "Paymob settings saved successfully",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append(
      "name",
      JSON.stringify({ ar: form.name_ar, en: form.name_en })
    );
    fd.append("api_key", form.api_key);
    fd.append("iframe_id", form.iframe_id);
    fd.append("integration_id", form.integration_id);
    fd.append("hmac", form.hmac);
    fd.append("type", form.type);
    fd.append("status", String(form.status));
    if (form.callback_url) fd.append("callback_url", form.callback_url);
    if (form.logo instanceof File) {
      fd.append("logo", form.logo);
    } else if (typeof form.logo === "string" && form.logo) {
      fd.append("logo", form.logo);
    }

    saveMutation.mutate(fd);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner className="h-8 w-8" />
      </div>
    );
  }

  return (
    <Card className="max-w-3xl mx-auto shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-neutral-950 via-zinc-700 to-zinc-500 dark:from-white dark:via-zinc-300 dark:to-zinc-500 bg-clip-text text-transparent">
          Paymob Settings
        </CardTitle>
        <CardDescription>
          Configure Paymob payment gateway credentials and callback URL.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Name (Arabic)</Label>
              <Input
                value={form.name_ar}
                onChange={(e) => setForm({ ...form, name_ar: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Name (English)</Label>
              <Input
                value={form.name_en}
                onChange={(e) => setForm({ ...form, name_en: e.target.value })}
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>API Key *</Label>
              <Input
                value={form.api_key}
                onChange={(e) => setForm({ ...form, api_key: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>iFrame ID *</Label>
              <Input
                value={form.iframe_id}
                onChange={(e) =>
                  setForm({ ...form, iframe_id: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Integration ID *</Label>
              <Input
                value={form.integration_id}
                onChange={(e) =>
                  setForm({ ...form, integration_id: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>HMAC Secret *</Label>
              <Input
                value={form.hmac}
                onChange={(e) => setForm({ ...form, hmac: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Environment Type</Label>
              <Select
                value={form.type}
                onValueChange={(v) => setForm({ ...form, type: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="test">Test</SelectItem>
                  <SelectItem value="live">Live</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <div className="pt-2">
                <Switch
                  checked={form.status}
                  onCheckedChange={(checked) =>
                    setForm({ ...form, status: checked })
                  }
                />
              </div>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Callback URL (optional)</Label>
              <Input
                value={form.callback_url}
                onChange={(e) =>
                  setForm({ ...form, callback_url: e.target.value })
                }
                placeholder="https://super.wegostores.com/api/paymob_callback"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Logo {!paymob && "*"}</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setForm({ ...form, logo: file });
                }}
              />
              {typeof form.logo === "string" && form.logo && (
                <img
                  src={form.logo}
                  alt="Paymob Logo"
                  className="h-16 w-auto rounded border p-1 mt-2"
                />
              )}
            </div>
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
