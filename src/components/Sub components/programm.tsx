
import React, { useState } from 'react';






export default function Programm() {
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
        <div id="">
            <h2 className="text-2xl font-semibold mb-6 text-gray-700">Add New Program</h2>
            <form action="">
                <div className='mb-5 gap-4 bg-blue-200 p-[10px] rounded-xl'>
                    <label htmlFor="Add Programm" className='w-[100px] ml-1 block text-sm font-medium text-gray-700 '>Program Name</label>
                    <input 
                    type="text"
                    placeholder='Add Program Name here ..' 
                    
                    className="w-full p-2 ml-0 rounded-lg border border-gray-300 
                   bg-white text-gray-700 shadow-sm focus:outline-none 
                   focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" 
                     />
                </div>

                <div className=' mb-5 gap-4 bg-blue-200 p-[10px] rounded-xl'>
                    <label htmlFor="Add Programm" className='w-[100px] ml-1 block text-sm font-medium text-gray-700 '>Program Name</label>
                    <input 
                    type="text"
                    placeholder='Add Program Name here ..' 
                    
                    className="w-full p-2 ml-0 rounded-lg border border-gray-300 
                   bg-white text-gray-700 shadow-sm focus:outline-none 
                   focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" 
                     />
                </div>
                <button type='submit' className='w-full '>Submit</button>
                
            </form>
            
        </div>
                );
    
}