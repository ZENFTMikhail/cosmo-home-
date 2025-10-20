

import React from 'react';
import { Box } from 'lucide-react';
import star from "../../../public/icons/star.png"
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';




type CardProps = {
    id: string;
    name: string;
    description: string;
    type: string;
    cas: string;
    rating: string;
    price: number;
    backcolor: string;
    typeProduct: string;
    typeStruct: string;
    availability: boolean
}

const CardItem = ({  name, description, type, cas, rating, price , backcolor, typeProduct, typeStruct,availability}: CardProps) => {
    return ( 

        <div className="bg-white rounded-[14px] border grid gap-4 border-gray-200 hover:shadow-md w-[301px] transition-all duration-200">
            <div style={{ backgroundColor: backcolor }} className='flex justify-center h-[192px] rounded-t-xl items-center '>
                <Box color='gray' size={64}/>
            </div>

            <div className='p-4'>   
                <div className='grid gap-4'>
                    <div className='grid'>
                    <div className='flex justify-between items-start'>
                         <span className='text-black '>{name}</span>
                         <div className='flex items-center gap-2'> 
                         <Image src={star} alt="star" width={16} height={16} className='mb-1' />
                         <span className='text-black'>{rating}</span>
                    </div>
                 </div>

                 <span className='text-gray-500'>{type}</span>
                 <span className='text-gray-400'>CAS: {cas}</span>
                 </div>

                 <div className='flex flex-wrap gap-2'>
                    <div className='bg-gray-200 items-center px-2 justify-center text-center rounded-[8px]'>
                    <span className='text-black text-[13px] '>{typeProduct}</span>
                    </div>
                    <div className='border border-gray-300 px-2 rounded-[8px]'>
                        <span className='text-black text-[13px] '>{typeStruct}</span>
                    </div>
                    {availability && (
                        <div className='bg-green-100 px-2 rounded-[8px]'>
                        <span className='text-green-800 text-[13px]'>В наличии</span>
                    </div>
                    )}
                    
                 </div>
                 <div className='h-12'>
                    <span className='text-gray-400 text-wrap text-[14px]'>{description}</span>
                 </div>
                 <div className='border-b border-gray-300'>
                 </div>
                 <div className='flex justify-between'>
                    <span className='text-gray-400'>
                      <span className='text-black text-[20px] font-inter'> ₽ {price}</span> / кг
                    </span>
                    <button className='bg-black flex gap-2 items-center h-[32px] w-[111px] rounded-[8px] px-2 py-1'>
                        <ShoppingCart size={18} className='' />
                       <span className='text-[14px]'>В Корзину</span>
                    </button>
                 </div>
                </div>
            </div>
        </div>

    );
}

export default CardItem;