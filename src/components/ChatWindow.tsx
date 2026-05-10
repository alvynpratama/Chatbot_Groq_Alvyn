import { useEffect, useRef } from "react"; 
import type { Message } from "../types/Message"; 
import chatbotConfig from "../config/chatbotConfig"; 
  
interface ChatWindowProps { 
  messages: Message[]; 
  isLoading: boolean; 
} 
  
function ChatWindow({ messages, isLoading }: ChatWindowProps) { 
  const bottomRef = useRef<HTMLDivElement>(null); 
  
  useEffect(() => { 
    bottomRef.current?.scrollIntoView({ behavior: "smooth" }); 
  }, [messages]); 
  
  return ( 
    <div className="chat-window"> 
      {/* Pesan Selamat Datang (Tanpa Nama Bot) */}
      {messages.length === 0 && ( 
        <div className="message model welcome"> 
          <p>{chatbotConfig.welcomeMessage}</p> 
        </div> 
      )} 
      
      {/* Riwayat Chat (Tanpa Nama Anda/Bot) */}
      {messages.map((msg, i) => ( 
        <div key={i} className={`message ${msg.role}`}> 
          <p>{msg.content}</p> 
        </div> 
      ))} 
      
      {/* Indikator Mengetik (Tanpa Nama Bot) */}
      {isLoading && ( 
        <div className="message model"> 
          <p>Sedang mengetik...</p> 
        </div> 
      )} 
      <div ref={bottomRef} /> 
    </div> 
  ); 
} 
  
export default ChatWindow;