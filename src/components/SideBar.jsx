import {useContext} from 'react'
import { CiChat1 } from "react-icons/ci";
import { FaRocketchat } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';

export default function SideBar() {
    const navigate=useNavigate();
     const {chat,setChat,conversations,setConversations,theme,stage, setStage,selectedProduct, setSelectedProduct}=useContext(ThemeContext);
    const handleClick=(type)=>{
        if(type=="prev"){
            navigate("/history");
        }else{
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
        }
       
    }

  return (
    <div className='bg-white-200'>
        <div className='flex flex-row bg-gray-300 p-2 place-items-center justify-between cursor-pointer'>
           <CiChat1 size={50} className="font-bold text-red-500" />
            <button onClick={()=>handleClick("new")} className='font-bold cursor-pointer'>Want new suggestion?</button>
            <FaRocketchat />
        </div>
        <div className='bg-gray-300 m-5 p-4 rounded text-center'>
            <button onClick={()=>handleClick("prev")} className='cursor-pointer'>Previous Suggestions</button>
        </div>
    </div>
  )
}
