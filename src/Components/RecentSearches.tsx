import React from "react";

export default function RecentSearches({ history, setHistory }) {
  // Remove a single search
  const handleDelete = (index) => {
    const newHistory = history.filter((_, i) => i !== index);
    setHistory(newHistory);
    localStorage.setItem("chatHistory", JSON.stringify(newHistory));
  };

  // Clear all
  const handleClearAll = () => {
    setHistory([]);
    localStorage.removeItem("chatHistory");
  };

  return (
    <div className="px-4 py-2 text-left">
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-lg font-semibold">Recent Searches</h4>
        <button
          onClick={handleClearAll}
          className="text-sm text-red-400 hover:text-red-600"
        >
          Clear All
        </button>
      </div>
      <ul className="space-y-2 max-h-[70vh] overflow-y-auto">
        {history.length === 0 && <p className="text-gray-400">No recent searches</p>}
        {history.map((item, index) => (
          <li key={index} className="flex justify-between items-center">
            <span className="truncate">{item.question}</span>
            <button
              onClick={() => handleDelete(index)}
              className="text-red-400 hover:text-red-600 ml-2"
            >
              x
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}