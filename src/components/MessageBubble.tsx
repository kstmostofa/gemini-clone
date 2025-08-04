interface MessageBubbleProps {
  message: {
    role: "user" | "model";
    text: string;
    timestamp: Date;
  };
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  return (
    <div className={`flex ${message.role === "user" ? "justify-end" : "justify-start"} message-appear`}>
      <div className={`flex max-w-[85%] ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 ${message.role === "user" ? "ml-3" : "mr-3"}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
            message.role === "user" 
              ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white" 
              : "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
          }`}>
            <span className="text-sm font-medium">
              {message.role === "user" ? "U" : "G"}
            </span>
          </div>
        </div>
        
        {/* Message Content */}
        <div className={`px-5 py-4 rounded-2xl shadow-sm ${
          message.role === "user"
            ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white"
            : "bg-white/80 dark:bg-gray-800/80 text-gray-900 dark:text-white border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm"
        }`}>
          <div className="whitespace-pre-wrap leading-relaxed">{message.text}</div>
          <div className={`text-xs mt-2 opacity-70 ${
            message.role === "user" ? "text-blue-100" : "text-gray-500 dark:text-gray-400"
          }`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
}
