import React from 'react'
import Hero from './Hero'
import Feature from './Feature'
import HomeAbout from './Home-About'
import PopularCourses from './PopularCourses'
import WorkingSection from './WorkingSection'
import Testimonials from './Testimonials'

const Home = () => {
  return (
    <div className=''>
        <Hero/>
        <Feature/>
        <HomeAbout/>
        <PopularCourses/>
        <WorkingSection/>
        <Testimonials/>
    </div>
  )
}

export default Home