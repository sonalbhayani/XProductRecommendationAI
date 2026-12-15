
import { useContext } from "react";
import { CiChat1 } from "react-icons/ci";
import { FaRocketchat } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";

export default function SideBar({ closeSidebar = () => {} }) {
    const navigate = useNavigate();

    const {
        chat,
        setChat,
        setConversations,
        setStage,
        setSelectedProduct
    } = useContext(ThemeContext);

    const handleClick = (type) => {
         
            if (chat.length > 0) {
                setConversations((prev) => [
                    ...prev,
                    {
                        id: Date.now(),
                        title: chat[0].message,
                        chat: chat
                    }
                ]);
            }

            setChat([]);
            setStage("product");
            setSelectedProduct(null);

            navigate("/");
        

        closeSidebar();
    };

    return (
        <div className="bg-white text-black min-h-full p-3">

            <div className="flex flex-row items-center justify-between gap-2 bg-gray-300 p-3 rounded cursor-pointer">

                <CiChat1 size={35} className="text-red-500 shrink-0" />

               <Link
                    to="/"
                    onClick={(e) => {
                        e.preventDefault();
                        handleClick("new");
                    }}
                    className="font-bold cursor-pointer text-sm"
                >
                    Want new suggestion?
                </Link>

                <FaRocketchat />
            </div>

            <div className="bg-gray-300 mt-5 p-4 rounded text-center">
               <Link
                    to="/history"
                    onClick={closeSidebar}
                    className="cursor-pointer"
                >
                    Previous Suggestions
                </Link>
            </div>

        </div>
    );
}
