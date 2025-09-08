import {useState } from 'react'
export default function Media() {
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
        setScreenId('');     };
    return (
        <div id="ads-content">
            <h2 className="text-2xl font-semibold mb-6 text-gray-700">Add New Ads</h2>
            <form onSubmit={(e) => handleFormSubmit(e, 'News')} className="space-y-6">
                <div className='flex align-center justify-start gap-4 bg-blue-200 '>
                    <div className='flex align-center justify-start gap-4 bg-blue-200 p-[10px] rounded-xl'>
                    <label htmlFor="screen-dirct" className="block text-sm mt-0 bg-blue-200 p-[10px] rounded-l font-medium text-gray-700">Screen dirctly</label>
        
                   <select 
                   value={option} 
                   onChange = {handleChange} 
                   className="w-48 p-2  rounded-lg border border-gray-300 
                   bg-white text-gray-700 shadow-sm focus:outline-none 
                   focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" >
                      <option value="" className="text-gray-700 " disabled>Select</option>
                      <option value="V" className="text-gray-700">Vertical</option>
                      <option value="H" className="text-gray-700">Horizontal</option>
                    </select>
                </div>   
                
                
                <div className='flex align-center justify-start gap-4 bg-blue-200 p-[10px] rounded-xl'>
                    <label htmlFor="screen-dirct" className="block text-sm mt-0 bg-blue-200 p-[10px] rounded-l font-medium text-gray-700">program</label>
        
                   <select 
                   value={option} 
                   onChange = {handleChange} 
                   className="w-48 p-2  rounded-lg border border-gray-300 
                   bg-white text-gray-700 shadow-sm focus:outline-none 
                   focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" >
                      <option value="" className="text-gray-700 " disabled>Select</option>
                      <option value="V" className="text-gray-700">News</option>
                      <option value="H" className="text-gray-700">Ads</option>
                    </select>
                </div>
               </div> 
                <div className='bg-blue-200 p-5 rounded-xl '>
                    <label htmlFor="ads-image" className="block text-sm font-medium text-gray-700 px-[15px] mb-2 bg-gray-200 py-2 w-25 text-center rounded-t-lg">Image</label>
                    <input type="file" id="ads-image" name="ads-image" accept="image/*" className="mt-1 file:w-[100px] block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-b-lg file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100" />
                </div>
                 <div className='bg-blue-200 p-5 rounded-xl '>
                    <label htmlFor="ads-image" className="block text-sm font-medium text-gray-700 px-[15px] mb-2 bg-gray-200 py-2 w-25 text-center rounded-t-lg">Video</label>
                    <input type="file" id="ads-image" name="ads-image" accept="image/*" className="mt-1 file:w-[100px] block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-b-lg file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100" />
                </div>
                <div>
                    <label htmlFor="ads-text" className="block text-sm font-medium text-gray-700">Ads text</label>
                    <textarea id="ads-text" name="ads-text" rows={6} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"></textarea>
                </div>
                <button type="submit" className="w-full py-3 px-6 bg-blue-600 text-gray font-semibold rounded-xl hover:bg-blue-700 transition-colors duration-300 shadow-md">
                    Add Ads
                </button>
            </form>
        </div>
                );
    
}