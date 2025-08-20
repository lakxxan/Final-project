import React from 'react'
import Logo from '../assets/logo.png'
import profile from '../assets/profile.png'

const Navbar3 = () => {
  return (
    <div className='w-full border-b-2 p-3 border-gray-200 flex bg-white'>
      <img src={Logo} alt="logo" className='w-14 h-8 ml-4 mt-2' />
      <div className="relative ml-auto mr-8 flex items-center">
        <button className='rounded-full'>
          <img src={profile} alt="profile" className="h-8 w-8 align-middle inline-block" />
        </button>
      </div>
    </div>
  )
}

export default Navbar3