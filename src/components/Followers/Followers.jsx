export default function Followers() {
  const followers = [
    { id: 1, name: 'Ali Mohamed', handle: '@ali_dev', image: 'src/assets/imgs/testimonial-2.jpg', isFollowing: true },
    { id: 2, name: 'Leena Karim', handle: '@leena_art', image: 'src/assets/imgs/testimonial-2.jpg', isFollowing: true },
    { id: 3, name: 'Hassan Noor', handle: '@hassan_code', image: 'src/assets/imgs/testimonial-2.jpg', isFollowing: false },
    { id: 4, name: 'Mona Ahmed', handle: '@mona_write', image: 'src/assets/imgs/testimonial-2.jpg', isFollowing: true },
    { id: 5, name: 'Karim Saleh', handle: '@karim_video', image: 'src/assets/imgs/testimonial-2.jpg', isFollowing: false },
  ]

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Your Followers</h3>
      <div className="space-y-3">
        {followers.map(follower => (
          <div key={follower.id} className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg transition">
            <div className="flex items-center gap-3">
              <img src={follower.image} alt={follower.name} className="w-10 h-10 rounded-full" />
              <div>
                <div className="text-sm font-semibold">{follower.name}</div>
                <div className="text-xs text-gray-500">{follower.handle}</div>
              </div>
            </div>
            <button className={`text-xs px-3 py-1 rounded-full transition ${
              follower.isFollowing 
                ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}>
              {follower.isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
