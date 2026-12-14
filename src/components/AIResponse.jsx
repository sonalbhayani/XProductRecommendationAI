
import React, { useState } from "react";
import { FaThumbsUp, FaThumbsDown } from "react-icons/fa";

export default function AIResponse({ msg, theme,chat,setChat,id }) {
    const [showRating, setShowRating] = useState(false);
    const [rating, setRating] = useState(0);
    const [showFeedback, setShowFeedback] = useState(false);
    const [feedback, setFeedback] = useState("");

    // Save thumbs-up rating
    const handleRating = (value) => {
            let newchat = chat.map((ele) => {
                if (ele.id === msg.id) {
                    return {
                        ...ele,
                        rating: value
                    };
                }

                return ele;
            });

            setChat(newchat);
       
        setRating(value);

        setShowRating(false);
    };

    // Save thumbs-down feedback
    const handleFeedbackSubmit = (e) => {
        e.preventDefault();

        if (!feedback.trim()) return;

         let newchat = chat.map((ele) => {
                if (ele.id === msg.id) {
                    return {
                        ...ele,
                        feedback: feedback.trim()
                    };
                }

                return ele;
            });
        setChat(newchat);
        


        setFeedback("");
        setShowFeedback(false);
    };

    return (
        <>
            {/* AI Response */}
            <div className="relative group w-[90%] p-3 rounded m-2 flex gap-2"
                style={{
                    backgroundColor: theme ? "#111827" : "#ffffff",
                    color: theme ? "#ffffff" : "#000000"
                }}
            >
                <div className="rounded-full p-3 bg-gray-200 self-start">
                    <img
                        src="/robot.png"
                        alt="Robot"
                        className="w-[30px]"
                    />
                </div>

                <div className="flex-1 min-w-0">
                    <h2 className="font-bold text-xl">
                        Product Recommendation AI
                    </h2>

                    <p>{msg.message}</p>
                     {msg.rating && 
                     <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    disabled={true}
                                    className={`text-2xl ${
                                        msg.rating >= star
                                            ? "text-yellow-500"
                                            : "text-gray-400"
                                    }`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>}
                        {msg.feedback && <p><strong>Feedback: </strong>{msg.feedback}</p>}

                    {/* Product cards */}
                    {msg.products?.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                            {msg.products.map((product) => (
                                <div key={product.id}
                                    className="bg-white text-black p-3 rounded"
                                >
                                    <h3 className="font-bold">
                                        {product.name}
                                    </h3>

                                    <p className="text-green-700 font-bold">
                                        ₹{product.price.toLocaleString("en-IN")}
                                    </p>

                                    <p>Brand: {product.brand}</p>

                                    <ul className="list-disc pl-5 mt-2">
                                        {product.features?.map((feature, i) => (
                                            <li key={i}>{feature}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    )}

                    <span className="text-xs text-gray-500 block mt-2">
                        {msg.time}
                    </span>
                </div>

                {/* Feedback controls - visible on hover */}
                <div className="absolute right-2 bottom-2 flex gap-2
                    opacity-0 group-hover:opacity-100 transition-opacity ">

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
                    <div className="absolute left-0 bottom-12 z-10 bg-white text-black
                        shadow-lg rounded-lg p-3 border"
                    >
                        <p className="font-semibold mb-2">
                            Provide Additional Feedback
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

            {/* Thumbs-down feedback modal */}
            {showFeedback && (
                <div className="fixed inset-0 z-50 flex items-center justify-center
                    bg-black/50 p-4"
                >
                    <form
                        onSubmit={handleFeedbackSubmit}
                        className="bg-white text-black w-full max-w-md p-5 rounded-xl shadow-xl"
                    >
                        <h2 className="text-xl font-bold mb-4">
                            Provide Additional Feedback
                        </h2>

                        <textarea
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                            placeholder="Please tell us how we can improve..."
                            rows="5"
                            className="w-full border border-gray-300 rounded-lg p-3
                                focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />

                        <div className="flex justify-end gap-3 mt-4">
                            <button
                                type="button"
                                onClick={() => setShowFeedback(false)}
                                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="px-4 py-2 rounded bg-blue-600 text-white
                                    hover:bg-blue-700"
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
