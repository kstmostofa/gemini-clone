export default function LoadingIndicator() {
  return (
    <div className="flex justify-start message-appear">
      <div className="flex mr-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center justify-center shadow-lg">
          <span className="text-sm font-medium">G</span>
        </div>
      </div>
      <div className="bg-white/80 dark:bg-gray-800/80 border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-sm">
        <div className="flex items-center space-x-1">
          <span className="text-gray-600 dark:text-gray-300 text-sm mr-2">Thinking</span>
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>
    </div>
  );
}
