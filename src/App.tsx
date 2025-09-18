import './App.css'

import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { ThemeProvider } from "@/components/theme-provider"
import { Link } from 'react-router-dom'
import Dashboard from './components/dashboard'
import News from './components/news'
import Ads from './components/ads'
import Prev from './components/prev'
import Users from './components/users'
import type { ReactNode } from 'react'
import Login from './components/login'
import { useEffect, useState } from 'react';
import Documentation from './components/decu'
import TextEditor from './components/edit'
import Display from './components/display'
  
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
  const location = useLocation()

  useEffect(() => {
    const id = setInterval(() => {
      setDateTimeString(new Date().toLocaleString())
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const showSidebar = location.pathname !== '/login' && location.pathname !== '/display'
  return (
     
    <SidebarProvider>
      {showSidebar && (
        <Sidebar>
          <SidebarHeader>
            
            <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
              {children}
            </ThemeProvider>
          </SidebarHeader>
          <SidebarSeparator />
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/display">Display Screen</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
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
               <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/edit">Text Writor</Link>
                </SidebarMenuButton>
              </SidebarMenuItem> 
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/decu">Documentation</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
             
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <span>Aamal  {dateTimeString}</span>
          </SidebarFooter>
        </Sidebar>
      )}
      <div className="app">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/news" element={<News />} />  
          <Route path="/ads" element={<Ads />} />
          <Route path="/prev" element={<Prev />} />
          <Route path="/users" element={<Users />} />
          <Route path="/edit" element={<TextEditor />} />
          <Route path="/decu" element={<Documentation />} />
          <Route path="/Display" element={<Display />} />
        </Routes>
      </div>
    </SidebarProvider>
  )
}


export default function RootApp(props: { children?: ReactNode }) {
  return (
    <BrowserRouter>
      <App {...props} />
    </BrowserRouter>
  )
}