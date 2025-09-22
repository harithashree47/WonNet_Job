import React from 'react'
import Navbar from './Navbar'
import JobList from './JobList'
import Footer from './Footer'

const Jobs = () => {
  return (
    <div>
        <div>
            <Navbar/>
        </div>
        <div>
        <JobList/>
        </div>
        <div>
            <Footer/>
        </div>
        
    </div>
  )
}

export default Jobs
