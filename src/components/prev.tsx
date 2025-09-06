import { data } from './news.tsx';
export default function Prev(){
    return (
        <div>
          <h1 className="ml-80 mt-10 ">The data shaerd Now</h1>
          <hr className="w-full ml-45 mt-5 "/>
          
          <div className='grid grid-cols-4'>
          {data.map((item) => (<>
          <div className="screens bg-green w-70 h-100 rounded-2xl mt-5 ml-5 border "  key={item.id} >
            
              <div 
             
              className="bg-white overflow-hidden   "> 
              {item.img}
              </div>  
          </div>
                </>
                
                ))}
          
        </div>
        </div>
      )
}