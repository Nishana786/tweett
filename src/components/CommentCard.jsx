export default function CommentCard({ text, commenter }) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-lg">👤</span>
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-900 text-sm">{commenter}</p>
          <p className="text-gray-700 mt-1">{text}</p>
        </div>
        <div className="flex-shrink-0">
          <span className="text-green-500 text-xl">✅</span>
        </div>
      </div>
    </div>
  );
}