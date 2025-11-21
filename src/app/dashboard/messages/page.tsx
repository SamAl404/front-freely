"use client";

import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Send, Paperclip, MoreVertical, Download, Search, MessageCircle } from "lucide-react";
import Link from "next/link";

// Mock data - replace with actual data from your backend
const conversations = [
  {
    id: 1,
    name: "Sarah Chen",
    avatar: "/profile-circle.svg",
    lastMessage: "Here are some initial wireframes...",
    timestamp: "10:45 AM",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    avatar: "/profile-circle.svg",
    lastMessage: "Thanks for the update!",
    timestamp: "Yesterday",
    unread: 0,
    online: false,
  },
  {
    id: 3,
    name: "Emma Davis",
    avatar: "/profile-circle.svg",
    lastMessage: "Could you send me the final files?",
    timestamp: "2 days ago",
    unread: 1,
    online: false,
  },
];

const messages = [
  {
    id: 1,
    senderId: 2,
    senderName: "Client",
    text: "Hi Sarah! I reviewed your portfolio and I'm interested in hiring you for my e-commerce project. Could we discuss the requirements?",
    timestamp: "10:30 AM",
    isOwn: false,
  },
  {
    id: 2,
    senderId: 1,
    senderName: "You",
    text: "Hello! Thank you for reaching out. I'd be happy to discuss your project. Could you share more details about what you have in mind?",
    timestamp: "10:35 AM",
    isOwn: true,
  },
  {
    id: 3,
    senderId: 2,
    senderName: "Client",
    text: "I've attached the project requirements document and some reference designs for your review.",
    timestamp: "10:40 AM",
    isOwn: false,
    attachment: {
      name: "Project_Requirements.pdf",
      size: "2.4 MB",
      type: "pdf",
    },
  },
  {
    id: 4,
    senderId: 1,
    senderName: "You",
    text: "Perfect! I'll review these and get back to you with a detailed proposal by tomorrow. The scope looks exciting!",
    timestamp: "10:45 AM",
    isOwn: true,
  },
  {
    id: 5,
    senderId: 1,
    senderName: "You",
    text: "Here are some initial wireframes based on your requirements. Let me know your thoughts!",
    timestamp: "10:45 AM",
    isOwn: true,
    attachment: {
      name: "Initial_Wireframes.png",
      size: "1.8 MB",
      type: "image",
    },
  },
];

export default function MessagesPage() {
  const [messageInput, setMessageInput] = useState("");
  const [selectedConversation, setSelectedConversation] = useState<typeof conversations[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // TODO: Implement send message functionality
      console.log("Sending:", messageInput);
      setMessageInput("");
    }
  };

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <div className="flex-1 flex">
        {/* Conversations List */}
        <div className={`w-80 border-r border-border bg-card ${selectedConversation ? 'hidden lg:block' : 'block'}`}>
          {/* Conversations Header */}
          <div className="p-4 border-b border-border">
            <h2 className="text-2xl font-bold text-foreground mb-4">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Conversations List */}
          <div className="overflow-y-auto">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation)}
                className={`p-4 border-b border-border cursor-pointer hover:bg-muted/50 transition-colors ${
                  selectedConversation?.id === conversation.id ? 'bg-muted' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={conversation.avatar} />
                      <AvatarFallback>
                        {conversation.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    {conversation.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-600 border-2 border-card rounded-full"></span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-foreground truncate">
                        {conversation.name}
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        {conversation.timestamp}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground truncate">
                        {conversation.lastMessage}
                      </p>
                      {conversation.unread > 0 && (
                        <span className="ml-2 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                          {conversation.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        {selectedConversation ? (
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => setSelectedConversation(null)}
                  className="lg:hidden"
                >
                  <ArrowLeft className="h-5 w-5" />
                </Button>
                <Avatar className="h-10 w-10">
                  <AvatarImage src={selectedConversation.avatar} />
                  <AvatarFallback>
                    {selectedConversation.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="font-semibold text-foreground">
                    {selectedConversation.name}
                  </h2>
                  {selectedConversation.online && (
                    <p className="text-xs text-green-600 flex items-center gap-1">
                      <span className="h-2 w-2 bg-green-600 rounded-full"></span>
                      Online
                    </p>
                  )}
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-5 w-5" />
              </Button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-muted/20">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.isOwn ? "justify-start" : "justify-end"}`}
                >
                  {message.isOwn && (
                    <Avatar className="h-10 w-10">
                      <AvatarImage src="/profile-circle.svg" />
                      <AvatarFallback>SC</AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`flex flex-col ${message.isOwn ? "items-start" : "items-end"} max-w-md`}>
                    <div
                      className={`rounded-2xl px-4 py-3 ${
                        message.isOwn
                          ? "bg-card border border-border"
                          : "bg-green-900 text-white"
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      
                      {message.attachment && (
                        <div className={`mt-3 p-3 rounded-lg flex items-center gap-3 ${
                          message.isOwn ? "bg-muted" : "bg-green-800"
                        }`}>
                          <div className={`h-10 w-10 rounded flex items-center justify-center ${
                            message.isOwn ? "bg-background" : "bg-green-700"
                          }`}>
                            {message.attachment.type === "pdf" ? (
                              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
                                <path d="M14 2v6h6" />
                              </svg>
                            ) : (
                              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                <rect x="3" y="3" width="18" height="18" rx="2" />
                                <circle cx="8.5" cy="8.5" r="1.5" />
                                <path d="m21 15-5-5L5 21" />
                              </svg>
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{message.attachment.name}</p>
                            <p className="text-xs opacity-70">{message.attachment.size}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className={message.isOwn ? "" : "text-white hover:bg-green-700"}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground mt-1">
                      {message.timestamp}
                    </span>
                  </div>
                  {!message.isOwn && (
                    <Avatar className="h-10 w-10">
                      <AvatarImage src="/profile-circle.svg" />
                      <AvatarFallback>CL</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="bg-card border-t border-border p-4">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Paperclip className="h-5 w-5" />
                </Button>
                <Input
                  type="text"
                  placeholder="Type your message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      handleSendMessage();
                    }
                  }}
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  className="bg-green-700 hover:bg-green-800"
                  size="icon"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Press Enter to send • Shift + enter for new line
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-muted/20">
            <div className="text-center">
              <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Select a conversation
              </h3>
              <p className="text-muted-foreground">
                Choose a conversation from the list to start messaging
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
