import React, { useState, useEffect } from "react";
import ChatHistory from "./ChatHistory";

const LOCAL_STORAGE_KEY = "ai-chat-history";

const ChatManager = ({ darkMode }) => {
  const [chats, setChats] = useState([]); // array of chat windows
  const [activeChat, setActiveChat] = useState(0);

  // Load from localStorage on mount
  useEffect(() => {
    const storedChats = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
    if (storedChats && storedChats.length > 0) {
      setChats(storedChats);
    } else {
      // initialize with one empty chat window
      setChats([{ history: [], pendingAnswer: null, currentQuestion: "" }]);
    }
  }, []);

  // Save chats to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(chats));
  }, [chats]);

  // Add new chat window
  const addChat = () => {
    setChats((prev) => [
      ...prev,
      { history: [], pendingAnswer: null, currentQuestion: "" },
    ]);
    setActiveChat(chats.length); // switch to new chat
  };

  // Delete a chat window
  const deleteChat = (index) => {
    const newChats = chats.filter((_, i) => i !== index);
    setChats(newChats);
    if (activeChat >= newChats.length) {
      setActiveChat(newChats.length - 1);
    }
  };

  // Update chat content (history, pendingAnswer, currentQuestion)
  const updateChat = (index, newData) => {
    setChats((prev) =>
      prev.map((chat, i) => (i === index ? { ...chat, ...newData } : chat))
    );
  };

  return (
    <div className="flex h-full">
      {/* Sidebar: list of chats */}
      <div className="w-1/5 bg-zinc-800 text-white p-2 overflow-y-auto">
        <h4 className="mb-2">Chats</h4>
        {chats.map((chat, idx) => (
          <div
            key={idx}
            className={`flex justify-between items-center p-2 mb-2 rounded cursor-pointer ${
              activeChat === idx ? "bg-zinc-700" : "hover:bg-zinc-700"
            }`}
          >
            <span onClick={() => setActiveChat(idx)}>Chat {idx + 1}</span>
            <button
              className="text-red-500 font-bold px-1"
              onClick={() => deleteChat(idx)}
            >
              X
            </button>
          </div>
        ))}
        <button
          className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded"
          onClick={addChat}
        >
          + New Chat
        </button>
      </div>

      {/* Active chat */}
      <div className="w-4/5 p-2">
        {chats[activeChat] && (
          <ChatHistory
            history={chats[activeChat].history}
            pendingAnswer={chats[activeChat].pendingAnswer}
            currentQuestion={chats[activeChat].currentQuestion}
            darkMode={darkMode}
            onUpdate={(newData) => updateChat(activeChat, newData)}
          />
        )}
      </div>
    </div>
  );
};

export default ChatManager;
