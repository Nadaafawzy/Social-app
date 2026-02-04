import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router";
import { AuthContext } from "../../context/Auth.context";
import PostCard from "../../components/PostCard/PostCard";
import PostCardSkeleton from "../../components/Skeleton/PostCardSkeleton";
import { toast } from "react-toastify";

export default function PostDetails() {
  const [post, setPost] = useState(null);
  const [token] = useContext(AuthContext); 
  const {id} = useParams();

  async function getPostDetails(){
    
    if (!token) {
        console.error("Token is missing in Context!"); 
        return;
    }

    // Check if we're trying to access a temporary optimistic post
    if (id.startsWith('temp-')) {
        setPost({
            _id: id,
            body: "This post is currently being processed by the server. Please refresh the page in a moment to see full details.",
            user: { name: "You", photo: "src/assets/imgs/testimonial-2.jpg" },
            comments: [],
            isTemp: true
        });
        return;
    }

    try{
      const Options = {
        method: 'GET',
        url: `https://linked-posts.routemisr.com/posts/${id}`,
        headers: {
          token
        }
      };
      const {data} = await axios.request(Options);
      setPost(data.post);
    }
    catch(error){
      if (error.response?.status === 401) {
        toast.error('Session expired or unauthorized access');
      }
      console.log(error);
    }
 
  }
  useEffect(()=>{
    getPostDetails();
  },[])

  return (
    <>
    <section>
    <div className="container mx-auto max-w-3xl">
      {post ? <PostCard postInfo={post} commentLimit={10} /> :<PostCardSkeleton/>}
    </div>
    </section>
    </>
  )
}
