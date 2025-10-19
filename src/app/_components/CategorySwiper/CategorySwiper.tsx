"use client"
import React from 'react'
import 'swiper/css/bundle';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules'
import Image from 'next/image';


import { CategoryType } from './../../../Types/Category.type';

export default function CategorySwiper({ data } : {data: CategoryType[]} ) {
    console.log(data);
  return (
    <Swiper className='mt-10'
      slidesPerView={4}
      modules={[Autoplay]}
      autoplay ={{delay : 2000}}

    >
 {data.map((category :CategoryType) => <SwiperSlide className='w-1/4 ' key={category._id}>
  <Image className='w-full h-[250px] object-cover' width={1000} height={1000} src={category.image} alt='categoryImg' />
  <h2 className='line-clamp-1 text-3xl font-semibold text-center bg-[#F8F9FA] mx-2'>{category.name}</h2>
  </SwiperSlide>)}
      
  
  
    </Swiper>
  )
}
