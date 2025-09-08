import { useState } from "react";

export default function Links() {


    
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



    return(
       <div id="links-content w-[2800%]">
           <h2 className="text-2xl font-semibold mb-6 text-gray-700">Add new Link</h2>
           <form onSubmit={(e) => handleFormSubmit(e, 'link')} className="space-y-6">
               <div className='flex align-center justify-start gap-4 bg-blue-200 p-[10px] rounded-xl '>
                   <label htmlFor="Link-title" className="w-[80px] mt-1 block text-sm font-medium text-gray-700 " >Link Title </label>
                   <input 
                       type="text"
                       id="Link-title" 
                       name="Link-title"
                       value={screenId}
                       onChange={(e: React.ChangeEvent<HTMLInputElement>) => setScreenId(e.target.value)}
                       className=" ml-4 bg-white shadow-md mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" 
                       placeholder="  Add Title here" 
                       required 
                   />
               </div>
               <div className="flex align-center justify-start gap-4 bg-blue-200 p-[10px] rounded-xl ">
                   <label htmlFor="link-url" className="w-[100px]  mt-1 block text-sm font-medium text-gray-700">Link Url(URL)</label>
                   <input type="url" id="link-url" name="link-url" className="bg-white shadow-md mt-1 block w-full px-2 rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" placeholder="https://example.com" required />
               </div>
               <button type="submit" className="w-full  py-3 px-6 bg-blue-600 text-gray font-semibold rounded-xl hover:bg-blue-700 transition-colors duration-300 shadow-md">
                   Add Link
               </button>
           </form>
        </div>
    )

}