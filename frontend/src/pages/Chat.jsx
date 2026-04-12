import React, { useState, useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { Send, Bot, User, AlertCircle } from "lucide-react";
import { api } from "../api/client";

const Chat = () => {
    const [messages, setMessages] = useState([
        {
            role: "bot",
            text: "Hej! Jag är Pill Pal. Hur kan jag hjälpa dig med dina hälsofrågor eller Vitamin Å idag?",
        },
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const mutation = useMutation({
        mutationFn: (payload) => api.chatWithAI(payload.message),
        onSuccess: (response) => {
            setMessages((prev) => [
                ...prev,
                { role: "bot", text: response.data.response },
            ]);
        },
        onError: () => {
            setMessages((prev) => [
                ...prev,
                {
                    role: "bot",
                    text: "Tyvärr uppstod ett fel. Kontrollera att backend-servern körs och att API-nyckeln är korrekt.",
                },
            ]);
        },
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = input;
        setInput("");
        setMessages((prev) => [...prev, { role: "user", text: userMessage }]);

        mutation.mutate({ message: userMessage });
    };

    return (
        <div className="flex flex-col h-[calc(100vh-120px)] max-w-4xl mx-auto w-full p-4">
            <div className="bg-yellow-100 border-2 border-black p-3 mb-4 flex items-start gap-3 rounded-lg shadow-sm">
                <AlertCircle className="text-black shrink-0" />
                <p className="text-sm font-bold text-black">
                    Viktigt: Pill Pal är ett stödverktyg och ersätter inte
                    professionell medicinsk rådgivning. Kontakta alltid läkare
                    vid sjukdom.
                </p>
            </div>

            <div className="flex-1 overflow-y-auto mb-4 space-y-4 p-2">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                        <div
                            className={`flex gap-3 max-w-[85%] p-4 rounded-2xl contrast-border ${
                                msg.role === "user"
                                    ? "bg-black text-white rounded-tr-none"
                                    : "bg-white text-black rounded-tl-none"
                            }`}
                        >
                            {msg.role === "bot" && <Bot className="shrink-0" />}
                            <p className="text-large leading-relaxed">
                                {msg.text}
                            </p>
                            {msg.role === "user" && (
                                <User className="shrink-0" />
                            )}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Fråga något..."
                    className="flex-1 p-4 text-large border-4 border-black rounded-xl focus:outline-none focus:ring-4 ring-blue-300"
                />
                <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="btn-primary p-4 rounded-xl contrast-border flex items-center justify-center transition-transform active:scale-95 disabled:opacity-50"
                >
                    {mutation.isPending ? (
                        <div className="animate-spin h-6 w-6 border-4 border-white border-t-transparent rounded-full" />
                    ) : (
                        <Send size={24} />
                    )}
                </button>
            </form>
        </div>
    );
};

export default Chat;
