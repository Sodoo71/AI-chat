"use client";

import { useState, useEffect } from "react";

interface Character {
  id: string;
  name: string;
  description: string;
  image: string;
  basePrompt: string;
  greetingText: string;
}

interface Message {
  id: string;
  content: string;
  role: string;
  createdAt: string;
}

export default function Chat() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null
  );
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/character")
      .then((res) => res.json())
      .then(setCharacters);
  }, []);

  useEffect(() => {
    if (selectedCharacter) {
      fetch(`/api/character/${selectedCharacter.id}/message`)
        .then((res) => res.json())
        .then(setMessages);
    }
  }, [selectedCharacter]);

  const sendMessage = async () => {
    if (!selectedCharacter || !input.trim()) return;

    setLoading(true);
    await fetch(`/api/character/${selectedCharacter.id}/message`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: input }),
    });
    setInput("");
    // Refetch messages
    const updatedMessages = await fetch(
      `/api/character/${selectedCharacter.id}/message`
    ).then((res) => res.json());
    setMessages(updatedMessages);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* NAVBAR */}
      <nav className="bg-blue-600 text-white px-6 py-4 shadow-md">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex space-x-6 font-semibold">
            <a href="/" className="hover:text-gray-200 transition">
              Chat
            </a>
            <a href="/admin" className="hover:text-gray-200 transition">
              Admin
            </a>
          </div>

          <div className="flex space-x-6 font-medium">
            <a href="/signin" className="hover:text-gray-200 transition">
              Sign In
            </a>
            <a href="/signup" className="hover:text-gray-200 transition">
              Sign Up
            </a>
          </div>
        </div>
      </nav>

      {/* BODY */}
      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        {/* SIDEBAR */}
        <div className="w-1/4 bg-white border-r p-5 overflow-y-auto">
          <h2 className="text-xl font-bold mb-5">Characters</h2>

          {characters.map((character) => (
            <div
              key={character.id}
              className={`p-4 mb-3 rounded-lg cursor-pointer border transition shadow-sm
            ${
              selectedCharacter?.id === character.id
                ? "bg-blue-100 border-blue-300"
                : "bg-white hover:bg-gray-100"
            }`}
              onClick={() => setSelectedCharacter(character)}
            >
              <h3 className="font-semibold text-lg">{character.name}</h3>
              <p className="text-sm text-gray-500">{character.description}</p>
            </div>
          ))}
        </div>

        {/* CHAT AREA */}
        <div className="w-3/4 flex flex-col">
          {selectedCharacter ? (
            <>
              {/* CHARACTER HEADER */}
              <div className="p-5 bg-white border-b shadow-sm">
                <h1 className="text-2xl font-bold">{selectedCharacter.name}</h1>
                <p className="text-gray-600">{selectedCharacter.description}</p>
              </div>

              {/* CHAT MESSAGES */}
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-xs p-3 rounded-xl shadow-sm text-sm ${
                        message.role === "user"
                          ? "bg-blue-500 text-white"
                          : "bg-gray-200 text-gray-800"
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}
              </div>

              {/* INPUT BOX */}
              <div className="p-4 border-t bg-white">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                    className="flex-1 p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Type your message..."
                    disabled={loading}
                  />
                  <button
                    onClick={sendMessage}
                    className="px-5 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Send"}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <p className="text-xl">Select a character to start chatting</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
