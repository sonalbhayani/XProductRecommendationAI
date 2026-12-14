
import { RouterProvider,createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home'
import Chat from './pages/Chat';
import { ThemeContext } from './context/ThemeContext';
import useLocalstorage from './coustomHook/useLocalStorage';

import { useState } from 'react'
function App() {

  const provider=createBrowserRouter([
    {
    path:"/",
    element:<Home/>
    },
     {
    path:"/history",
    element:<Chat/>
    },
   

]);
const [theme,setTheme]=useState(false);
const [chat,setChat]=useState([]);
const [stage, setStage] = useState("product");
const [selectedProduct, setSelectedProduct] = useState(null);
const [conversations,setConversations]=useLocalstorage({
   key: "conversations",
  initialValue: []
});
  return (
   
    <ThemeContext.Provider value={{theme,setTheme,stage, setStage,selectedProduct, setSelectedProduct,
    chat,setChat,conversations,setConversations}}>
     <RouterProvider router={provider}/>

     </ThemeContext.Provider>
   
  )
}

export default App
