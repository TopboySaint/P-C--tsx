import { useEffect, useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    if (input.trim() === "") {
      setResult("");
      return;
    }
    const cleanedInput = input.toLowerCase().replace(/[^a-z0-9]/g, "");
    const palindrome = cleanedInput.split("").reverse().join("");
    if (cleanedInput === palindrome) {
      setResult("This is a palindrome!");
    } else {
      setResult("This is not a palindrome.");
    }
  }, [input]);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Palindrome Checker
          </h1>
          <div className="space-y-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter a word or phrase"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
            />
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 transform hover:scale-105">
              Check Palindrome
            </button>
          </div>
          {result && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border-l-4 border-indigo-500">
              <p className="text-gray-700 font-medium">{result}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
