import React from 'react'
import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext';
import Header from './Header';
import SideBar from './SideBar';

export default function Layouts({children}) {
  const {theme,setTheme}=useContext(ThemeContext);
  return (
    <div
        className={`flex flex-row min-h-screen ${
            theme ? "bg-gray-800 text-white" : "bg-gray-200 text-black"
        }`}
        >
        <div className="w-[20%] h-screen shrink-0 bg-white text-black">
            <SideBar />
        </div>

        <div className="w-[80%] min-w-0 flex flex-col justify-between">
            <Header />
            <main className="p-5">
                {children}
            </main>
        </div>
          
        </div>
  )
}
