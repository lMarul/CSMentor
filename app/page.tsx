"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Send, Bot, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import ParticlesBackground from "@/components/particles-background"

interface Message {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! I'm CS Mentor, your AI tutor for Computer Science. I can help you learn programming concepts, algorithms, data structures, and software engineering principles. What would you like to learn about today?",
      role: "assistant",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]")
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input.trim(),
      role: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      // Prepare messages for API (excluding the initial greeting)
      const apiMessages = [
        ...messages.slice(1), // Skip the initial greeting
        userMessage
      ].map(msg => ({
        role: msg.role,
        content: msg.content
      }))

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: apiMessages }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.content,
        role: "assistant",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error getting AI response:', error)
      
      // Show error message to user
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I'm sorry, I'm having trouble connecting to my AI service right now. Please try again in a moment.",
        role: "assistant",
        timestamp: new Date(),
      }
      
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      <ParticlesBackground />

      <div className="relative z-10 h-full flex flex-col">
        <div className="text-center py-6 px-4 flex-shrink-0">
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">CS Mentor</h1>
          <p className="text-slate-300 text-lg">Powered by AWS Bedrock</p>
        </div>

        <Card className="flex-1 mx-4 mb-4 flex flex-col backdrop-blur-sm bg-white/5 border-white/10 shadow-xl min-h-0">
          <div className="flex-1 overflow-hidden">
            <ScrollArea ref={scrollAreaRef} className="h-full">
              <div className="p-6 space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start gap-4 ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                  >
                    <Avatar className="w-10 h-10 backdrop-blur-sm bg-white/10 border border-white/20 flex-shrink-0">
                      <AvatarFallback
                        className={
                          message.role === "user"
                            ? "bg-gradient-to-br from-blue-500/80 to-purple-600/80 text-white"
                            : "bg-gradient-to-br from-slate-600/80 to-slate-700/80 text-white"
                        }
                      >
                        {message.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                      </AvatarFallback>
                    </Avatar>

                    <div className={`flex flex-col max-w-[80%] ${message.role === "user" ? "items-end" : "items-start"}`}>
                      <div
                        className={`rounded-2xl px-6 py-4 backdrop-blur-sm ${
                          message.role === "user"
                            ? "bg-gradient-to-r from-blue-500/60 to-purple-600/60 text-white shadow-lg"
                            : "bg-white/10 text-white border border-white/20 shadow-lg"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                      <span className="text-xs text-slate-300 mt-2 opacity-70">{formatTime(message.timestamp)}</span>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-start gap-4">
                    <Avatar className="w-10 h-10 backdrop-blur-sm bg-white/10 border border-white/20 flex-shrink-0">
                      <AvatarFallback className="bg-gradient-to-br from-slate-600/80 to-slate-700/80 text-white">
                        <Bot className="w-5 h-5" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20 shadow-lg">
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-white/80 rounded-full animate-bounce"></div>
                        <div
                          className="w-3 h-3 bg-white/80 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-3 h-3 bg-white/80 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>

          <div className="border-t border-white/10 p-6 backdrop-blur-sm bg-white/5 flex-shrink-0">
            <form onSubmit={handleSubmit} className="flex gap-4">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me about programming, algorithms, data structures, or any CS concept..."
                disabled={isLoading}
                className="flex-1 bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder:text-slate-300 focus:border-white/30 focus:ring-white/10"
              />
              <Button 
                type="submit" 
                disabled={!input.trim() || isLoading} 
                size="icon" 
                className="shrink-0 bg-gradient-to-r from-blue-500/80 to-purple-600/80 hover:from-blue-600/90 hover:to-purple-700/90 text-white border-0 shadow-lg backdrop-blur-sm"
              >
                <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  )
} 