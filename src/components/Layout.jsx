import { useLocation, useNavigate, Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppSidebar } from "./AppSidebar";
import useAuthStore from "@/store/useAuthStore";
import useThemeStore from "@/store/useThemeStore";
import {
  LogOut,
  ChevronLeft,
  ChevronRight,
  UserCircle2,
  Sun,
  Moon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Layout({ isRTL = false }) {
  const { setLogout, user } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();
  const location = useLocation();
  const navigate = useNavigate();

  const handleBack = () => {
    const editMatch = location.pathname.match(/^(\/.*?)\/edit\/([^/]+)$/);
    if (editMatch) {
      navigate(editMatch[1], {
        state: {
          highlightedId: editMatch[2],
          pageIndex: location.state?.fromPage,
        },
      });
      return;
    }

    const addMatch = location.pathname.match(/^(\/.*?)\/add$/);
    if (addMatch) {
      navigate(addMatch[1], {
        state: { pageIndex: location.state?.fromPage },
      });
      return;
    }

    if (window.history.length <= 2) {
      navigate("/");
    } else {
      navigate(-1);
    }
  };

  return (
    <TooltipProvider delayDuration={0}>
      <SidebarProvider dir={isRTL ? "rtl" : "ltr"}>
        <AppSidebar side={isRTL ? "right" : "left"} />

        <main className="relative flex flex-col flex-1 min-w-0 min-h-screen bg-background">
          <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-14 items-center justify-between gap-2 px-4 sm:px-6">
              {/* Left: Sidebar Trigger & Back Button */}
              <div className="flex items-center gap-2">
                <SidebarTrigger />
                {location.pathname !== "/" && (
                  <button
                    onClick={handleBack}
                    className="p-1.5 rounded-md hover:bg-accent transition-colors"
                    title="Go back"
                  >
                    {isRTL ? (
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronLeft className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>
                )}
              </div>

              {/* Right: Theme Toggle & Profile Dropdown */}
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleTheme}
                  className="rounded-full p-2 text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
                  title={theme === "dark" ? "Light Mode" : "Dark Mode"}
                >
                  {theme === "dark" ? (
                    <Sun className="w-5 h-5" />
                  ) : (
                    <Moon className="w-5 h-5" />
                  )}
                </button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 rounded-full p-1 hover:bg-accent transition-colors">
                      <UserCircle2 className="w-7 h-7 text-muted-foreground hover:text-primary" />
                      {user?.name && (
                        <span className="hidden sm:inline text-sm font-medium pr-1">
                          {user.name}
                        </span>
                      )}
                    </button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end" className="w-48 rounded-xl">
                    <DropdownMenuItem
                      onClick={() => navigate("/profile")}
                      className="cursor-pointer flex items-center gap-2"
                    >
                      <UserCircle2 size={16} />
                      <span>Profile</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      onClick={setLogout}
                      className="cursor-pointer flex items-center gap-2 text-destructive focus:text-destructive"
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>

          <div className="flex-1 p-4 sm:p-6">
            <Outlet />
          </div>
        </main>
      </SidebarProvider>
    </TooltipProvider>
  );
}
