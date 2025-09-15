import React, { useState } from "react";
import { Home, Monitor, Link as LinkIcon, Clock, Image, BarChart2 } from "lucide-react";
import Programm from "./Sub components/programm";
import Links from "./Sub components/link";
import Media from "./Sub components/media";
import Screen from "./Sub components/screen";
import ShowTime from "./Sub components/showTime";
import Reports from "./Sub components/report";

type Tab = "program" | "links" | "screen" | "show-time" | "media" | "reports";

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>("reports");

  const renderContent = () => {
    switch (activeTab) {
      case "program":
        return <Programm />;
      case "media":
        return <Media />;
      case "screen":
        return <Screen />;
      case "show-time":
        return <ShowTime />;
      case "reports":
        return <Reports />;
      default:
        return null;
    }
  };

  const menuItems = [
    { id: "reports", label: "Reports", icon: <BarChart2 size={18} /> },
    { id: "program", label: "Program", icon: <Home size={18} /> },
    { id: "media", label: "Media", icon: <Image size={18} /> },
    { id: "screen", label: "Screens", icon: <Monitor size={18} /> },
    { id: "show-time", label: "Show Time", icon: <Clock size={18} /> },

  ];

  return (
    <div className=" h-screen ">
      {/* Navbar */}
      <header className="bg-white shadow-md sm:flex flex-col rounded-b-2xl flex flex-col  sm:w-50px md:bg-gray-100 lg:bg-gray-100 sm:bg-red-100 ">
        <div className=" w-full px-6 py-4 flex items-center justify-between bg-blue-950 rounded-b-xl outline outline-0 foucus-within:outline-0">
          <img src="./public/assets/aamal.webp" alt="" className="rounded-[50%] p-5 w-25 h-25 "/>
          <nav className="flex gap-6">
            {menuItems.map((item) => (
              <button
                key={item.id}
                className={`outline 
                  outline-0 
                  foucus-within:outline-0 
                  flex 
                  items-center 
                  gap-2
                  px-3 py-2 rounded-md transition-colors relative
                  ${
                    activeTab === item.id
                      ? "text-blue-600 font-semibold"
                      : "text-gray-600 hover:text-blue-500"
                  }`}
                onClick={() => setActiveTab(item.id as Tab)}
              >
                {item.icon}
                <span>{item.label}</span>
                {activeTab === item.id && (
                  <span className="outline outline-0 focus:border-none focus-within:outline-0 absolute bottom-0 left-0 w-full h-[2px] bg-blue-500 rounded-xl"></span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content - full height except navbar */}
      <main className="flex-1 p-6 ">
        <div className=" w-full h-full bg-white rounded-2xl shadow-xl p-8 overflow-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
