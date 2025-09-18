import { useState } from 'react';
const data = [
  {
    id: 1,
    title: 'Breaking News: Global Markets React to New Policies',
    desc: 'An in-depth look at how recent government policies are impacting stock markets around the world.',
    img: 'https://placehold.co/600x400/CCCCCC/000000?text=News%20Image',
    screen: 'video',
  },
  {
    id: 2,
    title: 'Technology Trends: The Rise of Quantum Computing',
    desc: 'Exploring the potential of quantum computing and its implications for the future of technology and data security.',
    img: 'https://placehold.co/600x400/999999/FFFFFF?text=Tech',
    screen: 'video',
  },
  {
    id: 3,
    title: 'Culture & Arts: The Revival of Classical Music',
    desc: 'From concert halls to streaming platforms, classical music is finding a new audience and a modern voice.',
    img: 'https://placehold.co/600x400/E5E5E5/000000?text=Culture',
    screen: 'H',
  },
  {
    id: 4,
    title: 'Sports: A Historic Win for the National Team',
    desc: 'Analyzing the key moments and standout performances from last night\'s championship game.',
    img: 'https://placehold.co/600x400/666666/FFFFFF?text=Sports',
    screen: 'video',
  },
  {
    id: 5,
    title: 'Health & Science: Breakthrough in Cancer Research',
    desc: 'New study reveals promising results for a novel treatment, offering hope for millions.',
    img: 'https://placehold.co/600x400/333333/FFFFFF?text=Health',
    screen: 'video',
  },
];





export default function Ads() {
  const [adsData, setAdsData] = useState(data);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ title: '', desc: '' });
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleEdit = (id: number) => {
    const item = adsData.find(item => item.id === id);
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
    setAdsData(prevData => 
      prevData.map(item => 
        item.id === id 
          ? { ...item, title: editForm.title, desc: editForm.desc }
          : item
      )
    );
    setEditingId(null);
    setEditForm({ title: '', desc: '' });
    showToast('Advertisement updated successfully!', 'success');
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({ title: '', desc: '' });
    showToast('Edit cancelled', 'info');
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this advertisement?')) {
      setAdsData(prevData => prevData.filter(item => item.id !== id));
      showToast('Advertisement deleted successfully!', 'success');
    }
  };

  const handleInputChange = (field: 'title' | 'desc', value: string) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-gray-100 min-h-screen text-gray-900  relative">
      <header className="bg-white w-[80vw] shadow-md rounded-b-2xl p-0 m-0">
  <div
    className="w-full px-6 py-4 flex items-center justify-between rounded-b-xl focus-within:outline-0"
    style={{ backgroundColor: "#253a7d" }}
  >
    {/* User Info */}
    <div className="flex items-center gap-2 bg-white p-5 mr-3 rounded-lg w-[200px] h-[45px]">
      <img
        src="/assets/icons/user.svg"
        alt="user"
        className="rounded-full w-12 h-12 p-2"
      />
      <h3 className="font-semibold text-gray-800">Admin</h3>
    </div>

    {/* Dashboard Title */}
    <nav className="flex">
      <h1 className="text-white font-bold text-lg">Advertisement Dashboard</h1>
    </nav>
  </div>
</header>

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 ${
          toast.type === 'success' ? 'bg-green-500 text-gray-900' :
          toast.type === 'error' ? 'bg-red-500 text-gray-900' :
          'bg-blue-500 text-gray-900'
        }`}>
          <div className="flex items-center space-x-2">
            <span>{toast.message}</span>
            <button 
              onClick={() => setToast(null)}
              className="ml-2 text-gray-900 hover:text-black-500"
            >
              ×
            </button>
          </div>
        </div>
      )}
       
      {/* Cards Container */}

        <div className="container mx-auto p-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {adsData
          .map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform transform hover:scale-105">
              {/* News Image */}
              <div className="h-48 overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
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
                        placeholder="Advertisement Title"
                      />
                      <textarea
                        value={editForm.desc}
                        onChange={(e) => handleInputChange('desc', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                        placeholder="Advertisement Description"
                        rows={3}
                      />
                    </div>
                  ) : (
                    <>
                      <h2 className="text-xl font-bold mb-2 text-gray-800 line-clamp-2">{item.title}</h2>
                      <p className="text-gray-600 text-sm line-clamp-3">{item.desc}</p>
                    </>
                  )}
                </div>
                
                {/* Action Buttons */}
                <div className="mt-4 flex space-x-4">
                  {editingId === item.id ? (
                    <>
                      <button 
                        onClick={() => handleSave(item.id)}
                        className="flex-1 bg-green-500 text-black text-center py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                      >
                        Save
                      </button>
                      <button 
                        onClick={handleCancel}
                        className="flex-1 bg-gray-500 text-black text-center py-2 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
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
                        onClick={() => handleDelete(item.id)}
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
      </div>
      
      
     
    </div>
  );
}