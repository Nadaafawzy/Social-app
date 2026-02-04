import React from 'react'
import { Link } from 'react-router-dom'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 to-gray-100 px-4">
      <div className="text-center max-w-md">
        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="text-9xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-500 to-purple-600 mb-4">404</div>
          <div className="text-6xl mb-6">🔍</div>
        </div>

        {/* Message */}
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Page Not Found</h1>
        <p className="text-gray-600 text-lg mb-2">Sorry, the page you're looking for doesn't exist or has been removed.</p>
        <p className="text-gray-500 mb-8">Let's get you back on track!</p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/" 
            className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-full transition"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to Home
          </Link>
          <button className="text-blue-500 hover:text-blue-600 font-semibold px-6 py-3 border border-blue-500 rounded-full transition hover:bg-blue-50">
            Report Issue
          </button>
        </div>

        {/* Suggestions */}
        <div className="mt-12 pt-8 border-t border-gray-300">
          <p className="text-gray-600 text-sm mb-4">Quick Links:</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/" className="text-blue-500 hover:text-blue-600 text-sm font-medium">Home</Link>
            <span className="text-gray-400">•</span>
            <Link to="/profile" className="text-blue-500 hover:text-blue-600 text-sm font-medium">Profile</Link>
            <span className="text-gray-400">•</span>
            <a href="#" className="text-blue-500 hover:text-blue-600 text-sm font-medium">Help</a>
            <span className="text-gray-400">•</span>
            <a href="#" className="text-blue-500 hover:text-blue-600 text-sm font-medium">Contact</a>
          </div>
        </div>
      </div>
    </div>
  )
}
