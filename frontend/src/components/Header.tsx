'use client'

import { motion } from 'framer-motion'
import { Bot, Plus, Menu } from 'lucide-react'
import { Button } from './ui/Button'
import ModelDropdown from './ModelDropdown'

export default function Header() {
  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="border-b border-gray-700/50 bg-gray-900/80 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left side - Menu and New Chat */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-700 p-2"
          >
            <Menu className="w-5 h-5" />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-700 px-3 py-2 text-sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            New chat
          </Button>
        </div>

        {/* Center - Logo, Title and Model Dropdown */}
        <motion.div 
          className="flex items-center gap-4"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-white">
              AuroraAI
            </h1>
          </div>
          <ModelDropdown />
        </motion.div>

        {/* Right side - User actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-700 w-8 h-8 rounded-full p-0"
          >
            <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center text-xs text-white font-medium">
              U
            </div>
          </Button>
        </div>
      </div>
    </motion.header>
  )
}