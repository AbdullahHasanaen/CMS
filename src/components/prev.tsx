import React from 'react';

// بيانات وهمية لمقالات الأخبار
const data = [
  {
    id: 1,
    title: "اكتشاف جديد في الفضاء",
    description: "اكتشف العلماء كوكبًا جديدًا خارج المجموعة الشمسية قد يكون صالحًا للحياة.",
    img: "https://images.unsplash.com/photo-1635816999238-5182894df331?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 2,
    title: "نمو اقتصادي قياسي",
    description: "تشير التقارير إلى نمو اقتصادي غير مسبوق في الربع الأخير من العام.",
    img: "https://images.unsplash.com/photo-1629169641777-a85967073b64?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 3,
    title: "تطورات في عالم التكنولوجيا",
    description: "شركة رائدة في مجال التكنولوجيا تكشف عن هاتف ذكي جديد بتقنيات ثورية.",
    img: "https://images.unsplash.com/photo-1629904853893-c2c6d48bc309?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 4,
    title: "إطلاق قمر صناعي جديد",
    description: "نجاح إطلاق قمر صناعي جديد يهدف لتحسين خدمات الإنترنت في المناطق النائية.",
    img: "https://images.unsplash.com/photo-1543722530-d2c3202166d4?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 5,
    title: "مؤتمر المناخ العالمي",
    description: "قادة العالم يتعهدون بزيادة الجهود لمكافحة تغير المناخ.",
    img: "https://images.unsplash.com/photo-1517457210967-0c7f1a3a6b28?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 6,
    title: "افتتاح متحف فني جديد",
    description: "افتتاح متحف فني يضم مجموعة فريدة من الأعمال الفنية الحديثة.",
    img: "https://images.unsplash.com/photo-1587593810166-78603ad691f1?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
];

const App = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-12 font-sans">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl sm:text-5xl font-bold text-center text-gray-800 mb-6">
          أحدث الأخبار
        </h1>
        <p className="text-center text-lg text-gray-600 mb-12">
          إليك مجموعة من المقالات الإخبارية في شبكة عرض متجاوبة.
        </p>
        <hr className="w-full border-t-2 border-gray-300 my-8" />
        
        {/* حاوية الشبكة المتجاوبة */}
        <div className='grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5'>
          {data.map((item) => (
            <div 
              key={item.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden"
            >
              {/* حاوية الصورة */}
              <div 
                className="w-full h-56 bg-cover bg-center"
                style={{ backgroundImage: `url(${item.img})` }} 
              >
              </div>
              
              {/* محتوى البطاقة */}
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-gray-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
