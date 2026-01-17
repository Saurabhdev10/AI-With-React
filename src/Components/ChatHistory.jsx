import React, { useEffect, useRef, memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { okaidia } from "react-syntax-highlighter/dist/esm/styles/prism";

const ChatHistory = memo(
  ({ history, pendingAnswer, currentQuestion, darkMode }) => {
    const containerRef = useRef(null);

    useEffect(() => {
      if (containerRef.current) {
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
      }
    }, [history, pendingAnswer]);

    // Render Markdown with code highlighting
    const renderMarkdown = (text) => (
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || "");
            return !inline && match ? (
              <SyntaxHighlighter
                style={okaidia}
                language={match[1]}
                PreTag="div"
                {...props}
              >
                {String(children).replace(/\n$/, "")}
              </SyntaxHighlighter>
            ) : (
              <code
                className="bg-gray-800 text-yellow-400 px-1 rounded"
                {...props}
              >
                {children}
              </code>
            );
          },
          table({ children }) {
            return (
              <table className="table-auto border border-gray-400 my-2">
                {children}
              </table>
            );
          },
          th({ children }) {
            return (
              <th className="border border-gray-400 px-3 py-1 bg-gray-700 text-white">
                {children}
              </th>
            );
          },
          td({ children }) {
            return (
              <td className="border border-gray-400 px-3 py-1">{children}</td>
            );
          },
        }}
      >
        {text}
      </ReactMarkdown>
    );

    return (
      <div
        ref={containerRef}
        className="container h-110 mb-6 overflow-y-auto p-2 border border-zinc-700 rounded"
      >
        {history.map((item, index) => (
          <div key={index} className="mb-4 text-left">
            <p className="font-semibold text-yellow-400">Q: {item.question}</p>
            <div
              className={`ml-4 ${
                darkMode === "dark" ? "text-white" : "text-black"
              }`}
            >
              {renderMarkdown(item.answer)}
            </div>
          </div>
        ))}

        {pendingAnswer !== null && (
          <div className="mb-4 text-left">
            <p className="font-semibold text-yellow-400">
              Q: {currentQuestion}
            </p>
            <div
              className={`ml-4 ${
                darkMode === "dark" ? "text-white" : "text-black"
              }`}
            >
              {pendingAnswer === ""
                ? "Loading..."
                : renderMarkdown(pendingAnswer)}
            </div>
          </div>
        )}
      </div>
    );
  }
);

export default ChatHistory;
