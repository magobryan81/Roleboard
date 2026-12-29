import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    SidebarGroup, SidebarGroupContent,
    SidebarMenu, SidebarMenuButton, SidebarMenuItem,
    SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import {
    Search,
    ChevronDown, ChevronRight,
} from "lucide-react";
import { sections } from "../../../../../config/NavbarData.tsx";

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState<Record<string, boolean>>({ Home: true });
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu
           className="flex flex-col gap-2"
        >
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Search">
              <Search />
              <span>Search</span>
              <kbd className="ml-auto rounded border px-1.5 text-[11px] group-data-[collapsible=icon]:hidden">
                Ctrl K
              </kbd>
            </SidebarMenuButton>
          </SidebarMenuItem>
          {sections.map((s) => {
            const isOpen = !!open[s.label];
            const active = s.items.some((i) =>
              i.to === "/" ? pathname === "/" : pathname.startsWith(i.to)
            );
            const Chevron = isOpen ? ChevronDown : ChevronRight;
            
            return (
              <SidebarMenuItem 
                key={s.label}
              >
                <SidebarMenuButton
                  tooltip={s.label}
                  isActive={active}
                  aria-expanded={isOpen}
                  onClick={() => setOpen((o) => ({ ...o, [s.label]: !o[s.label] }))}
                  className="hover:bg-green-200 cursor-pointer text-label"
                >
                  <s.icon />
                  <span>{s.label}</span>
                    {s.soon && (
                      <span className="ml-auto rounded-full bg-sidebar-accent px-2 text-[11px]">
                        Soon
                      </span>
                    )}
                    <Chevron className={s.soon ? "" : "ml-auto"} />
                    </SidebarMenuButton>

                      {isOpen && (
                        <SidebarMenuSub>
                          {s.items.map((i) => (
                            <SidebarMenuSubItem key={i.label}>
                              <SidebarMenuSubButton
                                  isActive={pathname === i.to}
                                  render={<Link to={i.to} />}
                                  className="hover:bg-green-200 cursor-pointer text-label"
                              >
                                  <span>{i.label}</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      )}
                </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}