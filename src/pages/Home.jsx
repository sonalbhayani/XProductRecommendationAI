    import {useState,useContext} from 'react'
    import Layouts from '../components/Layouts';
    import { ThemeContext } from '../context/ThemeContext';
    import AIResponse from '../components/AIResponse';
  import {
    findProduct,
    parseBudget,
    findBudgetRecommendations
    } from "../service/recommendationService";
    import { FaUser } from "react-icons/fa";

const suggestions = ["Jeans", "Smartphone", "Laptop", "T-Shirt"];
    


    export default function Home() {
            const {chat,setChat,conversations,setConversations,theme,stage, setStage,selectedProduct, setSelectedProduct}=useContext(ThemeContext);
            const [input, setInput] = useState("");
            

            // Add conversation message
            const addMessage = (sender, message, products = [],) => {
                  const time = new Date().toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true
                });
                const id=Date.now();

                setChat((prev) => [
                ...prev,
                { sender, message, products,time,id}
                ]);
                
        };
        // Product selection
        const handleProductSelection = (query) => {
            addMessage("user", query);

            const product = findProduct(query);

            if (!product) {
            addMessage(
                "bot",
                "Sorry, I did not understand your query!"
            );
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
                "Please select your budget EX.(5000 - 10000, 10000 - 20000, 20000 - 50000)"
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

            // Allow the user to start another product search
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
        const handleSave=()=>{
            const time = new Date().toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true
                });
                const id=Date.now();

                setConversations((prev) => [
                ...prev,
                { chat,time,id}
                ]);
            setChat([]);
            setStage("product");
             setInput("");
            setSelectedProduct(null);
        }
        const cardStyle = theme
        ? "bg-gray-800 text-white"
        : "bg-gray-200 text-black";



        return (
        <div>
    <Layouts>
        <div className="flex flex-col items-center justify-center min-h-[80vh]">

        {Object.keys(chat).length === 0 ? (
            <>
            <h2 className="text-2xl font-bold p-2 m-2">
                Hi, Please tell me what you want?
            </h2>

            <img src="/robot.png" className="w-[100px]" alt="Robot" />

            {/* Suggestions */}
             <div className="grid grid-cols-2 gap-3  w-full">
              {suggestions.map((item) => (
                <button
                  key={item}
                  onClick={() => handleProductSelection(item)}
                  className={`p-4 rounded w-full cursor-pointer  ${
                theme ? "bg-gray-900 text-white" : "bg-white"
            }`}
                >
                  <h3 className="font-bold text-xl">{item}</h3>
                  <p>Get immediate AI generated response</p>
                </button>
              ))}
            </div>
            </>
        ) : (
           <div className="w-full">
                {chat.map((msg, index) => (
                    msg.sender === "user" ? (
                        // User message
                        <div key={index} className="flex flex-col">
                            <div className={`w-[90%] p-2 rounded m-2 flex gap-2 ${
                                theme ? "bg-gray-900 text-white" : "bg-white text-black"
                            }`}>
                                <div className="self-start rounded-full w-[50px] p-3 bg-gray-200 text-2xl">
                                    <FaUser />
                                </div>

                                <div>
                                    <h2 className="font-bold text-xl">You</h2>
                                    <p>{msg.message}</p>
                                    <span className="text-xs text-gray-500">
                                        {msg.time}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        // AI message
                        <AIResponse
                            key={index}
                            msg={msg}
                            id={msg.id}
                            theme={theme}
                            chat={chat}
                            setChat={setChat}
                        />
                    )
                ))}
            </div>
        )}
        

         {/* Input */}
           <form onSubmit={handleSubmit} className="flex flex-row w-full p-2">

                <input
                    type="text"
                    value={input}
                    className={`w-[90%] p-2 rounded m-2 ${
                        theme ? "bg-gray-900 text-white" : "bg-white"
                    }`}
                    placeholder="Please tell me about your query!"
                    onChange={(e) => setInput(e.target.value)}
                />

                <button
                    type="submit"
                    className="p-2 bg-gray-300 rounded m-2 cursor-pointer"
                >
                    Ask
                </button>

                <button type="button" onClick={handleSave} className="border p-2 m-2 rounded">
                    Save
                </button>

            </form>
        </div>
    </Layouts>
    </div>
        )
    }
