import PopularCourses from '@/component/Home/PopularCourses'
import React from 'react'

const page = () => {
  return (
    <div className='pt-20'>
        <PopularCourses 
          title="All Courses" 
          subtitle="Stay informed and inspired with the latest news and articles from Edux. Our dedicated team of experts and industry leaders regularly curate insightful content."
          />
          
    </div>
  )
}

export default page