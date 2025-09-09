import { useState } from "react";

export default function Links() {
  const [linkTitle, setLinkTitle] = useState<string>("");
  const [linkUrl, setLinkUrl] = useState<string>("");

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

    data.title = linkTitle;
    data.url = linkUrl;

    console.log(`Data ${formName} New:`, data);

    e.currentTarget.reset();
    setLinkTitle("");
    setLinkUrl("");
  };

  return (
    <div id="links-content" className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-6 text-gray-700">Add New Link</h2>

      <form onSubmit={(e) => handleFormSubmit(e, "link")}>
        {/* Link Title */}
        <div className="mb-5">
          <label
            htmlFor="link-title"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Link Title
          </label>
          <input
            type="text"
            id="link-title"
            name="link-title"
            value={linkTitle}
            onChange={(e) => setLinkTitle(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 bg-white text-gray-700 shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Add Title here"
            required
          />
        </div>

        {/* Link URL */}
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

        {/* Submit */}
        <button
          type="submit"
          className="w-full mt-4 py-3 px-4 bg-green-600 text-white rounded-xl font-semibold
                     hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
        >
          Add Link
        </button>
      </form>
    </div>
  );
}
