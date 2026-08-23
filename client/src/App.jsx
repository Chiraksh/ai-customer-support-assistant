import { useState } from "react";
import "./App.css";
import pixelAgent from "./assets/pixel-agent.png";

function App() {
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState(null);

  const handleStartChat = (event) => {
    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    setName(name.trim());
    setStarted(true);
  };

  const handleSendMessage = async (event) => {
    event.preventDefault();

    if (!message.trim() || loading) {
      return;
    }

    const userMessage = message.trim();

    setMessages((previousMessages) => [
      ...previousMessages,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("https://ai-customer-support-assistant-92sz.onrender.com/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          conversationId,
          message: userMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      if (!conversationId) {
        setConversationId(data.data.conversationId);
      }

      setMessages((previousMessages) => [
        ...previousMessages,
        {
          role: "assistant",
          content: data.data.response,
        },
      ]);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((previousMessages) => [
        ...previousMessages,
        {
          role: "assistant",
          content:
            "Sorry, I couldn't process your request. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!started) {
    return (
      <div className="app">
        <main className="welcome-screen">
          <div className="welcome-card">
            <div className="brand-icon"><img src={pixelAgent} alt="AI support assistant" /></div>

            <p className="eyebrow">CYVIGILANT • CUSTOMER SUPPORT</p>

            <h1>How can we help?</h1>

            <p className="welcome-text">
              Get quick and helpful answers from your AI support assistant.
            </p>

            <form onSubmit={handleStartChat} className="name-form">
              <label htmlFor="name">Your name</label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                autoComplete="name"
              />

              <button type="submit">Start conversation</button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <main className="chat-app">
        <header className="chat-header">
          <div className="brand">
            <div className="brand-icon small"><img src={pixelAgent} alt="AI support assistant" /></div>

            <div>
              <h1>CYVIGILANT</h1>

              <span>
                <i className="online-dot"></i>
                AI CUSTOMER SUPPORT
              </span>
            </div>
          </div>
        </header>

        <section className="chat-body">
          {messages.length === 0 && (
            <div className="chat-welcome">
              <div className="welcome-avatar"><img src={pixelAgent} alt="AI support assistant" /></div>

              <h2>Hello, {name} 👋</h2>

              <p>
                I'm here to help with your questions. What can I assist you
                with today?
              </p>
            </div>
          )}

          <div className="messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message-row ${
                  msg.role === "user" ? "user-row" : "assistant-row"
                }`}
              >
                <div
                  className={`message-bubble ${
                    msg.role === "user"
                      ? "user-bubble"
                      : "assistant-bubble"
                  }`}
                >
                  <span className="message-label">
                    {msg.role === "user" ? "You" : "Assistant"}
                  </span>

                  <p>{msg.content}</p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="message-row assistant-row">
                <div className="message-bubble assistant-bubble typing">
                  <span className="message-label">Assistant</span>

                  <div className="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <form className="message-form" onSubmit={handleSendMessage}>
          <input
            type="text"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Type your message..."
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !message.trim()}
            aria-label="Send message"
          >
            Send
          </button>
        </form>
      </main>
    </div>
  );
}

export default App;