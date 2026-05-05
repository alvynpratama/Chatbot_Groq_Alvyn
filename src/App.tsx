import { useState } from "react";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import { sendMessage } from "./services/groqService";
import type { Message } from "./types/Message";
import chatbotConfig from "./config/chatbotConfig";
import Swal from "sweetalert2";
import "./App.css";
 
function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
 
  const handleSend = async (text: string) => {
    const userMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
 
    try {
      const reply = await sendMessage(text, messages);
      const botMessage: Message = { role: "model", content: reply };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Koneksi Terputus",
        text: "Gagal menghubungi server. Silakan periksa jaringan Anda.",
        background: "rgba(20, 0, 0, 0.95)",
        color: "#ffffff",
        confirmButtonColor: "#ff0033",
        backdrop: "rgba(0,0,0,0.8)"
      });
    } finally {
      setIsLoading(false);
    }
  };
 
  const handleClear = () => setMessages([]);
 
  return (
    <div className="main-wrapper">
      {/* --- BACKGROUND ANIMASI JARINGAN SISTEM (BARU) --- */}
      <div className="cyber-network-mesh"></div>
      <div className="cyber-data-nodes"></div>
      <div className="cyber-vignette"></div>

      {/* --- KONTAINER CHAT UTAMA --- */}
      <div className="app">
        <header className="header">
          <h1>{chatbotConfig.botName}</h1>
          <button className="clear-btn" onClick={handleClear}>
            NEW CHAT
          </button>
        </header>
        
        <main className="chat-window">
          <ChatWindow messages={messages} isLoading={isLoading} />
        </main>

        <footer className="chat-input-container">
          <ChatInput onSend={handleSend} isLoading={isLoading} />
        </footer>
      </div>
    </div>
  );
}
 
export default App;