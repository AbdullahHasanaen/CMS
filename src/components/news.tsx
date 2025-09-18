import { useState } from 'react';

// Sample data for news articles
export const data = [
  {
    id: 1,
    title: 'Breaking News: Global Markets React to New Policies',
    desc: 'An in-depth look at how recent government policies are impacting stock markets around the world.',
    img: 'https://placehold.co/600x400/CCCCCC/000000?text=News%20Image',
    screen : 'v'
  },
  {
    id: 2,
    title: 'Technology Trends: The Rise of Quantum Computing',
    desc: 'Exploring the potential of quantum computing and its implications for the future of technology and data security.',
    img: 'https://placehold.co/600x400/999999/FFFFFF?text=Tech',
    screen : 'v'
  },
  {
    id: 3,
    title: 'Culture & Arts: The Revival of Classical Music',
    desc: 'From concert halls to streaming platforms, classical music is finding a new audience and a modern voice.',
    img: 'https://placehold.co/600x400/E5E5E5/000000?text=Culture',
    screen : 'h'
  },
  {
    id: 4,
    title: 'Sports: A Historic Win for the National Team',
    desc: 'Analyzing the key moments and standout performances from last night\'s championship game.',
    img: 'https://placehold.co/600x400/666666/FFFFFF?text=Sports',
    screen : 'h'
  },
  {
    id: 5,
    title: 'Health & Science: Breakthrough in Cancer Research',
    desc: 'New study reveals promising results for a novel treatment, offering hope for millions.',
    img: 'https://placehold.co/600x400/333333/FFFFFF?text=Health',
    screen : 'h'
  },
];





