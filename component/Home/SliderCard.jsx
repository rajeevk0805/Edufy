import Image from 'next/image'
import React from 'react'
import Link from 'next/link'

const SliderCard = ({ testimonial }) => {
  return (
    <Link href="/testimonials" className="slider-card w-full px-8 flex items-center cursor-pointer">
      <div className="testimonial-card w-full h-full flex gap-8 justify ">
        <Image src={testimonial.image} alt={testimonial.name} height={200} width={200} className="rounded-lg object-cover" />
        <div className="text-left flex flex-col gap-2 w-full">
          <p className=" font-normal">{testimonial.review}</p>
          <h2 className="text-lg font-bold">{testimonial.name}</h2>
          <p className="text-md font-semibold">{testimonial.designation}</p>
        </div>
      </div>
    </Link>
  )
}

export default SliderCard