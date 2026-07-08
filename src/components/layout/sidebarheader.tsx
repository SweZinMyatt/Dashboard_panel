
import { SidebarHeader, SidebarMenu, SidebarMenuItem, useSidebar } from '../ui/sidebar'
import {  CircleDot } from 'lucide-react'

function SideBarHeader() {
  const{open}=useSidebar()
  return (
    <SidebarHeader>
    <SidebarMenu>
      <SidebarMenuItem className='ms-3'>
        <div className='flex gap-3 font-semibold'>
            <CircleDot/>{open && <span>Amce Inc.</span>}
        </div>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarHeader>
  )
}

export default SideBarHeader