export default function News() {
  const [newsData, setNewsData] = useState(data);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ title: '', desc: '' });
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleEdit = (id: number) => {
    const item = newsData.find(item => item.id === id);
    if (item) {
      setEditingId(id);
      setEditForm({ title: item.title, desc: item.desc });
      showToast('Edit mode activated', 'info');
    }
  };

  const handleSave = (id: number) => {
    if (!editForm.title.trim() || !editForm.desc.trim()) {
      showToast('Please fill in both title and description', 'error');
      return;
    }
    setNewsData(prevData => 
      prevData.map(item => 
        item.id === id 
          ? { ...item, title: editForm.title, desc: editForm.desc }
          : item
      )
    );
    setEditingId(null);
    setEditForm({ title: '', desc: '' });
    showToast('News item updated successfully!', 'success');
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({ title: '', desc: '' });
    showToast('Edit cancelled', 'info');
  };

  const handleDelete = (id: number) => {
    console.log('Delete button clicked for item:', id);
    if (window.confirm('Are you sure you want to delete this news item?')) {
      console.log('User confirmed deletion');
      setNewsData(prevData => {
        const newData = prevData.filter(item => item.id !== id);
        console.log('New data after deletion:', newData);
        return newData;
      });
      showToast('News item deleted successfully!', 'success');
    } else {
      console.log('User cancelled deletion');
    }
  };

  const handleInputChange = (field: 'title' | 'desc', value: string) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-gray-100 min-h-screen text-gray-900  relative">
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 ${
          toast.type === 'success' ? 'bg-green-500 text-white' :
          toast.type === 'error' ? 'bg-red-500 text-white' :
          'bg-blue-500 text-white'
        }`}>
          <div className="flex items-center space-x-2">
            <span>{toast.message}</span>
            <button 
              onClick={() => setToast(null)}
              className="ml-2 text-white hover:text-gray-200"
            >
              ×
            </button>
          </div>
        </div>
      )}
    <header className="bg-white w-[80vw] shadow-md rounded-b-2xl p-0 m-0">
  <div
    className="w-full px-6 py-4 flex items-center justify-between rounded-b-xl focus-within:outline-0"
    style={{ backgroundColor: "#253a7d" }}
  >
    {/* User Box */}
    <div className="flex items-center gap-2 bg-white p-5 mr-3 rounded-lg w-[200px] h-[45px]">
      <img
        src="./assets/icons/user.svg"
        alt="user"
        className="rounded-full w-12 h-12 p-2"
      />
      <h3 className="text-gray-800 font-semibold">Admin</h3>
    </div>

    {/* Nav Section */}
    <nav className="flex items-center">
      <h1 className="text-white font-bold text-lg">News Dashboard</h1>
    </nav>
  </div>
</header>
      {/* Cards Container */}
      <div className="container mx-auto p-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Vertical cards container */}
          <div className="contents">
            {newsData.filter(item => item.screen === 'v').map((item) => (
              <div 
                key={item.id} 
                className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform transform hover:scale-105 flex flex-col h-auto"
              >
                {/* News Image */}
                <div className="h-48 w-full overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                
                <div className="p-6">
                  {/* News Date */}
                  <div className="text-sm text-gray-500 mb-2">
                    <span>{new Date().toLocaleDateString()}</span>
                  </div>
                  
                  {/* Title and Description */}
                  <div className="flex flex-col">
                    {editingId === item.id ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={editForm.title}
                          onChange={(e) => handleInputChange('title', e.target.value)}
                          className="w-full p-2 border border-gray-300 rounded-lg text-lg font-bold"
                          placeholder="News Title"
                        />
                        <textarea
                          value={editForm.desc}
                          onChange={(e) => handleInputChange('desc', e.target.value)}
                          className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                          placeholder="News Description"
                          rows={3}
                        />
                      </div>
                    ) : (
                      <>
                        <h2 className="text-xl font-bold mb-2 text-gray-800 line-clamp-2">
                          {item.title}
                        </h2>
                        <p className="text-gray-600 text-sm line-clamp-3">
                          {item.desc}
                        </p>
                      </>
                    )}
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="mt-4 flex space-x-4">
                    {editingId === item.id ? (
                      <>
                        <button 
                          onClick={() => handleSave(item.id)}
                          className="flex-1 bg-green-500 text-gray text-center py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                        >
                          Save
                        </button>
                        <button 
                          onClick={handleCancel}
                          className="flex-1 bg-gray-500 text-gray text-center py-2 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          onClick={() => handleEdit(item.id)}
                          className="flex-1 bg-blue-500 text-gray text-center py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            console.log('Delete button clicked, item ID:', item.id);
                            handleDelete(item.id);
                          }}
                          className="flex-1 bg-red-500 text-gray text-center py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Horizontal cards container - wider layout */}
          <div className="contents">
            {newsData.filter(item => item.screen === 'h').map((item) => (
              <div 
                key={item.id} 
                className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform transform hover:scale-105 flex flex-row h-64 col-span-1 lg:col-span-2 xl:col-span-3"
              >
                {/* News Image */}
                <div className="w-1/3 h-full overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                
                <div className="w-2/3 p-4 flex flex-col justify-between">
                  {/* News Date */}
                  <div className="text-sm text-gray-500 mb-2">
                    <span>{new Date().toLocaleDateString()}</span>
                  </div>
                  
                  {/* Title and Description */}
                  <div className="flex flex-col">
                    {editingId === item.id ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editForm.title}
                          onChange={(e) => handleInputChange('title', e.target.value)}
                          className="w-full p-2 border border-gray-300 rounded-lg text-sm font-bold"
                          placeholder="News Title"
                        />
                        <textarea
                          value={editForm.desc}
                          onChange={(e) => handleInputChange('desc', e.target.value)}
                          className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                          placeholder="News Description"
                          rows={2}
                        />
                      </div>
                    ) : (
                      <>
                        <h2 className="text-lg font-bold mb-2 text-gray-800 line-clamp-2">
                          {item.title}
                        </h2>
                        <p className="text-gray-600 text-xs line-clamp-3">
                          {item.desc}
                        </p>
                      </>
                    )}
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="mt-2 flex space-x-4">
                    {editingId === item.id ? (
                      <>
                        <button 
                          onClick={() => handleSave(item.id)}
                          className="bg-green-500 text-gray text-center py-2 px-3 rounded-lg font-semibold hover:bg-green-600 transition-colors text-sm"
                        >
                          Save
                        </button>
                        <button 
                          onClick={handleCancel}
                          className="bg-gray-500 text-gray text-center py-2 px-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors text-sm"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          onClick={() => handleEdit(item.id)}
                          className="bg-blue-500 text-gray text-center py-2 px-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors text-sm"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            console.log('Delete button clicked (horizontal), item ID:', item.id);
                            handleDelete(item.id);
                          }}
                          className="bg-red-500 text-gray text-center py-2 px-3 rounded-lg font-semibold hover:bg-red-600 transition-colors text-sm"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}