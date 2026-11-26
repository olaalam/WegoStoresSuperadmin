import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { ChevronDown, ChevronRight, HelpCircle, Store } from "lucide-react";
import { adminNavItems } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function AppSidebar({ side = "left", items = adminNavItems }) {
  const { open } = useSidebar();
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState([]);

  useEffect(() => {
    const activeParentMenu = items.find(
      (item) =>
        item.subItems?.some((subItem) =>
          location.pathname.startsWith(subItem.url)
        ) ||
        (item.url !== "/" && location.pathname.startsWith(item.url))
    );

    if (activeParentMenu) {
      setOpenMenus((prev) =>
        prev.includes(activeParentMenu.title)
          ? prev
          : [...prev, activeParentMenu.title]
      );
    }
  }, [location.pathname, items]);

  const toggleMenu = (title, e) => {
    e?.stopPropagation();
    setOpenMenus((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  return (
    <Sidebar side={side} variant="sidebar" collapsible="icon">
      <SidebarHeader className="flex items-center justify-center py-5 border-b">
        <Link to="/" className="flex items-center gap-2.5 px-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Store className="h-5 w-5" />
          </div>
          {open && (
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight leading-none">
                WegoStores
              </span>
              <span className="text-[11px] font-medium text-muted-foreground mt-0.5">
                Super Admin
              </span>
            </div>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent className="pt-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1 px-2">
              {items.map((item) => {
                const IconComponent = item.icon;
                const hasSubItems = item.subItems?.length > 0;
                const isOpen = openMenus.includes(item.title);

                const isActive =
                  item.url === "/"
                    ? location.pathname === "/"
                    : location.pathname === item.url ||
                      location.pathname.startsWith(`${item.url}/`) ||
                      item.subItems?.some((sub) =>
                        location.pathname.startsWith(sub.url)
                      );

                const targetUrl = hasSubItems
                  ? item.subItems[0].url
                  : item.url;

                return (
                  <div key={item.title}>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild tooltip={item.title}>
                        <Link
                          to={targetUrl}
                          className={cn(
                            "flex items-center w-full gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 select-none",
                            open ? "justify-start" : "justify-center",
                            isActive
                              ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                          )}
                        >
                          {IconComponent ? (
                            <IconComponent size={20} className="shrink-0" />
                          ) : (
                            <HelpCircle size={20} className="shrink-0" />
                          )}
                          {open && (
                            <>
                              <span className="text-sm font-medium truncate">
                                {item.title}
                              </span>
                              {hasSubItems && (
                                <span
                                  className="ml-auto shrink-0 p-1 hover:bg-black/10 rounded-full"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    toggleMenu(item.title, e);
                                  }}
                                >
                                  {isOpen ? (
                                    <ChevronDown size={16} />
                                  ) : (
                                    <ChevronRight size={16} />
                                  )}
                                </span>
                              )}
                            </>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    {hasSubItems && isOpen && open && (
                      <div className="ml-6 mt-1 space-y-1">
                        {item.subItems.map((subItem) => {
                          const isSubActive =
                            location.pathname === subItem.url ||
                            location.pathname.startsWith(`${subItem.url}/`);
                          const SubIcon = subItem.icon;

                          return (
                            <SidebarMenuItem key={subItem.title}>
                              <SidebarMenuButton asChild>
                                <Link
                                  to={subItem.url}
                                  className={cn(
                                    "flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all",
                                    isSubActive
                                      ? "bg-primary/15 text-primary font-medium"
                                      : "text-muted-foreground hover:bg-accent"
                                  )}
                                >
                                  {SubIcon && (
                                    <SubIcon size={16} className="shrink-0" />
                                  )}
                                  <span className="truncate">
                                    {subItem.title}
                                  </span>
                                </Link>
                              </SidebarMenuButton>
                            </SidebarMenuItem>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 text-center text-xs text-muted-foreground">
        {open && "WegoStores Admin v1.0"}
      </SidebarFooter>
    </Sidebar>
  );
}
