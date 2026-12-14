    import {useState,useContext} from 'react'
    import Layouts from '../components/Layouts';
    import { ThemeContext } from '../context/ThemeContext';
    import { FaUser } from "react-icons/fa";
    
export default function Chat() {
     const {chat,setChat,conversations,setConversations,theme}=useContext(ThemeContext);
     const [pervious,setPervious]=useState(conversations);
     const isToday = (timestamp) => {
    const messageDate = new Date(timestamp);
    const today = new Date();

    return messageDate.toDateString() === today.toDateString();
};
     const handleChange=(e)=>{
        const val=e.target.value;
        console.log(val);
         if (val === "") {
            setPervious(conversations);
            return;
        }

    const newData = pervious
        .map((item) => ({
            ...item,
            chat: item.chat.filter(
                (ele) => ele.rating == Number(val)
            )
        }))
        .filter((item) => item.chat.length > 0);
       

    setPervious(newData);
         
     }
  
  return (
    <div>
         <Layouts>
                <div className="flex flex-col items-center justify-center min-h-[80vh]">
                     <h2 className="text-2xl font-bold p-2 m-2">
                        Previous Suggestions
                    </h2>
                    <div className='self-start flex flex-col gap-1'>
                        <label htmlFor="rating_filter">Filter by rating</label>
                        <select name="rating_filter" id="rating_filter" onChange={(e)=>handleChange(e)} className=' rounded border border-gray-200 p-3'>
                            <option value="">All Ratings</option>
                            <option value="1">1 Start</option>
                            <option value="2">2 Start</option>
                            <option value="3">3 Start</option>
                            <option value="4">4 Start</option>
                            <option value="5">5 Start</option>
                        </select>
                    </div>
                   <div className="w-full">
    {pervious.map((conversation) => (
        <>
         <div key={conversation.id}>
            <h2 className="font-bold">
                {isToday(conversation.id)
                    ? "Today's Chat"
                    : new Date(conversation.id).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric"
                    })
                }
            </h2>
        </div>
       
        <div key={conversation.id} className="mb-5">

            {/* Conversation title */}
            <h2 className="font-bold text-lg p-2">
                {conversation.title}
            </h2>

            {/* Conversation messages */}
            {conversation.chat?.map((ele) => (
                <div key={ele.id} className="flex flex-col">

                    <div className={`w-[90%] p-2 rounded m-2 flex gap-2 ${
                        theme
                            ? "bg-gray-900 text-white"
                            : "bg-white text-black"
                    }`}>

                        {/* User or AI icon */}
                        <div className="rounded-full p-3 bg-gray-200 self-start">
                            {ele.sender === "user" ? (
                                <FaUser className="text-2xl" />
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

                            <h2 className="font-bold text-xl">
                                {ele.sender === "user"
                                    ? "You"
                                    : "Product Recommendation AI"}
                            </h2>

                            <p>{ele.message}</p>

                            <span className="text-xs text-gray-500">
                                {ele.time}
                            </span>

                            {/* Rating */}
                            {ele.rating && (
                                <div className="flex gap-1 mt-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <span
                                            key={star}
                                            className={`text-2xl ${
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
                                <p className="mt-2 text-sm">
                                    <strong>Feedback:</strong> {ele.feedback}
                                </p>
                            )}

                        </div>
                    </div>
                </div>
            ))}
        </div>
        </>
    ))}
</div>
                </div>
        </Layouts>
    </div>
  )
}
