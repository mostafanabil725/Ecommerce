'use client'
import React from 'react'
import img1 from "../../../images/slider-image-1.jpeg"
import img2 from "../../../images/slider-image-2.jpeg"
import img3 from "../../../images/slider-image-3.jpeg"
import img5 from "../../../images/grocery-banner-2.jpeg"
import Image from 'next/image'
import 'swiper/css/bundle';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules'


export default function MainSlider() {
  return (
    <div className='container w-[80%] mx-auto flex mt-8'>
        <div className="w-3/4">
  <Swiper 
      slidesPerView={1}
      modules={[Autoplay]}
      autoplay ={{delay : 2000}}

    >
      <SwiperSlide>
        <Image alt='test' width={1000} height={1000} src={img1} className='w-full h-[400px] object-cover' />
      </SwiperSlide>
      <SwiperSlide>
        <Image alt='test' width={1000} height={1000} src={img5} className='w-full h-[400px] object-cover' />
      </SwiperSlide>
      <SwiperSlide>
        <Image alt='test' width={1000} height={1000} src={img3} className='w-full h-[400px] object-cover' />
      </SwiperSlide>
  
    </Swiper>
        {/* <Image alt='test' src={img1} className='w-full h-[400px] object-cover' /> */}
        </div>
        <div className="w-1/4">
        <Image alt='test' width={100} height={100} src={img2} className='w-full h-[200px] object-cover' />
        <Image alt='test' width={100} height={100} src={img3} className='w-full h-[200px] object-cover' />
        </div>
      
    </div>
  )
}
