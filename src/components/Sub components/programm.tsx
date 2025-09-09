import React, { useState } from 'react';

export default function Programm() {
  const [programName, setProgramName] = useState('');
  const [programDesc, setProgramDesc] = useState('');
  const [programType, setProgramType] = useState('');
  const [orientation, setOrientation] = useState('');
  const [linkUrl, setLinkUrl] = useState<string>("");

  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!programName) return alert('Please enter program name');
    if (!programDesc) return alert('Please enter program description');
    if (!programType) return alert('Please select program type');
    if (!orientation) return alert('Please select orientation');

    const payload = { programName, programDesc, programType, orientation };
    console.log('Submitting:', payload);


    setProgramName('');
    setProgramDesc('');
    setProgramType('');
    setOrientation('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow wforme2k">
      <h2 className="text-2xl font-semibold mb-6 text-gray-700">Add New Program</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-5">
          <label htmlFor="programName" className="block text-sm font-medium text-gray-700 mb-1">
            Program Name
          </label>
          <input
            id="programName"
            value={programName}
            onChange={(e) => setProgramName(e.target.value)}
            placeholder="Add Program Name here..."
            className="w-full p-2 rounded border border-gray-300 bg-white text-gray-700 shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div className="mb-5">
          <label htmlFor="programDesc" className="block text-sm font-medium text-gray-700 mb-1">
            Program Description
          </label>
          <input
            id="programDesc"
            value={programDesc}
            onChange={(e) => setProgramDesc(e.target.value)}
            placeholder="Add Program Description here..."
            className="w-full p-2 rounded border border-gray-300 bg-white text-gray-700 shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div className="mb-5">
          <label htmlFor="programType" className="block text-sm font-medium text-gray-700 mb-1">
            Program Type
          </label>
          <select
          required
            id="programType"
            value={programType}
            onChange={(e) => setProgramType(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 bg-white text-gray-700
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          >
            <option value="" disabled>Select Program Type</option>
            <option value="ads">Ads</option>
            <option value="news">News</option>
            <option value="link" >Link</option>
          </select>
        </div>
        {programType === 'link' && (
            
              <div className="mb-5">
          <label
            htmlFor="link-url"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Link URL
          </label>
          <input
            type="url"
            id="link-url"
            name="link-url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 bg-white text-gray-700 shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="https://example.com"
            required
          />
        </div>
            )}
        
        
        
        <div className="mb-5">
          <label htmlFor="orientation" className="block text-sm font-medium text-gray-700 mb-1">
            Resuliotion
          </label>
          <select
            id="orientation"
            value={orientation}
            onChange={(e) => setOrientation(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 bg-white text-gray-700
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          >
            <option value="" disabled>Select Resuliotion</option>
            <option value="vertical">1080</option>
            <option value="horizontal">2k</option>
            <option value="horizontal">4k</option>
          </select>
        </div>

      
        {/* Link URL */}
        

        {/* Submit */}
        <button
          type="submit"
          className="w-full mt-4 py-3 px-4 bg-green-600 text-gray rounded-xl hover:bg-green-700
                     focus:outline-none focus:ring-2 focus:ring-green-400 transition"
        >
          Submit
        </button>
      </form>
    </div>



  

       




  );
}
