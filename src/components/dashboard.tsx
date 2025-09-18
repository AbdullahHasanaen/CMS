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
      <header className="bg-white w-[80vw] shadow-md sm:flex flex-col rounded-b-2xl flex flex-col   ">
        <div className=" w-full px-6 py-4 flex items-center justify-start  rounded-b-xl outline outline-0 foucus-within:outline-0 "
        style={{backgroundColor:'#253a7d'}}>
          <div className="flex items-center gap-2 bg-white p-5 mr-3 rounded-lg w-[200px] h-[45px]">
      <img
        src="./assets/icons/user.svg"
        alt="user"
        className="rounded-full w-12 h-12 p-2"
      />
      <h3 className="text-gray-800 font-semibold">Admin</h3>
        </div>
          <nav className="flex gap-6 ">
            {menuItems.map((item) => (
              <button
                key={item.id}
                className={`outline 
                  outline-0 
                  foucus-within:outline-0 flex justify-start items-center gap-2 px-3 py-2 rounded-md transition-colors relative
                  ${
                    activeTab === item.id
                      ? "text-blue-600 font-semibold outline-0 border-none "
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
          <div>
            <h1 className="ml-30 font-sans sans-serif font-share font-normal not-italic text-white ">أعمال</h1>
          </div>
        </div>
      </header>

      {/* Main Content - full height except navbar */}
      <main className="flex-1 p-6">
        <div className=" w-full h-full bg-white rounded-2xl shadow-xl p-8 overflow-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
