
import React, { useState } from "react";
import { FaThumbsUp, FaThumbsDown } from "react-icons/fa";

export default function AIResponse({ msg, theme, chat, setChat }) {
    const [showRating, setShowRating] = useState(false);
    const [rating, setRating] = useState(msg.rating || 0);
    const [showFeedback, setShowFeedback] = useState(false);
    const [feedback, setFeedback] = useState("");

    // Save thumbs-up rating
    const handleRating = (value) => {
        const newChat = chat.map((ele) =>
            ele.id === msg.id
                ? { ...ele, rating: value }
                : ele
        );

        setChat(newChat);
        setRating(value);
        setShowRating(false);
    };

    // Save thumbs-down feedback
    const handleFeedbackSubmit = (e) => {
        e.preventDefault();

        if (!feedback.trim()) return;

        const newChat = chat.map((ele) =>
            ele.id === msg.id
                ? { ...ele, feedback: feedback.trim() }
                : ele
        );

        setChat(newChat);
        setFeedback("");
        setShowFeedback(false);
    };

    return (
        <>
            {/* AI Response */}
            <div
                className={`relative group w-full sm:w-[90%] p-3 sm:p-4 rounded-lg m-1 sm:m-2 flex gap-2 sm:gap-3 ${
                    theme
                        ? "bg-gray-900 text-white"
                        : "bg-white text-black"
                }`}
            >
                {/* Robot icon */}
                <div className="shrink-0 rounded-full w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center bg-gray-200">
                    <img
                        src="/robot.png"
                        alt="Robot"
                        className="w-7 sm:w-[30px]"
                    />
                </div>

                {/* Response content */}
                <div className="flex-1 min-w-0 pb-8 sm:pb-6">
                    <h2 className="font-bold text-base sm:text-xl">
                        Product Recommendation AI
                    </h2>

                    <p className="text-sm sm:text-base break-words whitespace-pre-wrap">
                        {msg.message}
                    </p>

                    {/* Rating */}
                    {msg.rating && (
                        <div className="flex gap-1 mt-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <span
                                    key={star}
                                    className={`text-xl sm:text-2xl ${
                                        msg.rating >= star
                                            ? "text-yellow-500"
                                            : "text-gray-400"
                                    }`}
                                >
                                    ★
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Feedback */}
                    {msg.feedback && (
                        <p className="mt-2 text-sm break-words">
                            <strong>Feedback:</strong> {msg.feedback}
                        </p>
                    )}

                    {/* Product cards */}
                    {msg.products?.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                            {msg.products.map((product) => (
                                <div
                                    key={product.id}
                                    className="bg-white text-black p-3 rounded-lg min-w-0"
                                >
                                    <h3 className="font-bold break-words">
                                        {product.name}
                                    </h3>

                                    <p className="text-green-700 font-bold">
                                        ₹{product.price.toLocaleString("en-IN")}
                                    </p>

                                    <p>Brand: {product.brand}</p>

                                    <ul className="list-disc pl-5 mt-2 text-sm">
                                        {product.features?.map((feature, i) => (
                                            <li key={i}>{feature}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Time */}
                    <span className="text-xs text-gray-500 block mt-3">
                        {msg.time}
                    </span>
                </div>

                {/* Feedback controls */}
                <div className="absolute right-2 bottom-2 flex gap-1 sm:gap-2
                    opacity-100 sm:opacity-0 sm:group-hover:opacity-100
                    transition-opacity"
                >
                    <button
                        type="button"
                        onClick={() => {
                            setShowRating(!showRating);
                            setShowFeedback(false);
                        }}
                        title="Good response"
                        className="p-2 rounded cursor-pointer hover:bg-green-100 hover:text-green-700"
                    >
                        <FaThumbsUp />
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setShowFeedback(true);
                            setShowRating(false);
                        }}
                        title="Bad response"
                        className="p-2 rounded cursor-pointer hover:bg-red-100 hover:text-red-600"
                    >
                        <FaThumbsDown />
                    </button>
                </div>

                {/* Rating options */}
                {showRating && (
                    <div className="absolute left-2 bottom-14 z-20 bg-white text-black shadow-lg rounded-lg p-3 border">
                        <p className="font-semibold text-sm mb-2">
                            Rate this response
                        </p>

                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => handleRating(star)}
                                    className={`text-2xl ${
                                        rating >= star
                                            ? "text-yellow-500"
                                            : "text-gray-400"
                                    }`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Feedback modal */}
            {showFeedback && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4">
                    <form
                        onSubmit={handleFeedbackSubmit}
                        className="bg-white text-black w-full max-w-md p-4 sm:p-6 rounded-xl shadow-xl"
                    >
                        <h2 className="text-lg sm:text-xl font-bold mb-4">
                            Provide Additional Feedback
                        </h2>

                        <textarea
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                            placeholder="Please tell us how we can improve..."
                            rows="5"
                            className="w-full border border-gray-300 rounded-lg p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />

                        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 mt-4">
                            <button
                                type="button"
                                onClick={() => setShowFeedback(false)}
                                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                            >
                                Submit
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
}
