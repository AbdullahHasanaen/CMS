import { ThemeProvider } from "@/components/theme-provider"
import { ModeToggle } from '../components/mode-toggle.tsx' 
import type { ReactNode } from 'react'


interface SidebarProps {
  isVisible: boolean;
}
export default function Sidebar({ children }: { children?: ReactNode } , { isVisible }: SidebarProps){


    const dual = [
        {
             title:'General',
             dec:'All options',
             img:'./assets/icons/general.svg',
        },
        {
            title:'News',
             dec:'News options',
             img:'./assets/icons/general.svg',
        },
        {
          title:'Ads',
           dec:'Ads options',
           img:'./assets/icons/general.svg',
        }
    ]
   return( <>

   <div className={`sidebar-contener  w-35% h-100vh bg-gray-500" ${isVisible ? '' : ' hidden'}`}>
       {dual.map(item =>(
        <>
        <div className="dual-boot" >
            <div className="img">{item.img}</div>
            <div className="details">
                <h3 className="sidebar-title">{item.title}</h3>
                <p className="desc">{item.dec}</p>
            </div>
        </div>


            {/* dark mode */}
         <div className="dark-mode-btn">
            <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
                <div className=''>
                {/* هنا يتم إضافة زر التبديل */}
                <ModeToggle />
                    {children}
                </div>
            </ThemeProvider>
        </div>VVV

        <div className="sidebar-content">
            <ul>
                {item.title === 'General'? (
                <>  
                <li>Home</li>
                <li>Screens</li>
                <li>News</li>
                <li>Ads</li>
                <li>prev</li>
                </>
                ):( 
                <>
                <li>Home</li>
                <li>All News</li>
                <li>Add News</li>
                <li>Edit News</li>
                <li>Delet News</li>
                </>
                )}
               
            </ul>
        </div>
        </>
       ))}
        
   </div>
    </>)
}