import { motion } from 'framer-motion'
import { Bot, User, Sparkles } from 'lucide-react'
import { Message } from '../../store/chatStore'

interface MessageBubbleProps {
  message: Message
  isLast?: boolean
}

export function MessageBubble({ message, isLast = false }: MessageBubbleProps) {
  const isUser = message.role === 'user'
  const isAssistant = message.role === 'assistant'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex gap-4 mb-6"
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        {isUser ? (
          <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center shadow-md">
            <User className="w-5 h-5 text-white" />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-md">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
        )}
      </div>
      
      {/* Message Content */}
      <div className="flex-1 min-w-0">
        {/* Role Label */}
        <div className="text-sm font-medium text-gray-900 dark:text-white mb-2">
          {isUser ? 'You' : 'AuroraAI'}
        </div>
        
        {/* Message Text */}
        <div className={`prose prose-sm max-w-none ${
          isUser 
            ? 'text-gray-800 dark:text-gray-200' 
            : 'text-gray-800 dark:text-gray-200'
        }`}>
          <div className="text-base leading-relaxed whitespace-pre-wrap">
            {message.content}
          </div>
        </div>
        
        {/* Timestamp */}
        {message.timestamp && (
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-3">
            {new Date(message.timestamp).toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>
        )}
      </div>
    </motion.div>
  )
}