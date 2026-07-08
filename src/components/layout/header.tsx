

import { Button } from '../ui/button'
import { SidebarTrigger, useSidebar } from '../ui/sidebar'

function Header() {
  const {open,isMobile}=useSidebar()
  console.log(isMobile)
  console.log("Open",open)
  return (
        <div className='flex justify-between'>
          <div className='flex gap-3 items-center text-lg '>
          <SidebarTrigger />  <p>|</p><p className='font-semibold'>Documents</p>
        </div>
        <div>
          <Button variant="secondary">GitHub</Button>
        </div>
        </div>
        
      
  )
}

export default Header