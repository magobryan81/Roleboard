import useAuth from "@/hooks/useAuth";
import { Navigate, Outlet } from "react-router-dom";
import { Spinner } from "../ui/Spinner";

import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Sidebar } from "@/components/ui/sidebar";
import  AppSidebar  from "@/features/jobs/components/SidebarComponent/Sidebar";

export const AppLayout = () => {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="flex items-center justify-center">
                <Spinner />
            </div>
        );
    }

    if (!user) {
        return (
            <Navigate
                to="/"
                replace
                state={{
                    redirectUrl: window.location.pathname,
                }}
            />
        );
    }

    return (
        <SidebarProvider defaultOpen>
            <AppSidebar />

            <SidebarInset>
                <header className="flex h-12 items-center gap-2 border-b px-4">
                    <SidebarTrigger />
                </header>
                <div className="p-6">
                    <Outlet />
                </div>
             </SidebarInset>
        </SidebarProvider>
    );
};