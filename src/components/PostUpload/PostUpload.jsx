import { faImage, faSmile } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useContext, useEffect, useRef, useState } from 'react'
import { AuthContext } from '../../context/Auth.context'
import axios from 'axios'
import { toast } from 'react-toastify'
import { faSpinner, faTimes } from '@fortawesome/free-solid-svg-icons'
import { useFormik } from 'formik'

export default function PostUpload({ refreshFeed }) {
  const [token] = useContext(AuthContext)
  const fileInputRef = useRef(null)
  const [previewUrl, setPreviewUrl] = useState(null)



  const handlePost = async (values, { resetForm, setSubmitting }) => {
    if (!values.content && !values.image) {
      toast.error('Please add some content or an image')
      setSubmitting(false)
      return
    }

    const formData = new FormData()
    if (values.content) formData.append('body', values.content)
    if (values.image) formData.append('image', values.image)

    try {
      const options = {
        method: 'POST',
        url: 'https://linked-posts.routemisr.com/posts',
        headers: {
          token,
          'Content-Type': 'multipart/form-data'
        },
        data: formData
      }

      const { data } = await axios.request(options)
      
      if (data.message === 'success') {
        toast.success('Post uploaded successfully!')
        
        // Create a new URL for the optimistic post that will be used in the feed
        // We don't use 'previewUrl' because it gets revoked when form is reset
        const feedImageUrl = values.image ? URL.createObjectURL(values.image) : null;

        const optimisticPost = {
          _id: `temp-${Date.now()}`,
          body: values.content,
          image: feedImageUrl,
          createdAt: new Date().toISOString(),
          user: {
            name: 'You',
            photo: 'src/assets/imgs/testimonial-2.jpg'
          },
          comments: []
        };

        if (refreshFeed) {
          refreshFeed(optimisticPost)
        }
        
        // Reset form AFTER sending the post
        resetForm()
      }
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.')
      } else {
        toast.error(error.response?.data?.message || 'Failed to upload post')
      }
    } finally {
      setSubmitting(false)
    }
  }

  const formik = useFormik({
    initialValues: {
      content: '',
      image: null
    },
    onSubmit: handlePost
  })

  // Handle preview URL cleanup and updates
  useEffect(() => {
    if (!formik.values.image) {
      setPreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(formik.values.image)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [formik.values.image])

  const handleImageClick = () => {
    fileInputRef.current.click()
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      formik.setFieldValue('image', file)
    }
  }

  const removeImage = () => {
    formik.setFieldValue('image', null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6 mb-6">
      <form onSubmit={formik.handleSubmit}>
        {/* User Header */}
        <div className="flex items-center gap-4 mb-4">
          <img src="src/assets/imgs/testimonial-2.jpg" alt="your-avatar" className="w-12 h-12 rounded-full" />
          <input 
            type="text" 
            name="content"
            placeholder="What's on your mind?" 
            className="flex-1 bg-gray-100 rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={formik.values.content}
            onChange={formik.handleChange}
          />
        </div>

        {/* Selected Image Preview */}
        {formik.values.image && (
          <div className="mb-4 relative">
            <img 
              src={previewUrl} 
              alt="preview" 
              className="w-full max-h-64 object-cover rounded-lg" 
            />
            <button 
              type="button"
              className="absolute top-2 right-2 bg-gray-800/70 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-900 transition"
              onClick={removeImage}
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>
          </div>
        )}

        {/* Hidden File Input */}
        <input 
          type="file" 
          className="hidden" 
          ref={fileInputRef} 
          onChange={handleFileChange}
          accept="image/*"
        />

        {/* Divider */}
        <div className="border-t my-4"></div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <button 
              type="button"
              className={`flex items-center gap-2 transition ${formik.values.image ? 'text-blue-500 font-semibold' : 'text-gray-600 hover:text-blue-500'}`}
              onClick={handleImageClick}
            >
              <FontAwesomeIcon icon={faImage} className="text-lg" />
              <span className="text-sm">{formik.values.image ? 'Image Selected' : 'Photo'}</span>
            </button>
            <button type="button" className="flex items-center gap-2 text-gray-600 hover:text-yellow-500 transition">
              <FontAwesomeIcon icon={faSmile} className="text-lg" />
              <span className="text-sm">Emoji</span>
            </button>
          </div>
          <button 
            type="submit"
            className="bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-blue-600 transition disabled:bg-blue-300 disabled:cursor-not-allowed"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? (
              <>
                <FontAwesomeIcon icon={faSpinner} spin className="mr-2" />
                Posting...
              </>
            ) : 'Post'}
          </button>
        </div>
      </form>

      {/* Live Preview Section */}
      {(formik.values.content || formik.values.image) && (
        <div className="mt-8 border-t pt-6 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-blue-500 uppercase tracking-widest">Live Preview</h3>
            <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-medium">Draft</span>
          </div>
          
          <div className="bg-gray-50 rounded-2xl p-4 border border-dashed border-gray-300 relative overflow-hidden">
            {/* Header Mock */}
            <div className="flex items-center gap-3 mb-3">
              <img src="src/assets/imgs/testimonial-2.jpg" alt="avatar" className="w-10 h-10 rounded-full border border-white shadow-sm" />
              <div>
                <h4 className="text-sm font-semibold text-gray-800">You</h4>
                <p className="text-[10px] text-gray-400">Just now • <FontAwesomeIcon icon={faSmile} className="scale-75" /> Public</p>
              </div>
            </div>

            {/* Content Mock */}
            <div className="space-y-3">
              {formik.values.content && (
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {formik.values.content}
                </p>
              )}
              
              {formik.values.image && (
                <div className="rounded-xl overflow-hidden shadow-sm border border-gray-200">
                  <img 
                    src={previewUrl} 
                    alt="preview" 
                    className="w-full h-auto max-h-80 object-cover" 
                  />
                </div>
              )}
            </div>

            {/* Actions Mock */}
            <div className="mt-4 pt-3 border-t border-gray-200 flex justify-around opacity-50">
              <div className="text-xs text-gray-400 flex items-center gap-1"><FontAwesomeIcon icon={faImage} /> Like</div>
              <div className="text-xs text-gray-400 flex items-center gap-1"><FontAwesomeIcon icon={faSmile} /> Comment</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
