import { useState } from "react";

export default function Media() {
  const [screenDir, setScreenDir] = useState("");
  const [program, setProgram] = useState("");
  const [screenId, setScreenId] = useState("");

  const handleFormSubmit = (
    e: React.FormEvent<HTMLFormElement>,
    formName: string
  ) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: { [key: string]: string | File } = {};

    for (const [key, value] of formData.entries()) {
      data[key] = value;
    }

    data.screenId = screenId;
    data.screenDir = screenDir;
    data.program = program;

    console.log(`Data ${formName} New:`, data);

    e.currentTarget.reset();
    setScreenId("");
    setScreenDir("");
    setProgram("");
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-6 text-gray-700">Add New Media</h2>

      <form onSubmit={(e) => handleFormSubmit(e, "Ads")} className="space-y-6">
        {/* Screen Direction */}
        <div>
          <label
            htmlFor="screen-dir"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Screen Direction
          </label>
          <select
            id="screen-dir"
            value={screenDir}
            onChange={(e) => setScreenDir(e.target.value)}
            className="w-full p-2 rounded-lg border border-gray-300 bg-white text-gray-700 
                       shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 
                       focus:border-blue-500 transition"
            required
          >
            <option value="">Select</option>
            <option value="V">Vertical</option>
            <option value="H">Horizontal</option>
          </select>
        </div>

        {/* Program */}
        <div>
          <label
            htmlFor="program"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Program
          </label>
          <select
            id="program"
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            className="w-full p-2 rounded-lg border border-gray-300 bg-white text-gray-700 
                       shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 
                       focus:border-blue-500 transition"
            required
          >
            <option value="">Select</option>
            <option value="News">News</option>
            <option value="Ads">Ads</option>
          </select>
        </div>

        {/* Image Upload */}
        <div>
          <label
            htmlFor="ads-image"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Image
          </label>
          <input
            type="file"
            id="ads-image"
            name="ads-image"
            accept="image/*"
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 
                       file:px-4 file:rounded-lg file:border-0 file:text-sm 
                       file:font-semibold file:bg-blue-50 file:text-blue-700 
                       hover:file:bg-blue-100"
          />
        </div>

        {/* Video Upload */}
        <div>
          <label
            htmlFor="ads-video"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Video
          </label>
          <input
            type="file"
            id="ads-video"
            name="ads-video"
            accept="video/*"
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 
                       file:px-4 file:rounded-lg file:border-0 file:text-sm 
                       file:font-semibold file:bg-blue-50 file:text-blue-700 
                       hover:file:bg-blue-100"
          />
        </div>

        {/* Ads Text */}
        <div>
          <label
            htmlFor="ads-text"
            className="block text-sm font-medium text-gray-700"
          >
            Ads Text
          </label>
          <textarea
            id="ads-text"
            name="ads-text"
            rows={6}
            className="mt-1 block w-full rounded-lg border border-gray-300 shadow-sm 
                       focus:border-blue-500 focus:ring-blue-500"
          ></textarea>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3 px-6 bg-blue-600 text-white font-semibold 
                     rounded-xl hover:bg-blue-700 transition-colors duration-300 shadow-md"
        >
          Add Ads
        </button>
      </form>
    </div>
  );
}
