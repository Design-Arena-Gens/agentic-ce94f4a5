'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Phone, Calendar, Clock, User, MessageSquare, Building2 } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI receptionist. How can I help you today? I can assist with scheduling appointments, answering questions, taking messages, or directing your call.',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const response = generateResponse(input.toLowerCase())
      const assistantMessage: Message = {
        role: 'assistant',
        content: response,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000)
  }

  const generateResponse = (input: string): string => {
    // Simple rule-based responses
    if (input.includes('appointment') || input.includes('schedule') || input.includes('book')) {
      return 'I\'d be happy to help you schedule an appointment. What date and time works best for you? We have availability this week from 9 AM to 5 PM, Monday through Friday.'
    }

    if (input.includes('hours') || input.includes('open') || input.includes('closed')) {
      return 'Our office hours are Monday through Friday, 9:00 AM to 5:00 PM. We\'re closed on weekends and major holidays. Is there anything else I can help you with?'
    }

    if (input.includes('location') || input.includes('address') || input.includes('where')) {
      return 'We\'re located at 123 Business Plaza, Suite 456, Downtown. Free parking is available in the building garage. Would you like directions?'
    }

    if (input.includes('contact') || input.includes('phone') || input.includes('email')) {
      return 'You can reach us at (555) 123-4567 or email us at info@company.com. For urgent matters, please call our main line. How else can I assist you?'
    }

    if (input.includes('price') || input.includes('cost') || input.includes('fee')) {
      return 'Our pricing varies depending on the services you need. I can connect you with someone from our sales team who can provide detailed information. Would you like me to schedule a consultation?'
    }

    if (input.includes('speak') || input.includes('talk') || input.includes('manager') || input.includes('person')) {
      return 'I can transfer you to the appropriate department. Would you like to speak with sales, support, or management? Or I can take a message and have someone call you back.'
    }

    if (input.includes('thank') || input.includes('thanks')) {
      return 'You\'re welcome! Is there anything else I can help you with today?'
    }

    if (input.includes('bye') || input.includes('goodbye')) {
      return 'Thank you for contacting us! Have a wonderful day. Feel free to reach out anytime you need assistance.'
    }

    // Default response
    return 'I understand. Let me help you with that. Could you provide more details about what you need? I can assist with appointments, general inquiries, or connect you with the right department.'
  }

  const quickActions = [
    { icon: Calendar, label: 'Schedule Appointment', message: 'I\'d like to schedule an appointment' },
    { icon: Clock, label: 'Office Hours', message: 'What are your office hours?' },
    { icon: Building2, label: 'Location', message: 'Where are you located?' },
    { icon: Phone, label: 'Contact Info', message: 'How can I contact you?' },
  ]

  return (
    <main className="flex min-h-screen flex-col items-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-4xl h-screen flex flex-col">
        {/* Header */}
        <div className="bg-white shadow-lg rounded-b-2xl p-6 mb-4">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 rounded-full p-3">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">AI Receptionist</h1>
              <p className="text-sm text-gray-600">Always here to help • Available 24/7</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-4 mb-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInput(action.message)
                }}
                className="bg-white hover:bg-indigo-50 transition-colors rounded-lg p-3 shadow-md flex flex-col items-center gap-2 text-sm"
              >
                <action.icon className="w-5 h-5 text-indigo-600" />
                <span className="text-gray-700 text-xs text-center">{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-4">
          {messages.map((message, idx) => (
            <div
              key={idx}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.role === 'user'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-gray-800 shadow-md'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p className={`text-xs mt-1 ${
                  message.role === 'user' ? 'text-indigo-200' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white text-gray-800 shadow-md rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-white shadow-lg rounded-t-2xl">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-600 text-gray-800"
            />
            <button
              onClick={handleSend}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-3 transition-colors shadow-md"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
