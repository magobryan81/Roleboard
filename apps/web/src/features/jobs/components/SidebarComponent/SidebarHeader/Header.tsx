import { Link } from "react-router-dom";
import {
    SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
} from "@/components/ui/sidebar";

export const Header = () => (
    <SidebarHeader>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton size="lg" render={<Link to="/job" />}>
                    <img src="/roleboard-logo.png" alt="" className="size-8 rounded-md" />
                    <span className="text-lg font-bold">Roleboard</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
    </SidebarHeader>
);