import React from "react";
import "./App.css";
import { useState } from "react";
import { InferenceClient } from "@huggingface/inference";
import Answer from "./Components/answer";
import Footer from "./Components/Footer";
import Loader from "./Components/Loader";
import ChatHistory from "./Components/ChatHistory";
import RecentSearches from "./Components/RecentSearches";

function App() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]); // previous messages
  const [pendingAnswer, setPendingAnswer] = useState(null); // answer being generated

  const client = new InferenceClient(import.meta.env.VITE_HF_TOKEN);

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    if (!question.trim()) return;

    try {
      setPendingAnswer(""); // start loading the new answer
      setLoading(true);

      const chatCompletion = await client.chatCompletion({
        model: "meta-llama/Llama-3.1-8B-Instruct:novita",
        messages: [{ role: "user", content: question }],
      });
      setQuestion("");
      const generatedAnswer = chatCompletion.choices[0].message.content;

      // Add new Q&A to history
      setHistory((prev) => [...prev, { question, answer: generatedAnswer }]);

      // Clear pendingAnswer
      setPendingAnswer(null);
    } catch (err) {
      console.error(err);
      setPendingAnswer("Error generating response");
    } finally {
      setLoading(false);
    }
  };
  // Load history from localStorage
  React.useEffect(() => {
    const storedHistory = localStorage.getItem("chatHistory");
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  // Save history to localStorage whenever it updates
  React.useEffect(() => {
    localStorage.setItem("chatHistory", JSON.stringify(history));
  }, [history]);

  ///dark mode and light mode toggle and recent searches can be added later
  const [darkMode, setDarkMode] = useState("dark");
  React.useEffect(() => {
    document.body.className = darkMode === "dark" ? "bg-zinc-900" : "bg-white";
    console.log("Dark mode is", darkMode);
  }, [darkMode]);
  return (
    <div className={darkMode === "dark" ? "dark" : "light"}>
      <div className="grid grid-cols-5 h-screen text-center">
        <div className="col-span-1 bg-zinc-800 text-white">
          <div className="flex justify-between items-center px-4">
            <select
              onChange={(event) => setDarkMode(event.target.value)}
              className="text-white bg-zinc-800"
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
            {/* // here we have add chat history section */}
            <h4>Recent Searches</h4>
          </div>
          <RecentSearches history={history} setHistory={setHistory} />
        </div>

        <div className="col-span-4 text-white p-4">
          <h1 className="mb-2 text-3xl bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-400 font-bold">
            Hello User, Welcome to AI Chatbot
          </h1>
          <div className="container h-110 mb-6">
            <ChatHistory
              history={history}
              pendingAnswer={pendingAnswer}
              currentQuestion={question}
              darkMode={darkMode}
            />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="bg-zinc-800 w-1/2 m-auto rounded-4xl border border-zinc-700 p-4 flex"
          >
            <textarea
              placeholder="Ask me anything... (Shift+Enter for new line)"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full p-3 outline-none bg-transparent text-white"
              onKeyDown={handleKeyDown}
            />
            <button
              type="submit"
              disabled={loading}
              className={`ml-2 w-24 h-12 rounded font-semibold
              ${
                loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }
            `}
            >
              {loading ? "..." : "Ask"}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
