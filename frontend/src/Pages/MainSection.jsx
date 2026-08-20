import products from '../data/data'
import Card from './Card';
const MainSection=()=>{
    return (
        <>
        <div className=" min-h-screen flex bg-[#555961] mt-6">
            <div className="w-[37%] ">
                <div className="w-full h-[33.33%] flex flex-col items-center justify-center text-center px-4 ">
                <h3 className="text-2xl font-semibold text-white">AB Brand and Dressing</h3>
                <p className="mt-2 text-white">A place of trust where you can buy your favourites</p>
                </div>
                <div className='w-full h-[33.33%]'>
                    second
                </div>
                <div className='w-full h-[33.33%]'>
                    three
                </div>
            </div>
            <div className="  w-[63%] grid gird-cols-1 sm:grid-cols-2 md:grid cols-2 lg:grid-cols gap-2 my-5 ">
                
                {products.map((item)=>(
                    <Card
                    key={item.id}
                    product={item}
                     />
                ))}
                
            </div>
        </div>
        </>
    )
}
export default MainSection;