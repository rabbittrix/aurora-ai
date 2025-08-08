'use client'

import { motion } from 'framer-motion'
import { Check, Cpu, Zap, Code, Brain, Star, Activity } from 'lucide-react'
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

const modelColors = {
  'llama3:latest': 'from-aurora-200 to-aurora-400',
  'mistral:latest': 'from-aurora-300 to-aurora-500',
  'deepseek-llm:latest': 'from-aurora-400 to-aurora-600',
  'deepseek-coder-v2': 'from-aurora-500 to-aurora-700',
  'codellama:13b': 'from-aurora-300 to-aurora-500',
  'qwen2.5-coder:14b': 'from-aurora-400 to-aurora-600',
  'gemma3:27b': 'from-aurora-200 to-aurora-400',
}

export function ModelSelector() {
  const { models, selectedModel, setSelectedModel, isLoading } = useModelStore()

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xl font-bold gradient-text mb-2">AI Models</h2>
        <p className="text-sm text-aurora-300">
          Select your preferred AI model for enhanced conversations
        </p>
      </motion.div>

      <div className="space-y-3">
        {models.map((model, index) => {
          const Icon = modelIcons[model.name as keyof typeof modelIcons] || Cpu
          const colorGradient = modelColors[model.name as keyof typeof modelColors] || 'from-aurora-300 to-aurora-500'
          const isSelected = selectedModel === model.name

          return (
            <motion.div
              key={model.name}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <button
                onClick={() => setSelectedModel(model.name)}
                disabled={!model.isAvailable || isLoading}
                className={`w-full p-4 rounded-2xl border transition-all duration-300 group ${
                  isSelected
                    ? 'bg-gradient-to-r from-aurora-200/20 to-aurora-400/20 border-aurora-300/50 shadow-lg shadow-aurora-300/20'
                    : 'bg-aurora-200/5 border-aurora-200/20 hover:border-aurora-300/40 hover:bg-aurora-200/10'
                } ${!model.isAvailable ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`relative p-3 rounded-xl bg-gradient-to-br ${colorGradient} shadow-lg`}>
                    <Icon className="w-5 h-5 text-black" />
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-aurora-300 rounded-full flex items-center justify-center"
                      >
                        <Check className="w-2.5 h-2.5 text-black" />
                      </motion.div>
                    )}
                  </div>
                  
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-aurora-100 group-hover:text-white transition-colors">
                        {model.displayName}
                      </span>
                      {model.isAvailable && (
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full bg-aurora-300 animate-pulse"></div>
                          <span className="text-xs text-aurora-300">Active</span>
                        </div>
                      )}
                    </div>
                    
                    <p className="text-sm text-aurora-300/80 mb-2 leading-relaxed">
                      {model.description}
                    </p>
                    
                    <div className="flex items-center gap-3">
                      {model.isAvailable ? (
                        <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-aurora-300/20 border border-aurora-300/30">
                          <Activity className="w-3 h-3 text-aurora-300" />
                          <span className="text-xs text-aurora-300">Ready</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-red-500/20 border border-red-500/30">
                          <span className="text-xs text-red-300">Unavailable</span>
                        </div>
                      )}
                      
                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-center gap-1 px-2 py-1 rounded-lg bg-aurora-400/20 border border-aurora-400/30"
                        >
                          <Star className="w-3 h-3 text-aurora-400" />
                          <span className="text-xs text-aurora-400">Selected</span>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            </motion.div>
          )
        })}
      </div>

      {/* Current Model Info */}
      {selectedModel && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="aurora-card p-5"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-aurora-300 to-aurora-500 flex items-center justify-center">
              <Brain className="w-4 h-4 text-black" />
            </div>
            <h3 className="font-semibold text-aurora-100">Active Model</h3>
          </div>
          
          <div className="space-y-2">
            <p className="text-aurora-200 font-medium">
              {models.find(m => m.name === selectedModel)?.displayName || selectedModel}
            </p>
            <p className="text-sm text-aurora-300/80">
              {models.find(m => m.name === selectedModel)?.description}
            </p>
          </div>
          
          <div className="mt-4 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-aurora-300 animate-pulse"></div>
            <span className="text-xs text-aurora-300">Model is ready for conversations</span>
          </div>
        </motion.div>
      )}
    </div>
  )
}