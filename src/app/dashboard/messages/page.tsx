'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { MessageSquare, Send, Search } from 'lucide-react'

// Mock data
const mockConversations = [
  {
    id: '1',
    user: {
      name: 'Mike Chen',
      avatar: '/placeholder-avatar.jpg',
      team: 'Thunder Swim Team'
    },
    lastMessage: 'Great swim at the meet yesterday!',
    timestamp: '2 hours ago',
    unreadCount: 2,
    isOnline: true
  },
  {
    id: '2',
    user: {
      name: 'Emma Davis',
      avatar: '/placeholder-avatar.jpg',
      team: 'Aqua Sharks'
    },
    lastMessage: 'Thanks for the training tips!',
    timestamp: '1 day ago',
    unreadCount: 0,
    isOnline: false
  },
  {
    id: '3',
    user: {
      name: 'Alex Rodriguez',
      avatar: '/placeholder-avatar.jpg',
      team: 'Golden State Dolphins'
    },
    lastMessage: 'See you at practice tomorrow',
    timestamp: '3 days ago',
    unreadCount: 1,
    isOnline: true
  }
]

const mockMessages = [
  {
    id: '1',
    senderId: '1',
    content: 'Hey! How did your 100 Free go today?',
    timestamp: '2 hours ago',
    isOwn: false
  },
  {
    id: '2',
    senderId: 'current',
    content: 'It went really well! I dropped 0.5 seconds off my best time.',
    timestamp: '2 hours ago',
    isOwn: true
  },
  {
    id: '3',
    senderId: '1',
    content: 'That\'s amazing! Great swim at the meet yesterday!',
    timestamp: '2 hours ago',
    isOwn: false
  }
]

export default function MessagesPage() {
  const [conversations] = useState(mockConversations)
  const [selectedConversation, setSelectedConversation] = useState('1')
  const [messages] = useState(mockMessages)
  const [newMessage, setNewMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const selectedConv = conversations.find(c => c.id === selectedConversation)

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (newMessage.trim()) {
      // In a real app, this would send the message via API
      console.log('Sending message:', newMessage)
      setNewMessage('')
    }
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-600">Connect with teammates and coaches</p>
        </div>
      </div>

      <div className="flex-1 flex border rounded-lg bg-white">
        {/* Conversations List */}
        <div className="w-1/3 border-r flex flex-col">
          {/* Search */}
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${
                  selectedConversation === conversation.id ? 'bg-blue-50' : ''
                }`}
                onClick={() => setSelectedConversation(conversation.id)}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={conversation.user.avatar} alt={conversation.user.name} />
                      <AvatarFallback>{conversation.user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    {conversation.isOnline && (
                      <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {conversation.user.name}
                      </p>
                      <p className="text-xs text-gray-500">{conversation.timestamp}</p>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                    <p className="text-xs text-gray-500">{conversation.user.team}</p>
                  </div>
                  {conversation.unreadCount > 0 && (
                    <Badge variant="secondary" className="bg-blue-600 text-white">
                      {conversation.unreadCount}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedConv ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b bg-gray-50">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={selectedConv.user.avatar} alt={selectedConv.user.name} />
                    <AvatarFallback>{selectedConv.user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{selectedConv.user.name}</p>
                    <p className="text-xs text-gray-500">{selectedConv.user.team}</p>
                  </div>
                  {selectedConv.isOnline && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Online
                    </Badge>
                  )}
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.isOwn
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.isOwn ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t">
                <form onSubmit={handleSendMessage} className="flex space-x-2">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit" size="sm">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
