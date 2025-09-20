import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMicrophone,
  faArrowAltCircleUp,
  faBars,
  faArrowUpRightFromSquare,
  faShareNodes,
} from "@fortawesome/free-solid-svg-icons";
import bot1 from "../assets/bot1.webp";
import bot2 from "../assets/bot2.webp";

const Chat = () => {
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

   useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  useEffect(() => {
    const speechRecognition =
      window.speechRecognition || window.webkitSpeechRecognition;

    if (speechRecognition) {
      const recognition = new speechRecognition();
      recognition.lang = "en-US";
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (inputRef.current) {
          inputRef.current.value = transcript;
        }
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error: ", event.error);
      };

      recognitionRef.current = recognition;
    } else {
      console.warn("SpeechRecognition API no supported in this browser.");
    }
  }, []);

  const handleVoiceInput = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start();
    } else {
      alert("Your browser does not support voice input.");
    }
  };

  // fn. to send msgs to backend
const handleMsgSend = async () => {
  if (!inputRef.current) return;
  const query = inputRef.current.value;
  console.log("Send clicked! Query:", query);

  if (!query.trim()) return;

  // Show user message
  setMessages((prev) => [...prev, { sender: "user", text: query }]);
  inputRef.current.value = "";
  setLoading(true);

  try {
    const res = await fetch("http://localhost:5000/query", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });

    console.log("Response Status: ", res.status);

    const data = await res.json();
    console.log("Response Data: ", data);

    let reply = "";

    if (Array.isArray(data)) {
      // ✅ Properly format all colleges
      if (data.length > 0) {
        reply = data
          .map(
            (c, i) => `🏫 *${c.name || "Unknown Institute"}*
📚 Course: ${c.course || "N/A"}
💰 Fees: ${c.fees || "N/A"}
📍 Address: ${c.address || "N/A"}
🔗 Website: ${c.website || "N/A"}`
          )
          .join("\n\n"); // separate each college with blank line
      } else {
        reply = "Sorry, no colleges found for your query!";
      }
    } else if (data.reply) {
      // General chat response
      reply = data.reply;
    } else if (data.message) {
      // Backend message (like "no result")
      reply = data.message;
    } else {
      reply = "I couldn't understand that. Please try again.";
    }

    setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
  } catch (err) {
    console.error("Error fetching data: ", err);
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: "Something went wrong. Try again later." },
    ]);
  }

  setLoading(false);
};



  return (
    <section className="w-full h-[88vh] bg-[#0A0C4B] flex items-start justify-around">
      <aside className="h-full w-12 bg-[#050744]">
        <div className="flex flex-col items-center justify-around gap-3 mt-2 h-20">
          <FontAwesomeIcon
            icon={faBars}
            className="h-5 text-[#89C2D9] cursor-pointer"
          />
          <FontAwesomeIcon
            icon={faArrowUpRightFromSquare}
            className="h-5 text-[#89C2D9] cursor-pointer"
          />
          <FontAwesomeIcon
            icon={faShareNodes}
            className="h-5 text-[#89C2D9] cursor-pointer"
          />
        </div>
      </aside>
      <div className="w-full h-full p-2 gap-2 flex flex-col items-start justify-around">
        <div className="w-full h-16 text-5xl flex items-center justify-center font-semibold text-white">
          <h1>Chat with Enrolly!</h1>
        </div>
        <div className="w-full h-[95%] flex items-start justify-center relative">
          <img
            src={bot1}
            alt="bot1"
            loading="lazy"
            className="h-[26rem] z-50 opacity-60"
          />
          <div className="w-[88%] h-[30rem] overflow-y-auto rounded-[2.5rem] border absolute top-0 glassMorphism z-40">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-2 rounded-xl max-w-[40%] ${
                  msg.sender === "user"
                    ? "bg-blue-900 text-white mt-3 self-end ml-auto"
                    : "bg-gray-300 text-black mt-6"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-gray-300">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
                <span className="text-sm italic">Enrolly is typing...</span>
              </div>
            )}

             <div ref={messagesEndRef} />

          </div>
            <img
              src={bot2}
              alt="bot2"
              loading="lazy"
              className="h-36 absolute right-16 bottom-12 z-50 pointer-events-none"
            />
          <input
            ref={inputRef}
            type="text"
            placeholder="Ask your queries"
            className="absolute text-left px-12 text-[#89C2D9] text-lg font-medium bottom-3 left-28 h-10 w-[85%] rounded-full border bg-transparent"
          />
          <FontAwesomeIcon
            onClick={handleVoiceInput}
            icon={faMicrophone}
            className="h-5 text-[#89C2D9] cursor-pointer absolute bottom-[1.4rem] left-32"
          />
          <FontAwesomeIcon
            onClick={handleMsgSend}
            icon={faArrowAltCircleUp}
            className="h-5 text-[#89C2D9] cursor-pointer absolute bottom-5 right-32"
          />
        </div>
      </div>
    </section>
  );
};

export default Chat;
