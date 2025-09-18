import React, { useState } from 'react';

const Screen: React.FC = () => {
  const [screenName, setScreenName] = useState('');
  const [resolution, setResolution] = useState('');
  const [floor, setFloor] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!screenName) { alert('Please enter screen name'); return; }
    if (!resolution) { alert('Please select resolution'); return; }
    if (!floor) { alert('Please select floor'); return; }

    const payload = { screenName, resolution, floor };
    console.log('Submitting:', payload);

    // reset
    setScreenName('');
    setResolution('');
    setFloor('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-6 text-gray-700">Add New Screen</h2>

      <form onSubmit={handleSubmit}>
        {/* Screen Name */}
        <div className="mb-5">
          <label htmlFor="screenName" className="block text-sm font-medium text-gray-700 mb-1">
            Screen Name
          </label>
          <input
            id="screenName"
            value={screenName}
            onChange={(e) => setScreenName(e.target.value)}
            placeholder="Add screen name here..."
            className="w-full p-2 rounded border border-gray-300 bg-white text-gray-700 shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        {/* Resolution + Floor */}
        <div className="flex gap-4 mb-5">
          <div className="flex-1">
            <label htmlFor="resolution" className="block text-sm font-medium text-gray-700 mb-1">
              Screen Resolution
            </label>
            <select
              id="resolution"
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              className="w-full p-2 rounded border border-gray-300 bg-white"
            >
              <option value="" disabled>Select resolution</option>
              <option value="1080">1080p</option>
              <option value="2K">2K</option>
              <option value="4K">4K</option>
            </select>
          </div>

          <div className="w-40">
            <label htmlFor="floor" className="block text-sm font-medium text-gray-700 mb-1">
              Floor
            </label>
            <select
              id="floor"
              value={floor}
              onChange={(e) => setFloor(e.target.value)}
              className="w-full p-2 rounded border border-gray-300 bg-white"
            >
              <option value="">Select floor</option>
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <option key={n} value={String(n)}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          
        </div>
        <div>
           <label htmlFor="resolution" className="block text-sm font-medium text-gray-700 mb-1">
              Screen Orientation
            </label>
            <select
              id="resolution"
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              className="w-full p-2 rounded border border-gray-300 bg-white"
            >
              <option value="" disabled>Select resolution</option>
              <option value="v">vertical</option>
              <option value="h">Horezintal</option>
            </select>
          </div> 
          
          <div>
           <label htmlFor="resolution" className="block text-sm font-medium text-gray-700 mb-1 pt-5">
              Admin Access
            </label>
            <select
              id="resolution"
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              className="w-full p-2 rounded border border-gray-300 bg-white"
            >
              <option value="" disabled>Select Access</option>
              <option value="v">a</option>
              <option value="h">b</option>
            </select>
          </div>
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
};

export default Screen;
