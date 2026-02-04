import { faFacebookF, faGoogle } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function SocialButtons() {
  return (
    <div className="social-btns flex justify-center gap-3 *:grow">
      <button type="button" className='cursor-pointer px-4 py-2 rounded-xl border border-gray-400/30 space-x-1 hover:scale-105 transition-transform duration-200 flex items-center justify-center'>
        <FontAwesomeIcon icon={faGoogle} className='text-red-500' />
        <span>Google</span>
      </button>
      <button type="button" className='cursor-pointer px-4 py-2 rounded-xl border border-gray-400/30 bg-blue-500 text-white space-x-1 hover:scale-105 transition-transform duration-200 flex items-center justify-center'>
        <FontAwesomeIcon icon={faFacebookF} />
        <span>Facebook</span>
      </button>
    </div>
  )
}
