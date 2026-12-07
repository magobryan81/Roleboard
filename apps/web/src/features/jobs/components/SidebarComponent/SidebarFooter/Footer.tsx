// components/layouts/sidebar/AppSidebarFooter.tsx
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ChevronsLeft, LogOut } from "lucide-react";
import {
    SidebarFooter, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from "@/components/ui/sidebar";
import useAuth, { AUTH } from "@/hooks/useAuth";
// import { logout } from "@/lib/api";

export const Footer = () => {
    const { user } = useAuth();
    const { toggleSidebar } = useSidebar();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    // const { mutate: signOut } = useMutation({
    //     mutationFn: logout,
    //     onSuccess: () => {
    //         queryClient.removeQueries({ queryKey: [AUTH] });
    //         navigate("/login", { replace: true });
    //     },
    // });

    return (
        <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    {/* <SidebarMenuButton tooltip="Collapse sidebar" onClick={toggleSidebar}>
                        <ChevronsLeft />
                        <span>Collapse</span>
                    </SidebarMenuButton> */}
                </SidebarMenuItem>

                <SidebarMenuItem>
                    <div className="flex h-12 items-center gap-2 px-2">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sidebar-accent text-sm font-bold">
                            {user?.email?.[0]?.toUpperCase()}
                        </div>
                        <p className="min-w-0 flex-1 truncate text-sm group-data-[collapsible=icon]:hidden">
                            {user?.email}
                        </p>
                    </div>
                </SidebarMenuItem>

                {/* <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Log out" onClick={() => signOut()}>
                        <LogOut />
                        <span>Log out</span>
                    </SidebarMenuButton>
                </SidebarMenuItem> */}
            </SidebarMenu>
        </SidebarFooter>
    );
};