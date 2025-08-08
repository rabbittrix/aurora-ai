import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Model {
  name: string
  displayName: string
  description: string
  isAvailable: boolean
  parameters?: {
    temperature?: number
    maxTokens?: number
    topP?: number
  }
}

interface ModelState {
  models: Model[]
  selectedModel: string
  isLoading: boolean
  setSelectedModel: (model: string) => void
  fetchModels: () => Promise<void>
  updateModelParameters: (modelName: string, parameters: any) => void
}

const defaultModels: Model[] = [
  {
    name: 'llama3:latest',
    displayName: 'LLaMA 3',
    description: 'Main reasoning model with excellent performance',
    isAvailable: true,
  },
  {
    name: 'mistral:latest',
    displayName: 'Mistral 7B',
    description: 'Compact and fast responses',
    isAvailable: true,
  },
  {
    name: 'deepseek-llm:latest',
    displayName: 'DeepSeek LLM',
    description: 'Currently in use, can be benchmarked',
    isAvailable: true,
  },
  {
    name: 'deepseek-coder-v2',
    displayName: 'DeepSeek Coder V2',
    description: 'Code-focused assistant',
    isAvailable: true,
  },
  {
    name: 'codellama:13b',
    displayName: 'Code Llama 13B',
    description: 'Strong coding assistant',
    isAvailable: true,
  },
  {
    name: 'qwen2.5-coder:14b',
    displayName: 'Qwen 2.5 Coder 14B',
    description: 'LLM optimized for code + language',
    isAvailable: true,
  },
  {
    name: 'gemma3:27b',
    displayName: 'Gemma 3 27B',
    description: 'High-capacity reasoning model',
    isAvailable: true,
  },
]

export const useModelStore = create<ModelState>()(
  persist(
    (set, get) => ({
      models: defaultModels,
      selectedModel: 'llama3:latest',
      isLoading: false,
      
      setSelectedModel: (model) =>
        set(() => ({
          selectedModel: model,
        })),
      
      fetchModels: async () => {
        set(() => ({ isLoading: true }))
        try {
          const response = await fetch('/api/models')
          if (response.ok) {
            const data = await response.json()
            set(() => ({
              models: data.models || defaultModels,
              isLoading: false,
            }))
          } else {
            set(() => ({ isLoading: false }))
          }
        } catch (error) {
          console.error('Failed to fetch models:', error)
          set(() => ({ isLoading: false }))
        }
      },
      
      updateModelParameters: (modelName, parameters) =>
        set((state) => ({
          models: state.models.map((model) =>
            model.name === modelName
              ? { ...model, parameters: { ...model.parameters, ...parameters } }
              : model
          ),
        })),
    }),
    {
      name: 'aurora-model-storage',
      partialize: (state) => ({
        selectedModel: state.selectedModel,
      }),
    }
  )
)