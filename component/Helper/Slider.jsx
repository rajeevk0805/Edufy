"use client"
import React from 'react'
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import SliderCard from '../Home/SliderCard';
import { testimonialsData } from '../../data/data.js';

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1324 },
    items: 1
  },
  tablet: {
    breakpoint: { max: 1324, min: 764 },
    items: 1
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1
  }
};

const Slider = () => {
  return (
    <Carousel responsive={responsive}
    additionalTransfrom={0}
    arrows={true}
    autoPlay={true}
    autoPlaySpeed={3000}
    centerMode={false}
    infinite={true}
    itemClass='item'
    slidesToSlide={1}
    >
      {testimonialsData.map((testimonial, index) => (
        <SliderCard key={index} testimonial={testimonial} />
      ))}
    </Carousel>
  )
}

export default Slider