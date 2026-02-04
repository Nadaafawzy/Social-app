export default function Suggestions() {
  const suggestedUsers = [
    { id: 1, name: 'Ahmed Hassan', handle: '@ahmed_dev', image: 'src/assets/imgs/testimonial-2.jpg' },
    { id: 2, name: 'Fatima Ibrahim', handle: '@fatima_design', image: 'src/assets/imgs/testimonial-2.jpg' },
    { id: 3, name: 'Omar Khalil', handle: '@omar_code', image: 'src/assets/imgs/testimonial-2.jpg' },
    { id: 4, name: 'Sara Ali', handle: '@sara_tech', image: 'src/assets/imgs/testimonial-2.jpg' },
  ]

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Suggestions For You</h3>
      <div className="space-y-3">
        {suggestedUsers.map(user => (
          <div key={user.id} className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg transition">
            <div className="flex items-center gap-3">
              <img src={user.image} alt={user.name} className="w-10 h-10 rounded-full" />
              <div>
                <div className="text-sm font-semibold">{user.name}</div>
                <div className="text-xs text-gray-500">{user.handle}</div>
              </div>
            </div>
            <button className="text-xs bg-blue-500 text-white px-3 py-1 rounded-full hover:bg-blue-600 transition">Follow</button>
          </div>
        ))}
      </div>
    </div>
  )
}
