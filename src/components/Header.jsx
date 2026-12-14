import React from 'react'
import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext';
import { MdDarkMode } from "react-icons/md";

export default function Header() {
    const {theme,setTheme}=useContext(ThemeContext);
    const handleTheme=()=>{
        setTheme(!theme)
    }
    return (
        <div className='flex flex-col md:flex-row justify-between m-5'>
            <h1 className='font-bold text-xl'>Product Recommendation AI</h1>
            <div className='flex flex-row gap-2'>
                {theme?<p>Dark</p>:<p>Light</p>}
                 <button onClick={handleTheme} className='cursor-pointer'><MdDarkMode /></button>
            </div>
           
        </div>
    )
}
