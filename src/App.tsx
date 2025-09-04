import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from "@/components/theme-provider"
import { Link } from 'react-router-dom'
import Dashboard from './components/dashboard'
import News from './components/news'
import Ads from './components/ads'
import Prev from './components/prev'
import Users from './components/users'
import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import {
  Sidebar,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from './components/ui/sidebar'


function App({ children }: { children?: ReactNode }) {
  const [dateTimeString, setDateTimeString] = useState(new Date().toLocaleString())

  useEffect(() => {
    const id = setInterval(() => {
      setDateTimeString(new Date().toLocaleString())
    }, 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <BrowserRouter>
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <h2>My Sidebar</h2>
            <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
              {children}
            </ThemeProvider>
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
              <Link to="/dashboard">Dashboard</Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
               <SidebarMenuButton asChild>
              <Link to="/news">News</Link>
              </SidebarMenuButton> 
            </SidebarMenuItem>
            <SidebarMenuItem>
               <SidebarMenuButton asChild>
              <Link to="/ads">Ads</Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
               <SidebarMenuButton asChild>
              <Link to="/prev">prev</Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
               <SidebarMenuButton asChild>
              <Link to="/users">Users</Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <span>Aamal  {dateTimeString}</span>
        </SidebarFooter>
      </Sidebar>
      <div className="app">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/news" element={<News />} />  
            <Route path="/ads" element={<Ads />} />
            <Route path="/prev" element={<Prev />} />
            <Route path="/users" element={<Users />} />
            <Route path="/" element={<Dashboard />} />
          </Routes>
        </div>
    </SidebarProvider>
    </BrowserRouter>



  )
}

export default App