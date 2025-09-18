import React, { useState } from 'react';

interface ProgramData {
  programName: string;
  programDesc: string;
  programType: string;
  orientation: string;
  linkUrl?: string;
}

export default function Programm() {
  const [programName, setProgramName] = useState('');
  const [programDesc, setProgramDesc] = useState('');
  const [programType, setProgramType] = useState('');
  const [orientation, setOrientation] = useState('');
  const [linkUrl, setLinkUrl] = useState('');

  async function PostData(program: ProgramData) {
    try {
      const res = await fetch("https://cms.go.iq/api/Programs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(program),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      console.log("Success:", data);
      alert("Program added successfully!");

    } catch (err: string | any) {
      console.error("Error:", err.message);
      alert("Error adding program");
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!programName || !programDesc || !programType || !orientation) {
      return alert("Please fill all required fields");
    }

    const payload: ProgramData = { programName, programDesc, programType, orientation };
    if (programType === 'link') payload.linkUrl = linkUrl;

    PostData(payload);

    // Reset form
    setProgramName('');
    setProgramDesc('');
    setProgramType('');
    setOrientation('');
    setLinkUrl('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-6 text-gray-700">Add New Program</h2>
      <form onSubmit={handleSubmit}>
        {/* Program Name */}
        <div className="mb-5">
          <label className="block mb-1 text-gray-700">Program Name</label>
          <input
            value={programName}
            onChange={(e) => setProgramName(e.target.value)}
            className="w-full p-2 border rounded"
            placeholder="Program Name"
          />
        </div>

        {/* Program Description */}
        <div className="mb-5">
          <label className="block mb-1 text-gray-700">Program Description</label>
          <input
            value={programDesc}
            onChange={(e) => setProgramDesc(e.target.value)}
            className="w-full p-2 border rounded"
            placeholder="Program Description"
          />
        </div>

        {/* Program Type */}
        <div className="mb-5">
          <label className="block mb-1 text-gray-700">Program Type</label>
          <select
            value={programType}
            onChange={(e) => setProgramType(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="" disabled>Select Program Type</option>
            <option value="ads">Ads</option>
            <option value="news">News</option>
            <option value="link">Link</option>
          </select>
        </div>

        {/* Link URL */}
        {programType === 'link' && (
          <div className="mb-5">
            <label className="block mb-1 text-gray-700">Link URL</label>
            <input
              type="url"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              className="w-full p-2 border rounded"
              placeholder="https://example.com"
            />
          </div>
        )}

        {/* Orientation */}
        <div className="mb-5">
          <label className="block mb-1 text-gray-700">Orientation</label>
          <select
            value={orientation}
            onChange={(e) => setOrientation(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="" disabled>Select Orientation</option>
            <option value="vertical">Vertical</option>
            <option value="horizontal">Horizontal</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full py-2 px-4 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
