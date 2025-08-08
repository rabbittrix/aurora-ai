'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Check, Cpu, Zap, Code, Brain } from 'lucide-react'
import { useModelStore } from '../store/modelStore'

const modelIcons = {
  'llama3:latest': Brain,
  'mistral:latest': Zap,
  'deepseek-llm:latest': Cpu,
  'deepseek-coder-v2': Code,
  'codellama:13b': Code,
  'qwen2.5-coder:14b': Code,
  'gemma3:27b': Brain,
}

export default function ModelDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const { models, selectedModel, setSelectedModel, isLoading } = useModelStore()

  const selectedModelData = models.find(m => m.name === selectedModel)
  const SelectedIcon = selectedModelData ? modelIcons[selectedModelData.name as keyof typeof modelIcons] || Cpu : Cpu

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-4 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl transition-all duration-200 w-full"
        whileHover={{ scale: 1.01, backgroundColor: '#374151' }}
        whileTap={{ scale: 0.99 }}
      >
        <div className="flex items-center gap-3 flex-1">
          <SelectedIcon className="w-5 h-5 text-purple-400" />
          <div className="text-left">
            <span className="text-sm text-white font-medium block truncate">
              {selectedModelData?.displayName || 'Select Model'}
            </span>
            <span className="text-xs text-gray-400 block truncate">
              AI Model
            </span>
          </div>
        </div>
        <ChevronDown 
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsOpen(false)}
            />
            
            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full mt-2 left-0 right-0 bg-gray-850 border border-gray-700 rounded-xl shadow-2xl z-20 max-h-80 overflow-y-auto backdrop-blur-sm"
              style={{ backgroundColor: '#1a1a1a' }}
            >
              <div className="p-3">
                <div className="text-xs text-gray-400 px-3 py-2 font-medium uppercase tracking-wider">
                  Available Models
                </div>
                
                {models.map((model) => {
                  const Icon = modelIcons[model.name as keyof typeof modelIcons] || Cpu
                  const isSelected = selectedModel === model.name
                  
                  return (
                    <motion.button
                      key={model.name}
                      onClick={() => {
                        setSelectedModel(model.name)
                        setIsOpen(false)
                      }}
                      disabled={!model.isAvailable || isLoading}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${
                        isSelected
                          ? 'bg-purple-600 text-white shadow-lg'
                          : 'hover:bg-gray-700 text-gray-200'
                      } ${!model.isAvailable ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                      whileHover={model.isAvailable ? { 
                        backgroundColor: isSelected ? '#7c3aed' : '#374151',
                        x: 2
                      } : {}}
                    >
                      <Icon className={`w-5 h-5 flex-shrink-0 ${isSelected ? 'text-white' : 'text-purple-400'}`} />
                      
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium truncate">
                            {model.displayName}
                          </span>
                          {isSelected && (
                            <Check className="w-4 h-4 flex-shrink-0 text-white" />
                          )}
                        </div>
                        <p className="text-xs opacity-70 truncate">
                          {model.description}
                        </p>
                      </div>
                      
                      {!model.isAvailable && (
                        <span className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded-md">
                          Offline
                        </span>
                      )}
                    </motion.button>
                  )
                })}
                
                {models.length === 0 && (
                  <div className="px-3 py-4 text-center text-gray-400 text-sm">
                    No models available
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}