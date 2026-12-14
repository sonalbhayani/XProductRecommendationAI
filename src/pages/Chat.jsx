
import { useState, useContext, useEffect } from "react";
import Layouts from "../components/Layouts";
import { ThemeContext } from "../context/ThemeContext";
import { FaUser } from "react-icons/fa";

export default function Chat() {
    const {
        conversations,
        theme
    } = useContext(ThemeContext);

    const [pervious, setPervious] = useState(conversations);

    // Sync history when conversations change
    useEffect(() => {
        setPervious(conversations);
    }, [conversations]);

    // Check today's date
    const isToday = (timestamp) => {
        return new Date(timestamp).toDateString() === new Date().toDateString();
    };

    // Filter conversations by rating
    const handleChange = (e) => {
        const val = e.target.value;

        if (val === "") {
            setPervious(conversations);
            return;
        }

        const newData = conversations
            .map((item) => ({
                ...item,
                chat: item.chat.filter(
                    (ele) => ele.rating === Number(val)
                )
            }))
            .filter((item) => item.chat.length > 0);

        setPervious(newData);
    };

    return (
        <Layouts>
            <div className="w-full max-w-5xl mx-auto min-h-[80vh] flex flex-col">

                {/* Page heading */}
                <h2 className="text-xl sm:text-2xl font-bold p-2 mb-3">
                    Previous Suggestions
                </h2>

                {/* Rating filter */}
                <div className="w-full sm:w-auto self-start flex flex-col gap-2 mb-5">
                    <label htmlFor="rating_filter" className="font-medium">
                        Filter by rating
                    </label>

                    <select
                        name="rating_filter"
                        id="rating_filter"
                        onChange={handleChange}
                        className={`w-full sm:w-52 rounded border p-3 outline-none ${
                            theme
                                ? "bg-gray-900 text-white border-gray-700"
                                : "bg-white text-black border-gray-200"
                        }`}
                    >
                        <option value="">All Ratings</option>
                        <option value="1">1 Star</option>
                        <option value="2">2 Stars</option>
                        <option value="3">3 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="5">5 Stars</option>
                    </select>
                </div>

                {/* Conversation history */}
                <div className="w-full space-y-5">

                    {pervious.length === 0 ? (
                        <div className={`p-5 rounded-lg text-center ${
                            theme ? "bg-gray-900" : "bg-white"
                        }`}>
                            No conversations found.
                        </div>
                    ) : (
                        pervious.map((conversation) => (
                            <div
                                key={conversation.id}
                                className={`w-full rounded-lg p-2 sm:p-4 ${
                                    theme ? "bg-gray-800" : "bg-gray-100"
                                }`}
                            >

                                {/* Date */}
                                <h2 className="font-bold text-base sm:text-lg mb-2">
                                    {isToday(conversation.id)
                                        ? "Today's Chat"
                                        : new Date(conversation.id).toLocaleDateString(
                                            "en-IN",
                                            {
                                                day: "2-digit",
                                                month: "long",
                                                year: "numeric"
                                            }
                                        )
                                    }
                                </h2>

                                {/* Conversation title */}
                                <h3 className="font-bold text-lg p-2 break-words">
                                    {conversation.title || "Previous Conversation"}
                                </h3>

                                {/* Messages */}
                                {conversation.chat?.map((ele) => (
                                    <div
                                        key={ele.id}
                                        className="flex justify-start"
                                    >
                                        <div
                                            className={`w-full sm:w-[95%] p-3 rounded-lg m-1 sm:m-2 flex gap-3 ${
                                                theme
                                                    ? "bg-gray-900 text-white"
                                                    : "bg-white text-black"
                                            }`}
                                        >

                                            {/* User / AI icon */}
                                            <div className="shrink-0 rounded-full w-10 h-10 flex items-center justify-center bg-gray-200">
                                                {ele.sender === "user" ? (
                                                    <FaUser className="text-xl text-gray-700" />
                                                ) : (
                                                    <img
                                                        src="/robot.png"
                                                        alt="Robot"
                                                        className="w-[30px]"
                                                    />
                                                )}
                                            </div>

                                            {/* Message content */}
                                            <div className="flex-1 min-w-0">

                                                <h2 className="font-bold text-base sm:text-lg">
                                                    {ele.sender === "user"
                                                        ? "You"
                                                        : "Product Recommendation AI"}
                                                </h2>

                                                <p className="break-words whitespace-pre-wrap">
                                                    {ele.message}
                                                </p>

                                                <span className="text-xs text-gray-500 block mt-1">
                                                    {ele.time}
                                                </span>

                                                {/* Product cards */}
                                                {ele.products?.length > 0 && (
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                                                        {ele.products.map((product) => (
                                                            <div
                                                                key={product.id}
                                                                className="bg-gray-100 text-black rounded-lg p-3"
                                                            >
                                                                <h3 className="font-bold">
                                                                    {product.name}
                                                                </h3>
                                                                <p className="text-green-700 font-bold">
                                                                    ₹{product.price.toLocaleString("en-IN")}
                                                                </p>
                                                                <p>Brand: {product.brand}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}

                                                {/* Rating */}
                                                {ele.rating && (
                                                    <div className="flex gap-1 mt-2">
                                                        {[1, 2, 3, 4, 5].map((star) => (
                                                            <span
                                                                key={star}
                                                                className={`text-xl sm:text-2xl ${
                                                                    ele.rating >= star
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
                                                {ele.feedback && (
                                                    <p className="mt-2 text-sm break-words">
                                                        <strong>Feedback:</strong>{" "}
                                                        {ele.feedback}
                                                    </p>
                                                )}

                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ))
                    )}

                </div>
            </div>
        </Layouts>
    );
}
