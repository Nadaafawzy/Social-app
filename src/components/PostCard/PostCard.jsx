import { faGratipay } from '@fortawesome/free-brands-svg-icons'
import { faDonate, faEllipsisVertical, faShareNodes, faThumbsUp } from '@fortawesome/free-solid-svg-icons'
import { faComment, faThumbsUp as faThumbsUpRegular } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Comments from '../Comments/Comments'
import { Link } from 'react-router'
import { useState } from 'react'
import AddComment from '../AddComment/AddComment'

export default function PostCard({ postInfo, commentLimit = 3 }) {
  const [showAll, setShowAll] = useState(false);
  const [showAddComment, setShowAddComment] = useState(false);
  const [localComments, setLocalComments] = useState(postInfo?.comments || []);
  
  // Guard against missing properties in newly created posts
  const user = postInfo?.user || { name: 'You', photo: 'src/assets/imgs/testimonial-2.jpg' };
  const body = postInfo?.body || '';
  const image = postInfo?.image || null;

  const handleCommentAdded = (newComment) => {
    if (newComment) {
      setLocalComments(prev => [newComment, ...prev]);
    }
  };

  const handleCommentDeleted = (commentId) => {
    setLocalComments(prev => prev.filter(c => c._id !== commentId));
  };

  const handleCommentUpdated = (updatedComment) => {
    setLocalComments(prev => prev.map(c => c._id === updatedComment._id ? updatedComment : c));
  };

  return (
    <article className="post-card bg-white p-6 rounded-2xl shadow mb-6">
      <header className="post-header flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={user.photo || 'src/assets/imgs/testimonial-2.jpg'} alt="avatar" className="w-12 h-12 rounded-full border border-gray-100"/>
          <div className="post-meta">
            <h3 className="text-sm font-semibold">{user.name || 'User'}</h3>
            <time dateTime={postInfo.createdAt} className="text-xs text-gray-400">
              <Link to={`/post/${postInfo._id}`}>
                {postInfo.createdAt ? new Date(postInfo.createdAt).toLocaleString() : 'Just now'}
              </Link>
            </time>
          </div>
        </div>
        <button className="text-gray-500 hover:text-gray-700">
          <FontAwesomeIcon icon={faEllipsisVertical} />
        </button>
      </header>

      <figure className="post-info mt-4">
        <figcaption className="font-medium mb-2">{body}</figcaption>
        {image && (
          <img src={image} alt="Post" className="w-full rounded-lg" />
        )}
      </figure>

      <div className="reactions flex items-center justify-between mt-4 text-sm text-gray-600">
        <div className="flex items-center ">
          <div className="icons flex cursor-pointer">
            <div className="icon text-blue-500"><FontAwesomeIcon icon={faThumbsUp} /></div>
            <div className="icon text-red-500 -ml-1"><FontAwesomeIcon icon={faGratipay} /></div>
          </div>
          <span>0 likes</span>
        </div>
        <span>{localComments.length} comments</span>
      </div>

      <div className="action-btns flex items-center justify-around mt-4 border-t pt-3">
        <button className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-colors"><FontAwesomeIcon icon={faThumbsUpRegular} /> <span>Like</span></button>
        <button 
          onClick={() => setShowAddComment(!showAddComment)}
          className={`flex items-center gap-2 transition-colors ${showAddComment ? 'text-blue-600' : 'text-gray-600'} hover:text-blue-500`}
        >
          <FontAwesomeIcon icon={faComment} /> <span>Comment</span>
        </button>
        <button className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-colors"><FontAwesomeIcon icon={faShareNodes} /> <span>Share</span></button>
      </div>

      <section>
        {showAddComment && (
          <AddComment postId={postInfo?._id} onCommentAdded={handleCommentAdded} />
        )}
        
        {localComments.length > 0 ? (
          <div className="all-comments space-y-4 mt-4">
            {localComments.slice(0, showAll ? localComments.length : commentLimit).map((comment) => (
              comment?._id ? (
                <Comments 
                  key={comment._id} 
                  commentInfo={comment} 
                  onCommentDeleted={handleCommentDeleted}
                  onCommentUpdated={handleCommentUpdated}
                />
              ) : null
            ))}
            {!showAll && localComments.length > commentLimit && (
              <button 
                onClick={() => setShowAll(true)} 
                className="w-full text-center text-gray-500 font-semibold py-2 hover:bg-gray-50 hover:text-blue-600 rounded-lg transition-colors cursor-pointer mt-2"
              >
                Show all comments ({localComments.length - commentLimit})
              </button>
            )}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-4 mt-2 border-t border-dashed rounded-lg bg-gray-50">No comments yet</div>
        )}
      </section>
    </article>
  )
}
