import { faEnvelope, faBell } from '@fortawesome/free-regular-svg-icons'
import {faHouse ,faCompass, faShareNodes, faUsers, faMagnifyingGlass, faPlus, faBars } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link, NavLink } from 'react-router'

export default function Navbar() {
  return<>
  <nav className='px-3 py-4 bg-white shadow text-lg'>
    <div className="container mx-auto  max-w-6xl flex justify-between items-center">
      <div className="left-side flex gap-4 items-center">
        <h1 className='text-2xl'><Link to={`/`} className='space-x-2'><FontAwesomeIcon icon={faShareNodes} className='text-blue-500' /><span className='font-bold text-black'>Social Hub</span></Link></h1>
        <ul className='hidden md:flex gap-5 items-center'>
          <li>
            <NavLink to={`/`} className={({ isActive }) => `${isActive ? 'text-blue-500' : 'text-gray-700'} space-x-2 hover:text-blue-500 transition-colors duration-300 ` }><FontAwesomeIcon icon={faHouse} /><span>Home</span></NavLink>
          </li>

          <li>
            <NavLink to={`/explore`} className={`space-x-2 hover:text-blue-500 transition-colors duration-300`}><FontAwesomeIcon icon={faCompass} /><span>Explore</span></NavLink>
          </li>

          <li>
            <NavLink to={`/communities`} className={`space-x-2 hover:text-blue-500 transition-colors duration-300`}><FontAwesomeIcon icon={faUsers} /><span>Communities</span></NavLink>
          </li>
        </ul>
      </div>

      <div className="right-side hidden md:flex gap-5 items-center">
      <div className="search-input relative hidden lg:block">
        <FontAwesomeIcon icon={faMagnifyingGlass} className='absolute top-1/2 left-4 -translate-y-1/2 text-gray-400' />
        <input type="search" placeholder='Search posts, people, topics...' className=' border border-transparent focus:outline-none focus:border focus:border-blue-500 bg-gray-100 py-1 px-4 rounded-full pl-11 min-w-72 transition-colors duration-200' />
      </div>

<div className="icons space-x-2 text-xl">
  <button className=' relative notification-btn cursor-pointer before:w-2 before:h-2 before:bg-red-500 before:rounded-full before:absolute before:top-0 before:right-0 before:translate-x-1/4 before:-translate-y-1/4'>
<FontAwesomeIcon icon={faBell} />
  </button>

  <button className=' relative Message-btn cursor-pointer before:w-2 before:h-2 before:bg-red-500 before:rounded-full before:absolute before:top-0 before:right-0 before:translate-x-1/4 before:-translate-y-1/4'>
<FontAwesomeIcon icon={faEnvelope} />
  </button>
</div>
  <button className='px-4 py-1.5 bg-blue-500 rounded-full cursor-pointer space-x-1 text-white hover:bg-blue-600'>
    <FontAwesomeIcon icon={faPlus} />
    <span>Create Post</span>
  </button>
    </div>

    <button className='block text-2xl cursor-pointer md:hidden'>
  <FontAwesomeIcon icon={faBars} />
</button>
    </div>
  </nav>
  </> 
  
}
