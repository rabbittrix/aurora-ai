'use client'

import { motion } from 'framer-motion'
import { Plus, MessageSquare, Settings, User } from 'lucide-react'
import ModelDropdown from './ModelDropdown'

interface SidebarProps {
  onClose?: () => void
}

export default function Sidebar({ onClose }: SidebarProps) {
  // Mock chat history data
  const chatHistory = [
    { id: 1, title: "React Components Help", time: "2 hours ago" },
    { id: 2, title: "Python Data Analysis", time: "Yesterday" },
    { id: 3, title: "API Integration Guide", time: "2 days ago" },
    { id: 4, title: "Database Design Tips", time: "3 days ago" },
    { id: 5, title: "Machine Learning Basics", time: "1 week ago" },
  ]

  return (
    <div className="h-full bg-gray-950 border-r border-gray-800 flex flex-col">
      <div className="flex flex-col h-full p-3">
        {/* Header with Brand */}
        <div className="flex items-center gap-3 mb-6 p-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">AI</span>
          </div>
          <span className="font-semibold text-white text-lg">AuroraAI</span>
        </div>

        {/* Model Selection */}
        <div className="mb-4">
          <ModelDropdown />
        </div>

        {/* New Chat Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-3 w-full p-3 bg-gray-800 hover:bg-gray-700 rounded-xl transition-all duration-200 mb-6 border border-gray-700"
        >
          <Plus className="w-5 h-5 text-gray-300" />
          <span className="text-gray-200 font-medium">New chat</span>
        </motion.button>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto">
          <div className="text-xs text-gray-400 font-medium mb-3 px-2 uppercase tracking-wider">
            Recent Chats
          </div>
          <div className="space-y-1">
            {chatHistory.map((chat) => (
              <motion.button
                key={chat.id}
                whileHover={{ backgroundColor: '#1f2937', x: 4 }}
                className="flex items-start gap-3 w-full p-3 rounded-xl text-left group transition-all duration-200"
              >
                <MessageSquare className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0 group-hover:text-gray-400" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-gray-200 truncate group-hover:text-white">
                    {chat.title}
                  </div>
                  <div className="text-xs text-gray-500 group-hover:text-gray-400">
                    {chat.time}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="border-t border-gray-800 pt-4 mt-4 space-y-1">
          <motion.button
            whileHover={{ backgroundColor: '#1f2937', x: 4 }}
            className="flex items-center gap-3 w-full p-3 rounded-xl text-gray-300 hover:text-white transition-all duration-200"
          >
            <Settings className="w-4 h-4" />
            <span className="text-sm font-medium">Settings</span>
          </motion.button>
          
          <motion.button
            whileHover={{ backgroundColor: '#1f2937', x: 4 }}
            className="flex items-center gap-3 w-full p-3 rounded-xl text-gray-300 hover:text-white transition-all duration-200"
          >
            <User className="w-4 h-4" />
            <span className="text-sm font-medium">Profile</span>
          </motion.button>
        </div>
      </div>
    </div>
  )
}