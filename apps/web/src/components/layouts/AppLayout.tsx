import useAuth from "@/hooks/useAuth";
import { Navigate, Outlet } from "react-router-dom";
import { Spinner } from "../ui/Spinner";

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { Sidebar } from "@/components/ui/sidebar";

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
            <Sidebar />

            <SidebarInset>
                <Outlet />
            </SidebarInset>
        </SidebarProvider>
    );
};