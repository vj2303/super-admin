import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import React from 'react'
import AuthSection from './AuthSection'

const page = () => {
  return (
    <div>
         <Navbar  />
         <AuthSection/>
         <Footer    />  
    </div>
  )
}

export default page
