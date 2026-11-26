import { ShoppingBag, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
      <Card className="w-full max-w-lg shadow-sm">
        <CardHeader className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="gap-1">
              <Sparkles className="h-3.5 w-3.5" />
              Ready for E-Commerce
            </Badge>
            <ShoppingBag className="h-5 w-5 text-muted-foreground" />
          </div>
          <CardTitle className="text-2xl font-bold">WegoStores</CardTitle>
          <CardDescription>
            React (JSX) + Vite + Tailwind CSS + shadcn/ui + TanStack Query +
            Axios + Sonner + Zustand
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button
            onClick={() =>
              toast.success("WegoStores is ready! Start building your store.")
            }
          >
            Test Sonner Toast
          </Button>
          <Button variant="outline">Browse Products</Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default App;
