import { useState } from "react";
import CommentCard from "./components/CommentCard";
import RedFlag from "./components/RedFlag";
import { fetchComments, hideRedFlags } from "./services/api";

export default function App() {
  const [green, setGreen] = useState([]);
  const [red, setRed] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadComments = async () => {
    try {
      setLoading(true);
      const res = await fetchComments();
      const comments = res.data.comments;

      const greenList = comments.filter(c => c.text.length <= 10);
      const redList = comments.filter(c => c.text.length > 10);

      setGreen(greenList);
      setRed(redList);
    } catch (error) {
      console.error("Error fetching comments:", error);
      alert("Failed to fetch comments. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const hideAll = async () => {
    try {
      setLoading(true);
      await hideRedFlags();
      setRed([]);
      alert("All red flag comments have been successfully hidden.");
    } catch (error) {
      console.error("Error hiding comments:", error);
      alert("Failed to hide comments. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header Section */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                Comment Classifier
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Intelligent content moderation dashboard
              </p>
            </div>
            <button
              onClick={loadComments}
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Loading...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Fetch Comments
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Green Flags</p>
                <p className="text-3xl font-bold text-green-600 mt-1">{green.length}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">✅</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Red Flags</p>
                <p className="text-3xl font-bold text-red-600 mt-1">{red.length}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🚩</span>
              </div>
            </div>
          </div>
        </div>

        {/* Green Flags Section */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-1 h-6 bg-green-500 rounded-full"></span>
              Approved Comments
            </h2>
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              {green.length} items
            </span>
          </div>
          <div className="space-y-3">
            {green.length > 0 ? (
              green.map(c => <CommentCard key={c.id} text={c.text} commenter={c.commenter} />)
            ) : (
              <div className="bg-white rounded-lg p-8 text-center border border-gray-200">
                <p className="text-gray-500">No approved comments yet</p>
              </div>
            )}
          </div>
        </section>

        {/* Red Flags Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-1 h-6 bg-red-500 rounded-full"></span>
              Flagged Comments
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {red.length} items
              </span>
              {red.length > 0 && (
                <button
                  onClick={hideAll}
                  disabled={loading}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                >
                  Hide All
                </button>
              )}
            </div>
          </div>
          <div className="space-y-3">
            {red.length > 0 ? (
              red.map(c => <RedFlag key={c.id} text={c.text} commenter={c.commenter} />)
            ) : (
              <div className="bg-white rounded-lg p-8 text-center border border-gray-200">
                <p className="text-gray-500">No flagged comments</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}