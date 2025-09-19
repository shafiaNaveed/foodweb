import React,{useState} from 'react';
import {categories, data} from '../data/data.js';

function Food() {
    const [foods, setFoods] = useState(data);
    // Filter Type burgers/pizza/etc
    const filterType = (category)=>{
        setFoods(
            data.filter((item)=>{
                return item.category === category;
            })
        );
    };
    // filter by price
    const filterPrice = (price) =>{
        setFoods(
            data.filter((item)=>{
                return item.price === price;
            })
        );
    };
  return (
    <div className='max-w-[1640px] m-auto px-4 py-12'>
        <h1 className='text-orange-600 font-bold text-4xl text-center'>Top Rated Menu Items</h1>
        {/* Filter Row */}
        <div className='flex flex-col lg:flex-row justify-between'>
            {/* Filter Type */}
            <div>
                <p className='font-bold text-gray-700'>Filter Type</p>
                <div className='flex justify-between flex-wrap'>
                    <button onClick={()=>setFoods(data)} className='border-2 rounded-xl border-orange-600 text-orange-600 hover:text-white hover:bg-orange-600 m-1 px-4 py-1'>All</button>
                    <button onClick={()=>filterType('burger')} className='border-2 rounded-xl border-orange-600 text-orange-600 hover:text-white hover:bg-orange-600 m-1 px-4 py-1'>Burgers</button>
                    <button onClick={()=>filterType('pizza')} className='border-2 rounded-xl border-orange-600 text-orange-600 hover:text-white hover:bg-orange-600 m-1 px-4 py-1'>Pizza</button>
                    <button onClick={()=>filterType('salads')} className='border-2 rounded-xl border-orange-600 text-orange-600 hover:text-white hover:bg-orange-600 m-1 px-4 py-1'>Salads</button>
                    <button onClick={()=>filterType('chicken')} className='border-2 rounded-xl border-orange-600 text-orange-600 hover:text-white hover:bg-orange-600 m-1 px-4'>Chicken</button>
                </div>
            </div>
            {/* Filter Price */}
            <div>
                <p className='font-bold text-gray-700'>Filter Price</p>
                <div className='flex justify-between mx-w-[390px] w-full'>
                    <button onClick={()=>filterPrice('$')} className='border-2 rounded-xl border-orange-600 text-orange-600 hover:text-white m-1 px-4 hover:bg-orange-600'>$</button>
                    <button onClick={()=>filterPrice('$$')} className='border-2 rounded-xl border-orange-600 text-orange-600 hover:text-white m-1 px-4 hover:bg-orange-600'>$$</button>
                    <button onClick={()=>filterPrice('$$$')} className='border-2 rounded-xl border-orange-600 text-orange-600 hover:text-white m-1 px-4 hover:bg-orange-600'>$$$</button>
                    <button onClick={()=>filterPrice('$$$')} className='border-2 rounded-xl border-orange-600 text-orange-600 hover:text-white m-1 px-4 hover:bg-orange-600'>$$$$</button>
                </div>
            </div>
        </div>
        {/* display images */}
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-6 pt-4'>
            {foods.map((item, index)=>(
                <div key={index} className='border shadow-lg rounded-lg hover:scale-105'>
                    <img src={item.image} alt={item.name} className='w-full h-[200px] object-cover rounded-t-lg' />
                    <div className='flex justify-between px-2 py-4'>
                        <p className='font-bold'>{item.name}</p>
                        <p className=''>
                            <span className='bg-orange-500 text-white p-1 rounded-full'>{item.price}</span>
                        </p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Food