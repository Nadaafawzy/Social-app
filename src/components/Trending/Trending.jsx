export default function Trending() {
  const trendingTopics = [
    { id: 1, hashtag: '#ReactJS', posts: '125K' },
    { id: 2, hashtag: '#WebDevelopment', posts: '89K' },
    { id: 3, hashtag: '#JavaScript', posts: '156K' },
    { id: 4, hashtag: '#Coding', posts: '203K' },
    { id: 5, hashtag: '#Frontend', posts: '98K' },
  ]

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Trending Now</h3>
      <div className="space-y-3">
        {trendingTopics.map(topic => (
          <div key={topic.id} className="hover:bg-gray-50 p-3 rounded-lg cursor-pointer transition">
            <div className="font-semibold text-sm text-blue-600">{topic.hashtag}</div>
            <div className="text-xs text-gray-500">{topic.posts} posts</div>
          </div>
        ))}
      </div>
    </div>
  )
}
