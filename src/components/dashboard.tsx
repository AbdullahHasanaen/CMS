import React, { useState } from 'react';


type Tab = 'ads' | 'news' | 'links';

const App: React.FC = () => {

    const [activeTab, setActiveTab] = useState<Tab>('ads');
    const [screenId, setScreenId] = useState<string>('');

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

    // دالة لتبديل محتوى التبويبات
    const renderContent = () => {
        switch (activeTab) {
            case 'ads':
                return (
                    <div id="ads-content">
                        <h2 className="text-2xl font-semibold mb-6 text-gray-700">Add New Ads</h2>
                        <form onSubmit={(e) => handleFormSubmit(e, 'News')} className="space-y-6">
                            <div>
                                <label htmlFor="screen-id" className="block text-sm font-medium text-gray-700">screen ID (ID)</label>
                                <input 
                                    type="text" 
                                    id="screen-id" 
                                    name="screen-id" 
                                    value={screenId}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setScreenId(e.target.value)}
                                    className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" 
                                    placeholder="Add ID Screen here"  
                                    required 
                                />
                            </div>
                            <div>
                                <label htmlFor="ads-image" className="block text-sm font-medium text-gray-700">Ads Image</label>
                                <input type="file" id="ads-image" name="ads-image" accept="image/*" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100" />
                            </div>
                            <div>
                                <label htmlFor="ads-video" className="block text-sm font-medium text-gray-700">Ads Video</label>
                                <input type="file" id="ads-video" name="ads-video" accept="video/*" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100" />
                            </div>
                            <div>
                                <label htmlFor="ads-text" className="block text-sm font-medium text-gray-700">Ads text</label>
                                <textarea id="ads-text" name="ads-text" rows={6} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"></textarea>
                            </div>
                            <button type="submit" className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors duration-300 shadow-md">
                                Add Ads
                            </button>
                        </form>
                    </div>
                );
            case 'news':
                return (
                    <div id="news-content">
                        <h2 className="text-2xl font-semibold mb-6 text-gray-700">Add new News</h2>
                        <form onSubmit={(e) => handleFormSubmit(e, 'news')} className="space-y-6">
                            <div>
                                <label htmlFor="screen-id" className="block text-sm font-medium text-gray-700" >Screen (ID)</label>
                                <input 
                                    type="text" 
                                    id="screen-id" 
                                    name="screen-id" 
                                    value={screenId}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setScreenId(e.target.value)}
                                    className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" 
                                    placeholder="Add ID Screen here" 
                                    required 
                                />
                            </div>
                            <div>
                                <label htmlFor="news-image" className="block text-sm font-medium text-gray-700">News Image</label>
                                <input type="file" id="news-image" name="news-image" accept="image/*" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100" />
                            </div>
                            <div>
                                <label htmlFor="news-video" className="block text-sm font-medium text-gray-700">News Video</label>
                                <input type="file" id="news-video" name="news-video" accept="video/*" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100" />
                            </div>
                            <div>
                                <label htmlFor="news-text" className="block text-sm font-medium text-gray-700">News Content</label>
                                <textarea id="news-text" name="news-text" rows={6} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"></textarea>
                            </div>
                            <button type="submit" className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors duration-300 shadow-md">
                                Add News
                            </button>
                        </form>
                    </div>
                );
            case 'links':
                return (
                    <div id="links-content">
                        <h2 className="text-2xl font-semibold mb-6 text-gray-700">Add new Link</h2>
                        <form onSubmit={(e) => handleFormSubmit(e, 'link')} className="space-y-6">
                            <div>
                                <label htmlFor="screen-id" className="block text-sm font-medium text-gray-700">Screen ID(ID)</label>
                                <input 
                                    type="text" 
                                    id="screen-id" 
                                    name="screen-id" 
                                    value={screenId}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setScreenId(e.target.value)}
                                    className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" 
                                    placeholder="Add ID Screen here" 
                                    required 
                                />
                            </div>
                            <div>
                                <label htmlFor="link-url" className="block text-sm font-medium text-gray-700">Link Url(URL)</label>
                                <input type="url" id="link-url" name="link-url" className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" placeholder="https://example.com" required />
                            </div>
                            <button type="submit" className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors duration-300 shadow-md">
                                Add Link
                            </button>
                        </form>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="bg-gray-100 p-8 flex items-center justify-center min-h-screen w-[325%]">
          
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl overflow-hidden">
                <div className="px-8 py-6 border-b border-gray-200">
                    <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                    <p className="mt-1 text-gray-500">Dashboard for ads, news and voices</p>
                </div>

                <div className="flex border-b border-gray-200 px-8 bg-gray-50">
                    <button
                        className={`tab-button flex-1 py-4 text-center text-gray-600 transition-colors duration-200 hover:bg-gray-100 ${activeTab === 'ads' ? 'active border-b-2 border-blue-500 font-semibold text-blue-500' : ''}`}
                        onClick={() => setActiveTab('ads')}
                    >
                        Ads
                    </button>
                    <button
                        className={`tab-button flex-1 py-4 text-center text-gray-600 transition-colors duration-200 hover:bg-gray-100 ${activeTab === 'news' ? 'active border-b-2 border-blue-500 font-semibold text-blue-500' : ''}`}
                        onClick={() => setActiveTab('news')}
                    >
                        News
                    </button>
                    <button
                        className={`tab-button flex-1 py-4 text-center text-gray-600 transition-colors duration-200 hover:bg-gray-100 ${activeTab === 'links' ? 'active border-b-2 border-blue-500 font-semibold text-blue-500' : ''}`}
                        onClick={() => setActiveTab('links')}
                    >
                        Links
                    </button>
                </div>

                <div className="p-8">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default App;
