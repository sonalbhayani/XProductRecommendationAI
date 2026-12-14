
import { useState, useContext } from "react";
import Layouts from "../components/Layouts";
import { ThemeContext } from "../context/ThemeContext";
import AIResponse from "../components/AIResponse";
import {
    findProduct,
    parseBudget,
    findBudgetRecommendations
} from "../service/recommendationService";
import { FaUser } from "react-icons/fa";

const suggestions = ["Jeans", "Smartphone", "Laptop", "T-Shirt"];

export default function Home() {
    const {
        chat,
        setChat,
        setConversations,
        theme,
        stage,
        setStage,
        selectedProduct,
        setSelectedProduct
    } = useContext(ThemeContext);

    const [input, setInput] = useState("");

    // Add conversation message
    const addMessage = (sender, message, products = []) => {
        const time = new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });

        const id = crypto.randomUUID();

        setChat((prev) => [
            ...prev,
            { sender, message, products, time, id }
        ]);
    };

    // Product selection
    const handleProductSelection = (query) => {
        addMessage("user", query);

        const product = findProduct(query);

        if (!product) {
            addMessage("bot", "Sorry, I did not understand your query!");
            return;
        }

        setSelectedProduct(product);
        setStage("budget");

        addMessage(
            "bot",
            `Great! I can help you find ${product.category}. ${product.description} What is your budget range?`
        );
    };

    // Budget selection
    const handleBudgetSelection = (query) => {
        addMessage("user", query);

        const budget = parseBudget(query);

        if (!budget) {
            addMessage(
                "bot",
                "Please select your budget EX. (5000 - 10000, 10000 - 20000, 20000 - 50000)"
            );
            return;
        }

        const recommendations = findBudgetRecommendations(
            selectedProduct,
            budget
        );

        if (recommendations.length === 0) {
            addMessage(
                "bot",
                "Sorry, no matching products found in this budget. Please try another budget range."
            );
            return;
        }

        addMessage(
            "bot",
            `Here are the ${selectedProduct.category} recommendations between ₹${budget.min.toLocaleString("en-IN")} and ₹${budget.max.toLocaleString("en-IN")}:`,
            recommendations
        );

        setStage("product");
        setSelectedProduct(null);
    };

    // Handle user input
    const handleSubmit = (e) => {
        e.preventDefault();

        const query = input.trim();

        if (!query) return;

        if (stage === "product") {
            handleProductSelection(query);
        } else if (stage === "budget") {
            handleBudgetSelection(query);
        }

        setInput("");
    };

    // Save conversation
    const handleSave = () => {
        if (chat.length === 0) return;

        const time = new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });

        const id = crypto.randomUUID();

        setConversations((prev) => [
            ...prev,
            {
                id,
                time,
                title: chat.find((msg) => msg.sender === "user")?.message || "New Chat",
                chat
            }
        ]);

        setChat([]);
        setStage("product");
        setInput("");
        setSelectedProduct(null);
    };

    return (
        <Layouts>
            <div className="w-full max-w-5xl mx-auto flex flex-col min-h-[80vh]">

                {/* Chat messages */}
                <div className="flex-1 w-full overflow-y-auto">

                    {chat.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-6 sm:py-10">

                            <h2 className="text-xl sm:text-2xl text-center font-bold p-2">
                                Hi, Please tell me what you want?
                            </h2>

                            <img
                                src="/robot.png"
                                className="w-20 sm:w-28 my-3"
                                alt="Robot"
                            />

                            {/* Suggestions */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mt-4">
                                {suggestions.map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => handleProductSelection(item)}
                                        className={`p-4 rounded-lg w-full text-left cursor-pointer transition ${
                                            theme
                                                ? "bg-gray-900 text-white hover:bg-gray-700"
                                                : "bg-white text-black hover:bg-gray-100"
                                        }`}
                                    >
                                        <h3 className="font-bold text-lg sm:text-xl">
                                            {item}
                                        </h3>
                                        <p className="text-sm mt-1">
                                            Get immediate AI generated response
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="w-full">
                            {chat.map((msg) => (
                                msg.sender === "user" ? (
                                    <div key={msg.id} className="flex justify-end">
                                        <div className={`w-full sm:w-[85%] p-3 rounded-lg m-2 flex gap-3 ${
                                            theme
                                                ? "bg-gray-900 text-white"
                                                : "bg-white text-black"
                                        }`}>
                                            <div className="shrink-0 rounded-full w-10 h-10 flex items-center justify-center bg-gray-200 text-xl text-black">
                                                <FaUser />
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <h2 className="font-bold text-base sm:text-lg">
                                                    You
                                                </h2>
                                                <p className="break-words">{msg.message}</p>
                                                <span className="text-xs text-gray-500">
                                                    {msg.time}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <AIResponse
                                        key={msg.id}
                                        msg={msg}
                                        theme={theme}
                                        chat={chat}
                                        setChat={setChat}
                                    />
                                )
                            ))}
                        </div>
                    )}
                </div>

                {/* Input area */}
                <form
                    onSubmit={handleSubmit}
                    className={`sticky bottom-0 w-full flex flex-col sm:flex-row gap-2 p-2 rounded-lg ${
                        theme ? "bg-gray-800" : "bg-gray-200"
                    }`}
                >
                    <input
                        type="text"
                        value={input}
                        className={`flex-1 min-w-0 w-full p-3 rounded-lg outline-none ${
                            theme
                                ? "bg-gray-900 text-white"
                                : "bg-white text-black"
                        }`}
                        placeholder={
                            stage === "product"
                                ? "What product are you looking for?"
                                : "Enter your budget (e.g. 10000 - 20000)"
                        }
                        onChange={(e) => setInput(e.target.value)}
                    />

                    <div className="flex gap-2">
                        <button
                            type="submit"
                            className="flex-1 sm:flex-none px-5 py-3 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700"
                        >
                            Ask
                        </button>

                        <button
                            type="button"
                            onClick={handleSave}
                            disabled={chat.length === 0}
                            className="flex-1 sm:flex-none px-5 py-3 border border-gray-400 rounded-lg cursor-pointer hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </Layouts>
    );
}
