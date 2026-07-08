import {
  CircleUser,
  LogOut,
  MessageSquareDot,
  MoreVertical,
  Receipt,
} from 'lucide-react'

import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '../ui/sidebar'

import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '../ui/popover'
import { Button } from '../ui/button'
import { Link } from '@tanstack/react-router'

function Footer() {
  return (
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton className="h-14">
            <Avatar className="size-9">
              <AvatarImage
                src="https://ui.shadcn.com/avatars/shadcn.jpg"
                className="grayscale"
              />

              <AvatarFallback>CN</AvatarFallback>
            </Avatar>

            <div className="flex flex-1 flex-col text-left">
              <span className="text-sm font-semibold">shadcn</span>

              <span className="text-xs text-muted-foreground">
                m@example.com
              </span>
            </div>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="secondary">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="start">
                <PopoverHeader className=" border-b border-slate-300 pb-4">
                  <PopoverTitle className="flex gap-2">
                    <Avatar className="size-9">
                      <AvatarImage src="https://ui.shadcn.com/avatars/shadcn.jpg" />

                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>

                    <div className="flex flex-1 flex-col text-left">
                      <span className="text-sm font-semibold">shadcn</span>

                      <span className="text-xs text-muted-foreground">
                        m@example.com
                      </span>
                    </div>
                  </PopoverTitle>
                </PopoverHeader>
                <PopoverDescription className='list-none text-black border-b border-slate-300 pb-4'>
                  {popoverItems.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton asChild>
                        <Link to={item.url}>
                          {item.icon}
                          <span>{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </PopoverDescription>
                <SidebarMenuItem key="Logout" className='list-none'>
                  <SidebarMenuButton asChild>
                        <Link to="/logOut">
                          <LogOut/>
                          <span>Log out</span>
                        </Link>
                      </SidebarMenuButton>
                </SidebarMenuItem>
              </PopoverContent>
            </Popover>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  )
}

const popoverItems = [
  {
    name: 'Account',
    url: '/account',
    icon: <CircleUser/>,
  },
  {
    name: 'Billing',
    url: '/billing',
    icon: <Receipt/>,
  },
  {
    name: 'Notifications',
    url: '/notifications',
    icon: <MessageSquareDot/>,
  },
]
export default Footer
