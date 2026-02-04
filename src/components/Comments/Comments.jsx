import { useContext, useState } from "react";
import { AuthContext } from "../../context/Auth.context";
import axios from "axios";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEdit,
  faTrash,
  faCheck,
  faTimes,
  faSpinner,
  faEllipsisVertical
} from "@fortawesome/free-solid-svg-icons";

function decodeToken(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map(function (c) {
          return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

function timeAgo(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " hours ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " minutes ago";
  return Math.floor(seconds) + " seconds ago";
}

export default function Comments({
  commentInfo,
  onCommentDeleted,
  onCommentUpdated
}) {
  const [token] = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [editContent, setEditContent] = useState(commentInfo?.content || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!commentInfo) return null;

  // ✅ decode token and check ownership
  const decoded = token ? decodeToken(token) : null;
  const currentUserId = decoded?.user || decoded?.id || decoded?._id; 
  const commentCreatorId = commentInfo.commentCreator?._id || commentInfo.commentCreator;
  const isOwner = currentUserId?.toString() === commentCreatorId?.toString();

  // ✅ DELETE COMMENT
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this comment?")) return;

    setIsSubmitting(true);
    const userToken = token || localStorage.getItem('token');
    
    try {
      const { data } = await axios.request({
        method: 'DELETE',
        url: `https://linked-posts.routemisr.com/comments/${commentInfo._id}`,
        headers: {
          token: userToken
        }
      });

      if (data.message === "success") {
        toast.success("Comment deleted");
        onCommentDeleted?.(commentInfo._id);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Failed to delete comment";
      toast.error(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ✅ UPDATE COMMENT
  const handleUpdate = async () => {
    if (!editContent.trim()) return;

    setIsSubmitting(true);
    try {
      const { data } = await axios.put(
        `https://linked-posts.routemisr.com/comments/${commentInfo._id}`,
        { content: editContent },
        {
          headers: {
            token: token
          }
        }
      );

      if (data.message === "success") {
        toast.success("Comment updated");
        setIsEditing(false);
        onCommentUpdated?.(data.comment);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update comment");
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasValidPhoto =
    commentInfo?.commentCreator?.photo &&
    !commentInfo.commentCreator.photo.includes("undefined");

  return (
    <section className="comments mt-4 pt-4">
      <div className="comments-list space-y-4">
        <div className="comment-item flex gap-3">
          <img
            src={
              hasValidPhoto
                ? commentInfo.commentCreator.photo
                : "src/assets/imgs/user.png"
            }
            onError={(e) => (e.target.src = "src/assets/imgs/user.png")}
            alt="profile-photo"
            className="w-10 h-10 rounded-full shrink-0"
          />

          <div className="comment-body flex-1">
            <div className="comment-header flex items-center justify-between mb-1">
              <div>
                <span className="font-semibold text-sm">
                  {commentInfo?.commentCreator?.name}
                </span>
                <span className="text-xs text-gray-500 ml-2">
                  {timeAgo(commentInfo?.createdAt)}
                </span>
              </div>

              {isOwner && !isEditing && (
                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="text-gray-400 hover:text-gray-600 text-xs p-1"
                  >
                    <FontAwesomeIcon icon={faEllipsisVertical} />
                  </button>

                  {showDropdown && (
                    <div className="absolute right-0 mt-1 w-32 bg-white border border-gray-100 rounded-lg shadow-lg z-10 py-1 overflow-hidden">
                      <button
                        onClick={() => {
                          setIsEditing(true);
                          setShowDropdown(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                      >
                        <FontAwesomeIcon
                          icon={faEdit}
                          className="text-blue-500 w-3"
                        />
                        Edit comment
                      </button>

                      <button
                        onClick={() => {
                          handleDelete();
                          setShowDropdown(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <FontAwesomeIcon
                          icon={faTrash}
                          className="text-red-500 w-3"
                        />
                        Delete comment
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {isEditing ? (
              <div className="edit-box mt-1">
                <textarea
                  className="w-full text-sm text-gray-700 bg-white border border-gray-300 p-2 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  disabled={isSubmitting}
                />

                <div className="flex justify-end gap-2 mt-2">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="text-xs bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                    disabled={isSubmitting}
                  >
                    <FontAwesomeIcon icon={faTimes} className="mr-1" />
                    Cancel
                  </button>

                  <button
                    onClick={handleUpdate}
                    className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                    disabled={isSubmitting || !editContent.trim()}
                  >
                    {isSubmitting ? (
                      <FontAwesomeIcon icon={faSpinner} spin className="mr-1" />
                    ) : (
                      <FontAwesomeIcon icon={faCheck} className="mr-1" />
                    )}
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-sm text-gray-700 bg-gray-100 p-2 rounded">
                  {commentInfo?.content}
                </p>
                <div className="comment-actions flex gap-4 mt-1">
                  <button className="text-xs text-gray-500 hover:text-blue-500">
                    Like
                  </button>
                  <button className="text-xs text-gray-500 hover:text-blue-500">
                    Reply
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
