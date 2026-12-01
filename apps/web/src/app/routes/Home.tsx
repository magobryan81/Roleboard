import AppSidebar from "@/features/jobs/components/SidebarComponent/Sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
const Home = () => {
  return (
    <>
      <SidebarProvider>
        <AppSidebar />

        
      </SidebarProvider>
      <main className="flex-1 min-w-0">
          {/* Home page content */}
      </main>
    </>
  )
}

export default Home