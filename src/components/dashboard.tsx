import React, { useState } from 'react';
import Programm from './Sub components/programm'
import Links from './Sub components/link'
import Media from './Sub components/media'
import Screen from './Sub components/screen';

type Tab = 'program' | 'links' | 'screen' | 'show-time' | 'media' | 'reports'; 

const App: React.FC = () => {

    const [activeTab, setActiveTab] = useState<Tab>('program');
    const [screenId, setScreenId] = useState<string>('');
    const [ option , setOption ] = useState<string>('');

    const handleChange = ( e: React.ChangeEvent<HTMLSelectElement> ) => {
        const value = e.target.value;
        setOption( value );
        if(!value){
        alert('Please select an option');
        }
    }

    
    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>, formName: string) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data: { [key: string]: string | File } = {};
        for (const [key, value] of formData.entries()) {
            data[key] = value;
        }
     
        data.screenId = screenId;
        console.log(`Data ${formName} New:`, data);
        e.currentTarget.reset(); 
        setScreenId(''); 
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'program':
                return (
                    <Programm />
                );
            
            case 'links':
                return (
                    <Links />
                );
            case 'media':
                return (
                    <Media />
                )
            case 'screen':
                return(
                    <Screen />
                )
        }
    };

    return (
        <div className="bg-gray-100 p-8 flex items-center justify-center min-h-screen w-[274%] overflow-x-hidden">
          
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl overflow-hidden">
                <div className="px-8 py-6 border-b border-gray-200">
                    <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                    <p className="mt-1 text-gray-500">Dashboard for Programs , screens , Links And more</p>
                </div>

                <div className="flex border-b border-gray-200 px-8 bg-gray-50 foucs:bg-blue-300 focus:outline-none">
                    <button
                        className={`tab-button flex-1 foucs:bg-blue-300 focus:outline-none py-4 text-center text-gray-600 transition-colors duration-200 hover:bg-gray-100 ${activeTab === 'program' ? 'active border-b-2 border-blue-500 font-semibold text-blue-500' : ''}`}
                        onClick={() => setActiveTab('program')}
                    >
                        Programm
                    </button>
                    <button
                        className={`tab-button flex-1 py-4 text-center text-gray-600 transition-colors duration-200 hover:bg-gray-100 ${activeTab === 'screen' ? 'active border-b-2 border-blue-500 font-semibold text-blue-500' : ''}`}
                        onClick={() => setActiveTab('screen')}
                    >
                        Screens
                    </button>
                    <button
                        className={`tab-button flex-1 py-4 text-center text-gray-600 transition-colors duration-200 hover:bg-gray-100 ${activeTab === 'links' ? 'active border-b-2 border-blue-500 font-semibold text-blue-500' : ''}`}
                        onClick={() => setActiveTab('links')}
                    >
                        Links
                    </button>
                    
                    <button
                        className={`tab-button flex-1 py-4 text-center text-gray-600 transition-colors duration-200 hover:bg-gray-100 ${activeTab === 'show-time' ? 'active border-b-2 border-blue-500 font-semibold text-blue-500' : ''}`}
                        onClick={() => setActiveTab('show-time')}
                    >
                        Show Time
                    </button>
                    
                    <button
                        className={`tab-button flex-1 py-4 text-center text-gray-600 transition-colors duration-200 hover:bg-gray-100 ${activeTab === 'media' ? 'active border-b-2 border-blue-500 font-semibold text-blue-500' : ''}`}
                        onClick={() => setActiveTab('media')}
                    >
                        Media
                    </button> 
                    <button
                        className={`tab-button flex-1 py-4 text-center text-gray-600 transition-colors duration-200 hover:bg-gray-100 ${activeTab === 'reports' ? 'active border-b-2 border-blue-500 font-semibold text-blue-500' : ''}`}
                        onClick={() => setActiveTab('reports')}
                    >
                        Reports
                    </button>
                </div>

                   <div className="p-8">
                  {renderContent()}
                     
                </div>
                   <div className='p-8'>
                        
                   </div>
            </div>
        </div>
    );
};

export default App;
