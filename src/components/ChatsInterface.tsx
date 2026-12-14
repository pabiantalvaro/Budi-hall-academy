/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { ChatContact, ChatMessage } from '../types';
import { Send, Search, ArrowLeft, ShieldAlert, Circle, MessageSquare, BadgeAlert } from 'lucide-react';

// ==========================================
// SECTION: CHATS INTERFACE COMPONENT
// Purpose: Implements an interactive live school messenger.
// Features: Active contact switching, instant message sending,
// and automated mock AI replies based on student advisor or classmate roles.
// ==========================================

interface ChatsInterfaceProps {
  contacts: ChatContact[];
  chatHistories: Record<string, ChatMessage[]>;
  selectedContactId: string;
  onSelectContact: (id: string) => void;
  onSendMessage: (contactId: string, text: string, sender: 'me' | 'other') => void;
  onClose: () => void;
}

export default function ChatsInterface({
  contacts,
  chatHistories,
  selectedContactId,
  onSelectContact,
  onSendMessage,
  onClose
}: ChatsInterfaceProps) {
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messageEndRef = useRef<HTMLDivElement>(null);

  const activeContact = contacts.find(c => c.id === selectedContactId) || contacts[0];
  const activeHistory = chatHistories[activeContact.id] || [];

  // Scroll to bottom on new message
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeHistory]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // Send my message
    const msgText = inputText.trim();
    onSendMessage(activeContact.id, msgText, 'me');
    setInputText('');
  };

  const filteredContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="chats-interface" class="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden w-full h-[calc(100vh-140px)] animate-fade-in">

      {/* Left Sidebar: Contact list */}
      <div class="lg:col-span-4 border-r border-slate-100 flex flex-col h-full overflow-hidden bg-slate-50/75">

        {/* Contact Header */}
        <div class="p-5 border-b border-slate-100 flex items-center justify-between bg-white">
          <h3 class="font-black text-xl text-slate-800 flex items-center gap-2">
            <i class="fa-solid fa-comments text-brand-darkTeal"></i> Chats
          </h3>
          <button
            onClick={onClose}
            class="p-2.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-all active:scale-95 flex items-center gap-1 font-bold text-xs"
            title="Back to Social Hub"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Hub</span>
          </button>
        </div>

        {/* Contact Search bar */}
        <div class="p-3 bg-white border-b border-slate-100">
          <div class="relative flex items-center bg-slate-100 rounded-xl px-3 py-2 text-slate-400">
            <Search className="w-4 h-4 mr-2" />
            <input
              type="text"
              placeholder="Search chat or circles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              class="bg-transparent border-none text-xs w-full text-slate-800 placeholder-slate-400 focus:outline-none font-medium"
            />
          </div>
        </div>

        {/* Contacts Scroll Container */}
        <div class="flex-1 overflow-y-auto p-2 space-y-1.5">
          {filteredContacts.map(contact => {
            const isSelected = contact.id === activeContact.id;
            const history = chatHistories[contact.id] || [];
            const lastMsg = history.length > 0 ? history[history.length - 1].text : contact.lastMessage;

            return (
              <button
                key={contact.id}
                onClick={() => onSelectContact(contact.id)}
                class={`w-full text-left p-3 rounded-2xl cursor-pointer flex items-center gap-3.5 transition-all duration-150 active:scale-99 ${isSelected
                  ? 'bg-brand-darkTeal text-white shadow-md shadow-teal-700/15'
                  : 'hover:bg-slate-150/80 hover:bg-slate-200/40 text-slate-700'
                  }`}
              >
                {/* Avatar with Status indicator */}
                <div class="relative flex-shrink-0">
                  <img
                    src={contact.avatar}
                    alt={contact.name}
                    class="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/100/137882/ffffff?text=${contact.name.charAt(0)}`;
                    }}
                  />
                  {contact.online && (
                    <span class="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                  )}
                </div>

                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between">
                    <h4 class={`font-extrabold text-sm tracking-tight ${isSelected ? 'text-white' : 'text-slate-800'}`}>
                      {contact.name}
                    </h4>
                    <span class={`text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.2 rounded ${isSelected ? 'bg-white/20 text-teal-100' : 'bg-slate-200/50 text-slate-500'
                      }`}>
                      {contact.role}
                    </span>
                  </div>
                  <p class={`text-xs mt-1 truncate font-medium ${isSelected ? 'text-teal-50' : 'text-slate-500'}`}>
                    {lastMsg}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Side: Message panel canvas */}
      <div class="lg:col-span-8 flex flex-col h-full overflow-hidden bg-[#8C8C8C] relative">

        {/* Chat Subheader inside panel */}
        <div class="bg-white/95 backdrop-blur-md p-4 flex items-center justify-between border-b border-slate-200/60 shadow-sm relative z-10">
          <div class="flex items-center gap-3">
            <div class="relative">
              <img
                src={activeContact.avatar}
                alt={activeContact.name}
                class="w-10 h-10 rounded-full object-cover border border-slate-200"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://placehold.co/100/137882/ffffff?text=${activeContact.name.charAt(0)}`;
                }}
              />
              {activeContact.online && (
                <span class="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
              )}
            </div>
            <div>
              <h4 class="font-extrabold text-slate-800 text-sm leading-tight">{activeContact.name}</h4>
              <p class="text-slate-400 text-xs font-semibold mt-0.5">
                {activeContact.online ? 'Online' : 'Offline'} • {activeContact.role}
              </p>
            </div>
          </div>
        </div>

        {/* Message stream area */}
        <div class="flex-1 overflow-y-auto p-6 space-y-4">

          {/* Top safety reminder */}
          <div class="flex justify-center mb-4">
            <span class="bg-black/25 text-white backdrop-blur-sm text-[10px] font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-brand-accentYellow" />
              Chat is moderated by portal homeroom advisors. Keep interaction friendly!
            </span>
          </div>

          {activeHistory.map((message) => {
            const isMe = message.sender === 'me';
            return (
              <div
                key={message.id}
                class={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                <div class={`max-w-[75%] rounded-2xl px-4 py-2.5 shadow-sm space-y-1 ${isMe
                  ? 'bg-brand-darkTeal text-white rounded-tr-none'
                  : 'bg-white text-slate-800 rounded-tl-none border border-slate-200'
                  }`}>
                  <p class="text-xs md:text-sm font-medium leading-relaxed break-words">{message.text}</p>
                  <p class={`text-[9px] text-right ${isMe ? 'text-teal-200' : 'text-slate-400'} font-bold`}>
                    {message.timestamp}
                  </p>
                </div>
              </div>
            );
          })}
          <div ref={messageEndRef} />
        </div>

        {/* Text Input area (Stuck to bottom) */}
        <form onSubmit={handleSend} class="p-4 bg-white/95 backdrop-blur-sm border-t border-slate-200/80 flex items-center gap-3 relative z-10">
          <input
            type="text"
            placeholder={`Reply to ${activeContact.name}...`}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            class="flex-1 bg-slate-100 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-brand-darkTeal focus:bg-white font-medium text-slate-800"
          />
          <button
            type="submit"
            class="bg-brand-darkTeal hover:bg-teal-700 text-white p-3 rounded-2xl transition-all duration-200 active:scale-95 shadow-md shadow-teal-700/10 flex items-center justify-center"
            title="Send Message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
}
