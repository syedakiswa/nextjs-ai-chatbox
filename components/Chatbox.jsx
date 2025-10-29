"use client";
import React, { useState, useEffect, useRef } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";

export default function Chatbox() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);


  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, loading]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const newChat = [...chat, { sender: "user", text: message }];
    setChat(newChat);
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: message,
        }),
      });

      const data = await res.json();

      setChat((prev) => [...prev, { sender: "ai", text: data.output }]);
    } catch (error) {
      console.log("Error sending message:", error);
      setChat((prev) => [
        ...prev,
        { sender: "ai", text: "⚠️ Error: Unable to get response" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-between h-screen bg-[#0d0d0d] text-white">
     
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {chat.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm ${
                msg.sender === "user"
                  ? "bg-purple-600 text-white rounded-br-none"
                  : "bg-gray-800 text-gray-100 rounded-bl-none"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

   
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-800 text-gray-400 px-4 py-2 rounded-2xl text-sm animate-pulse">
              Typing...
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      <div className="flex justify-center w-full">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center fixed bottom-8 left-1/2 transform -translate-x-1/2 border border-gray-700 rounded-full px-4 py-2 w-[60%] max-w-2xl bg-[#1a1a1a]"
        >
          <input
            type="file"
            id="fileupload"
            name="fileupload"
            className="hidden"
          />
          <label
            htmlFor="fileupload"
            title="Upload File"
            className="cursor-pointer"
          >
            <FaCloudUploadAlt className="text-3xl text-purple-600 hover:text-purple-500 transition-all mr-3" />
          </label>

          <input
            onChange={(e) => setMessage(e.target.value)}
            value={message}
            type="text"
            id="text"
            className="flex-1 outline-none text-white bg-none bg-transparent placeholder-gray-400"
            placeholder="Type your prompt here..."
          />

          <button
            type="submit"
            className="ml-3 cursor-pointer bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-full"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
