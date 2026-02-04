import PostCard from "../PostCard/PostCard";
import PostUpload from "../PostUpload/PostUpload";
import Trending from "../Trending/Trending";
import Suggestions from "../Suggestions/Suggestions";
import Followers from "../Followers/Followers";
import Loading from "../Loading/Loadind";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../context/Auth.context";
import PostCardSkeleton from "../Skeleton/PostCardSkeleton";

export default function Feed() {
  const [token] = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  async function getAllPosts() {
    try {
      setIsLoading(true);
      
      // Step 1: Detect the latest page dynamically (could be 66, 67, etc.)
      const metaOptions = {
        url: "https://linked-posts.routemisr.com/posts?limit=10",
        method: 'GET',
        headers: { token }
      };
      const { data: metaData } = await axios.request(metaOptions);
      const lastPage = metaData?.metadata?.numberOfPages || 66;

      // Step 2: Fetch that specific latest page
      const options = {
        url: `https://linked-posts.routemisr.com/posts?limit=50&page=${lastPage}`,
        method: 'GET',
        headers: { token }
      };

      const { data } = await axios.request(options);
      // reverse() is needed because newest posts are at the end of the API array
      setPosts(data.posts.reverse());
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  const handleRefreshFeed = (newPost) => {
    if (newPost) {
      setPosts(prev => [newPost, ...prev]);
    } else {
      getAllPosts();
    }
  };

  useEffect(() => {
    getAllPosts();
  }, []);

  if (isLoading) {
    return (
      <section className="py-10">
        <div className="container mx-auto">
          <div className="flex gap-6">
            <aside className="hidden lg:block w-72 space-y-6">
              <Trending />
            </aside>
            <div className="flex-1 max-w-2xl">
              <PostUpload refreshFeed={handleRefreshFeed} />
              <h2 className="text-xl font-semibold text-gray-400 ml-3 mb-1 mt-6">Latest Posts</h2>
              <section className="all-posts">
                {[...Array(5)].map((_, index) => (
                  <PostCardSkeleton key={index} />
                ))}
              </section>
            </div>
            <aside className="hidden lg:block w-72 space-y-6">
              <Suggestions />
              <Followers />
            </aside>
          </div>
        </div>
      </section>
    );
  }



  return (
    <section className="py-10">
      <div className="container mx-auto">
        <div className="flex gap-6">
          {/* Left Sidebar */}
          <aside className="hidden lg:block w-72 space-y-6">
            <Trending />
          </aside>

          {/* Main Feed */}
          <div className="flex-1 max-w-2xl">
            <PostUpload refreshFeed={handleRefreshFeed}/>
            <h2 className="text-xl font-semibold text-gray-400 ml-3 mb-1 mt-6">Latest Posts</h2>
            <section className="all-posts">
              {posts.map((post, index) => (
                <PostCard 
                  key={post._id || `post-${index}`} 
                  postInfo={post} 
                  commentLimit={1}
                />
              ))}
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="hidden lg:block w-72 space-y-6">
            <Suggestions />
            <Followers />
          </aside>
        </div>
      </div>
    </section>
  )
}
