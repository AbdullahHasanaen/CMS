import React from 'react';

// بيانات وهمية لمقالات الأخبار
const data = [
  {
    id: 1,
    title: "Test",
    img: "https://images.unsplash.com/photo-1635816999238-5182894df331?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },

    {
    id: 2,
    title: "Test",
    img: "https://images.unsplash.com/photo-1635816999238-5182894df331?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },

    {
    id: 3,
    title: "Test",
    img: "https://images.unsplash.com/photo-1635816999238-5182894df331?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },

    {
    id: 4,
    title: "Test",
    img: "https://images.unsplash.com/photo-1635816999238-5182894df331?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },

    {
    id: 5,
    title: "اكتشاف جديد في الفضاء",
    img: "https://images.unsplash.com/photo-1635816999238-5182894df331?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },

    {
    id: 6,
    title: "اكتشاف جديد في الفضاء",
    img: "https://images.unsplash.com/photo-1635816999238-5182894df331?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
];

const App = () => {
  return (
    <div className="bg-white min-h-screen font-sans">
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
      <h1 className="text-white font-bold text-lg">Links Dashboard</h1>
    </nav>
  </div>
</header>

      <div className="container mx-auto p-10"> 
        <div className='grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5'>
          {data.map((item) => (
            <div 
              key={item.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden"
            >
         
              <div 
                className="w-full h-56 bg-cover bg-center"
                style={{ backgroundImage: `url(${item.img})` }} 
              >
              </div>
              
        
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h2>
      
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
