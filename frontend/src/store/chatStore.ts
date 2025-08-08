import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
  model?: string
  metadata?: any
  isError?: boolean
  rating?: 'positive' | 'negative'
}

interface ChatState {
  messages: Message[]
  currentConversationId: string
  isLoading: boolean
  addMessage: (message: Message) => void
  updateMessageRating: (messageId: string, rating: 'positive' | 'negative') => void
  clearMessages: () => void
  setConversationId: (id: string) => void
  sendMessage: (content: string, model?: string) => Promise<void>
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      messages: [],
      currentConversationId: 'default',
      isLoading: false,
      
      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message],
        })),
      
      updateMessageRating: (messageId, rating) =>
        set((state) => ({
          messages: state.messages.map((msg) =>
            msg.id === messageId ? { ...msg, rating } : msg
          ),
        })),
      
      clearMessages: () =>
        set(() => ({
          messages: [],
        })),
      
      setConversationId: (id) =>
        set(() => ({
          currentConversationId: id,
        })),

      sendMessage: async (content, model) => {
        const userMessage: Message = {
          id: Date.now().toString(),
          content,
          role: 'user',
          timestamp: new Date(),
          model,
        }

        // Add user message
        get().addMessage(userMessage)
        
        // Set loading state
        set({ isLoading: true })

        try {
          // Call the backend API
          const response = await fetch('http://localhost:8000/api/v1/chat/', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              message: content,
              model: model || 'llama3:latest',
              conversation_id: get().currentConversationId,
            }),
          })

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
          }

          const data = await response.json()

          // Add assistant response
          const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            content: data.response || 'Sorry, I could not generate a response.',
            role: 'assistant',
            timestamp: new Date(),
            model: data.model || model,
          }

          get().addMessage(assistantMessage)
        } catch (error) {
          console.error('Error sending message:', error)
          
          // Add error message
          const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            content: 'Sorry, I encountered an error while processing your message. Please try again.',
            role: 'assistant',
            timestamp: new Date(),
            isError: true,
          }

          get().addMessage(errorMessage)
        } finally {
          set({ isLoading: false })
        }
      },
    }),
    {
      name: 'aurora-chat-storage',
      partialize: (state) => ({
        messages: state.messages,
        currentConversationId: state.currentConversationId,
      }),
    }
  )
)