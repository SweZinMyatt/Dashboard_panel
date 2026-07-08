import { Outlet } from "@tanstack/react-router"
import { SidebarProvider} from "../ui/sidebar"
import Header from "./header"
import AppSideBar from "./app-sidebar"


function MainLayout() {
  return (
    <SidebarProvider>
      <AppSideBar/>
      <main className="w-full p-3">
        <Header/>
        <Outlet/>
      </main>
    </SidebarProvider>
  )
}

export default MainLayout