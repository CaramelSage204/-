import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Chat, ChatMessage, TherapyNote, UserProfile } from '../../types';
import { ArrowLeft, Send, FileText, Plus, MessageSquare, Clipboard, Calendar, Clock } from 'lucide-react';

interface ChatPageProps {
  onBack: () => void;
  chats: Chat[];
  onUpdateChats: (updatedChats: Chat[]) => void;
  user: UserProfile;
}

export default function ChatPage({ onBack, chats, onUpdateChats, user }: ChatPageProps) {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [chatSubTab, setChatSubTab] = useState<'chat' | 'notes'>('chat');
  const [messageText, setMessageText] = useState('');
  
  // Notes form states
  const [noteTitle, setNoteTitle] = useState('');
  const [noteText, setNoteText] = useState('');

  const visibleChats = chats.filter(c => {
    if (!user) return true;
    const isOwnContact = c.contactName.toLowerCase() === `${user.name} ${user.surname}`.toLowerCase() || 
                         c.contactName.toLowerCase() === user.name.toLowerCase();
    return !isOwnContact;
  });

  const activeChat = chats.find(c => c.id === selectedChatId);
  const isPsychologist = user.role === 'Psycholog' || user.role === 'Student';

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() || !selectedChatId || !activeChat) return;

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...activeChat.messages, newMessage];
    
    const updatedChats = chats.map(c => {
      if (c.id === selectedChatId) {
        return {
          ...c,
          messages: updatedMessages,
          lastMessage: messageText,
          timestamp: 'Teraz'
        };
      }
      return c;
    });

    onUpdateChats(updatedChats);
    setMessageText('');

    // Simulate psychologist answering back dynamically to show high quality messaging!
    setTimeout(() => {
      const replyMessage: ChatMessage = {
        id: `msg-reply-${Date.now()}`,
        senderId: 'other',
        text: `Dziękuję za wiadomość. Twoje zgłoszenie jest dla mnie bardzo ważne. Przeanalizuję to na naszym spotkaniu.`,
        timestamp: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
      };

      const replyChats = chats.map(c => {
        if (c.id === selectedChatId) {
          return {
            ...c,
            messages: [...updatedMessages, replyMessage],
            lastMessage: replyMessage.text,
            timestamp: 'Teraz'
          };
        }
        return c;
      });
      onUpdateChats(replyChats);
    }, 2000);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteText.trim() || !selectedChatId || !activeChat) return;

    const newNote: TherapyNote = {
      id: `note-${Date.now()}`,
      title: noteTitle,
      text: noteText,
      date: new Date().toLocaleDateString('pl-PL')
    };

    const updatedChats = chats.map(c => {
      if (c.id === selectedChatId) {
        return {
          ...c,
          notes: [newNote, ...c.notes]
        };
      }
      return c;
    });

    onUpdateChats(updatedChats);
    setNoteTitle('');
    setNoteText('');
  };

  return (
    <div className="flex flex-col h-full bg-brand-bg text-brand-text max-w-md mx-auto relative font-sans">
      
      {/* VIEW: Chat List */}
      {!selectedChatId ? (
        <>
          {/* Header */}
          <div className="flex items-center px-6 py-5 border-b border-brand-border bg-brand-bg/80 backdrop-blur-md sticky top-0 z-10">
            <button 
              id="chats_back_btn"
              onClick={onBack}
              className="p-2 -ml-2 rounded-full hover:bg-brand-card text-brand-text transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="ml-3 font-display font-bold text-lg text-brand-text">Moje Czaty pomocowe</h1>
          </div>

          {/* List area */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 pb-20">
            {visibleChats.length === 0 ? (
              <div className="rounded-2xl border border-brand-border border-dashed p-10 text-center space-y-3">
                <div className="flex justify-center text-brand-text-muted/30">
                  <MessageSquare className="w-10 h-10" />
                </div>
                <p className="text-xs text-brand-text-muted">Brak aktywne czatów.</p>
              </div>
            ) : (
              visibleChats.map((c) => (
                <button
                  id={`chat_item_${c.id}`}
                  key={c.id}
                  onClick={() => {
                    setSelectedChatId(c.id);
                    setChatSubTab('chat');
                  }}
                  className="w-full text-left p-4 bg-brand-card border border-brand-border rounded-2xl flex items-start space-x-3.5 hover:border-brand-accent/50 transition-all cursor-pointer"
                >
                  {/* Contact Avatar */}
                  <div className="w-11 h-11 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent font-display font-bold text-base flex items-center justify-center shrink-0 shadow-sm">
                    {c.avatarLetter}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-xs text-brand-text truncate pr-2">{c.contactName}</h3>
                      <span className="text-[10px] text-brand-text-muted/60 font-mono whitespace-nowrap">{c.timestamp}</span>
                    </div>
                    <p className="text-xs text-brand-text-muted truncate leading-relaxed">
                      {c.lastMessage}
                    </p>
                    <span className="text-[9px] uppercase font-mono font-bold text-brand-accent/80 tracking-wider">
                      {c.contactRole}
                    </span>
                  </div>
                </button>
              ))
            )}
          </div>
        </>
      ) : (
        /* VIEW: Inside Specific Chat */
        <div className="flex flex-col h-full bg-brand-bg relative">
          
          {/* Active Chat Header */}
          <div className="flex items-center px-4 py-3.5 border-b border-brand-border bg-brand-bg/90 backdrop-blur-md sticky top-0 z-10 shrink-0">
            <button 
              id="back_to_chats_list_btn"
              onClick={() => setSelectedChatId(null)}
              className="p-1.5 rounded-full hover:bg-brand-card text-brand-text transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="ml-2.5 flex-1 min-w-0">
              <div className="flex items-center space-x-1.5">
                <h2 className="font-bold text-xs text-brand-text truncate">{activeChat.contactName}</h2>
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              </div>
              <p className="text-[10px] text-brand-accent font-semibold uppercase tracking-wider">{activeChat.contactRole}</p>
            </div>

            {/* SUB-TABS: "Rozmowa" / "ZAMETKI (Notatki)" */}
            <div className="flex bg-brand-card border border-brand-border p-1 rounded-xl shrink-0">
              <button
                id="subtab_chat"
                onClick={() => setChatSubTab('chat')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-display transition-all cursor-pointer ${
                  chatSubTab === 'chat'
                    ? 'bg-brand-accent text-brand-dark shadow-sm'
                    : 'text-brand-text-muted hover:text-brand-text'
                }`}
              >
                Rozmowa
              </button>
              <button
                id="subtab_notes"
                onClick={() => setChatSubTab('notes')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-display transition-all flex items-center space-x-1 cursor-pointer ${
                  chatSubTab === 'notes'
                    ? 'bg-brand-accent text-brand-dark shadow-sm'
                    : 'text-brand-text-muted hover:text-brand-text'
                }`}
              >
                <span>ZAMETKI</span>
                <span className="text-[9px] bg-brand-border text-brand-text px-1 rounded font-bold">{activeChat.notes.length}</span>
              </button>
            </div>
          </div>

          {/* Sub-tab view 1: Conversation Messages */}
          {chatSubTab === 'chat' && (
            <div className="flex-1 flex flex-col justify-between overflow-hidden">
              {/* Message scroll list */}
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                {activeChat.messages.map((msg) => {
                  const isMe = msg.senderId === 'user';
                  return (
                    <div 
                      key={msg.id}
                      className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[80%] p-3.5 rounded-2xl text-xs space-y-1 ${
                        isMe 
                          ? 'bg-brand-accent text-brand-dark font-medium rounded-tr-none shadow-md' 
                          : 'bg-brand-card border border-brand-border text-brand-text rounded-tl-none'
                      }`}>
                        <p className="leading-relaxed">{msg.text}</p>
                        <span className={`text-[9px] block text-right font-mono ${
                          isMe ? 'text-brand-dark/60' : 'text-brand-text-muted/50'
                        }`}>
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chat Send Input Box */}
              <form 
                onSubmit={handleSendMessage}
                className="p-4 border-t border-brand-border bg-brand-bg shrink-0 flex items-center space-x-2 pb-6"
              >
                <input
                  id="chat_message_input"
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Wpisz wiadomość..."
                  className="flex-grow p-3.5 bg-brand-card border border-brand-border rounded-xl text-brand-text text-xs focus:border-brand-accent focus:outline-none placeholder:text-brand-text-muted/40"
                  required
                />
                <button
                  id="send_message_btn"
                  type="submit"
                  className="p-3.5 rounded-xl bg-brand-accent text-brand-dark hover:bg-brand-accent-hover transition-all active:scale-95 cursor-pointer"
                >
                  <Send className="w-4.5 h-4.5 stroke-[2.5]" />
                </button>
              </form>
            </div>
          )}

          {/* Sub-tab view 2: ZAMETKI (Therapeutic Notes) */}
          {chatSubTab === 'notes' && (
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 pb-10">
              
              {/* Psychologist creates a note */}
              {isPsychologist ? (
                <div className="bg-brand-card border border-brand-border rounded-2xl p-4.5 space-y-4 shadow-md shrink-0">
                  <div className="flex items-center space-x-2 text-brand-accent">
                    <Clipboard className="w-4.5 h-4.5" />
                    <h3 className="font-display font-bold text-xs uppercase tracking-wider">Dodaj Nową Notatkę Sesji</h3>
                  </div>

                  <form onSubmit={handleAddNote} className="space-y-3">
                    <input
                      id="note_title_input"
                      type="text"
                      value={noteTitle}
                      onChange={(e) => setNoteTitle(e.target.value)}
                      placeholder="Tytuł notatki (np. Sesja 2: Radzenie sobie z lękiem)"
                      className="w-full p-3 bg-brand-bg border border-brand-border rounded-xl text-brand-text text-xs focus:border-brand-accent focus:outline-none placeholder:text-brand-text-muted/40"
                      required
                    />

                    <textarea
                      id="note_text_input"
                      rows={3}
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      placeholder="Wpisz treść notatek terapeutycznych, zalecenia domowe, spostrzeżenia..."
                      className="w-full p-3 bg-brand-bg border border-brand-border rounded-xl text-brand-text text-xs focus:border-brand-accent focus:outline-none resize-none placeholder:text-brand-text-muted/40"
                      required
                    />

                    <button
                      id="submit_note_btn"
                      type="submit"
                      className="w-full py-2.5 px-4 rounded-xl bg-brand-accent text-brand-dark font-display font-bold text-xs hover:bg-brand-accent-hover transition-all flex items-center justify-center space-x-1.5"
                    >
                      <Plus className="w-4.5 h-4.5 stroke-[3]" />
                      <span>Dodaj Notatkę</span>
                    </button>
                  </form>
                </div>
              ) : (
                /* Patient message about notes confidentiality */
                <div className="p-4 bg-brand-card/40 border border-brand-border rounded-2xl flex items-start space-x-3 text-xs leading-relaxed">
                  <span className="text-xl">🔒</span>
                  <div className="space-y-1">
                    <h4 className="font-bold text-brand-text">Poufne Notatki Terapeutyczne</h4>
                    <p className="text-brand-text-muted">
                      Ta sekcja jest przeznaczona dla Twojego specjalisty. Zapisuje tu on notatki, diagnozy i ćwiczenia z sesji. Gwarantuje to najwyższą skuteczność Twojej indywidualnej terapii.
                    </p>
                  </div>
                </div>
              )}

              {/* Notes list */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono font-bold tracking-wider text-brand-text-muted uppercase pl-1">
                  Zapisane Notatki ({activeChat.notes.length})
                </h4>

                {activeChat.notes.length === 0 ? (
                  <div className="p-6 rounded-xl border border-brand-border border-dashed text-center text-xs text-brand-text-muted italic">
                    Brak zapisanych notatek dla tego pacjenta.
                  </div>
                ) : (
                  activeChat.notes.map((note) => (
                    <div 
                      key={note.id}
                      className="p-4 bg-brand-card/30 border border-brand-border rounded-xl space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between border-b border-brand-border/30 pb-1.5">
                        <span className="font-bold text-brand-text">{note.title}</span>
                        <span className="text-[10px] text-brand-text-muted/60 font-mono flex items-center space-x-1">
                          <Calendar className="w-3 h-3 text-brand-accent" />
                          <span>{note.date}</span>
                        </span>
                      </div>
                      <p className="text-brand-text-muted leading-relaxed whitespace-pre-wrap font-sans">
                        {note.text}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
