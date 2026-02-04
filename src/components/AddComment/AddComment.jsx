import { useContext, useState } from 'react'
import { AuthContext } from '../../context/Auth.context'
import axios from 'axios'
import { toast } from 'react-toastify'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPaperPlane, faSpinner } from '@fortawesome/free-solid-svg-icons'

export default function AddComment({ postId, onCommentAdded }) {
  const [token] = useContext(AuthContext)
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!content.trim()) return
    
    // Don't allow commenting on temporary posts that haven't been saved to server yet
    if (postId && postId.startsWith('temp-')) {
      toast.info('Please wait for the post to finish uploading before commenting.')
      return
    }

    setIsSubmitting(true)
    try {
      const options = {
        method: 'POST',
        url: 'https://linked-posts.routemisr.com/comments',
        headers: {
          token
        },
        data: {
          content: content,
          post: postId
        }
      }

      const { data } = await axios.request(options)
      
      if (data.message === 'success') {
        toast.success('Comment added!')
        setContent('')
        if (onCommentAdded) {
          // Some APIs return 'comment' and some might return 'comments' array
          const newComment = data.comment || (data.comments && data.comments[0]);
          if (newComment) {
            onCommentAdded(newComment)
          } else {
            // If data is unexpected but success, we might need to refresh
            onCommentAdded(null)
          }
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add comment')
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100 focus-within:border-blue-300 transition-colors">
      <img src="src/assets/imgs/testimonial-2.jpg" alt="your-avatar" className="w-8 h-8 rounded-full border border-white shadow-sm" />
      <input 
        type="text" 
        placeholder="Write a comment..." 
        className="flex-1 bg-transparent text-sm focus:outline-none"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={isSubmitting}
      />
      <button 
        type="submit" 
        className="text-blue-500 hover:text-blue-600 disabled:text-gray-400 p-1"
        disabled={!content.trim() || isSubmitting}
      >
        {isSubmitting ? (
          <FontAwesomeIcon icon={faSpinner} spin />
        ) : (
          <FontAwesomeIcon icon={faPaperPlane} />
        )}
      </button>
    </form>
  )
}
