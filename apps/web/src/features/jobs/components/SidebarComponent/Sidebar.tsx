import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
} from "@/components/ui/sidebar";

import {Header} from "./SidebarHeader/Header.tsx";
import Navbar from "./SidebarContent/Navbar";
import {Footer} from "./SidebarFooter/Footer";

export default function AppSidebar() {
    return (
        <Sidebar collapsible="offcanvas">
            <SidebarHeader>
                <Header />
            </SidebarHeader>

            <SidebarContent>
                <Navbar />
            </SidebarContent>

            <SidebarFooter>
                <Footer />
            </SidebarFooter>
        </Sidebar>
    );
}