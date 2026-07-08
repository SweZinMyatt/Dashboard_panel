import {
  Archive,
  ChartColumnBig,
  ChevronDown,
  ChevronRight,
  CircleGauge,
  CirclePlus,
  CircleQuestionMark,
  ClipboardClock,
  ClipboardList,
  Combine,
  Database,
  Ellipsis,
  FileHeart,
  Folder,
  Mail,
  Plus,
  Search,
  Settings,
  StickyNote,
  Users,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,

  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '../ui/sidebar'
import SideBarHeader from './sidebarheader'
import { Button } from '../ui/button'
import { Link } from '@tanstack/react-router'
import { useActionState, useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '../ui/collapsible'
import Footer from './footer'

const items = [
  {
    name: 'Dashboard',
    url: '/dashboard',
    icon: <CircleGauge />,
  },
  {
    name: 'Lifecycle',
    url: '/lifecycle',
    icon: <Combine />,
  },
  {
    name: 'Analytics',
    url: '/analytics',
    icon: <ChartColumnBig />,
  },
  {
    name: 'Projects',
    url: '/dashboard',
    icon: <Folder />,
  },
  {
    name: 'Team',
    url: '/team',
    icon: <Users />,
  },
]

const documentItems = [
  {
    name: 'Data Library',
    url: '/dataLibrary',
    icon: <Database />,
  },
  {
    name: 'Reports',
    url: '/reports',
    icon: <ClipboardClock />,
  },
  {
    name: 'Word Assistant',
    url: '/wordAssistant',
    icon: <StickyNote />,
  },
]
const moreItems = [
  {
    name: 'Archive',
    url: '/archive',
    icon: <Archive />,
  },
  {
    name: 'Favourite',
    url: '/favourite',
    icon: <FileHeart />,
  },
]
const Iitems = [
  {
    name: 'Settings',
    url: '/settings',
    icon: <Settings />,
  },
  {
    name: 'Get Help',
    url: '/help',
    icon: <CircleQuestionMark />,
  },
  {
    name: 'Search',
    url: '/search',
    icon: <Search />,
  },
]
function AppSideBar() {
 const{open}=useSidebar()
  return (
    <Sidebar collapsible='icon'>
      <SideBarHeader />
      <SidebarContent className="ms-3 text-black mt-4">
        <div className="flex gap-3">
          <Button className={`flex gap-2 flex-1 ${open?"":"justify-center"}`} >
            <CirclePlus />
            {open&& <p>Quick Create</p>}
          </Button>
          <Button variant="outline">
            <Mail />
          </Button>
        </div>

        <SidebarMenu className="font-medium">
          {items.map((item) => (
            <SidebarMenuItem key={item.name}>
              <SidebarMenuButton asChild>
                <Link to={item.url}>
                  {item.icon}
                  {open&& <span>{item.name}</span>}
                  
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarGroupLabel className="mt-4">Documents</SidebarGroupLabel>
        <SidebarGroupAction>
          <Plus /> <span className="sr-only">Add Project</span>
        </SidebarGroupAction>
        <SidebarGroupContent>
          <SidebarMenu>
            {documentItems.map((document) => (
              <SidebarMenuItem key={document.name}>
                <SidebarMenuButton asChild>
                  <Link to={document.url}>
                    {document.icon}
                    {open&& <span>{document.name}</span>}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
            <Collapsible asChild>
              <SidebarMenuItem className='font-medium'>
                <>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      <Ellipsis className="h-4 w-4" />
                      <span>More</span>
                    </SidebarMenuButton>
                  </CollapsibleTrigger>

                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {moreItems.map((item) => (
                        <SidebarMenuSubItem key={item.name}>
                          <SidebarMenuSubButton asChild>
                            <Link to={item.url}>
                              {item.icon}
                              {open && <span>{item.name}</span>}
                              
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </>
              </SidebarMenuItem>
            </Collapsible>
          </SidebarMenu>
        </SidebarGroupContent>
         <SidebarMenu className="font-medium mt-4 mb-3">
          {Iitems.map((item) => (
            <SidebarMenuItem key={item.name}>
              <SidebarMenuButton asChild>
                <Link to={item.url}>
                  {item.icon}
                  {open && <span>{item.name}</span>}
                  
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <Footer />
    </Sidebar>
  )
}

export default AppSideBar
