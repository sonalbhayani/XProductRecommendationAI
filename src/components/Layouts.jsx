
import React, { useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import Header from "./Header";
import SideBar from "./SideBar";

export default function Layouts({ children }) {
    const { theme } = useContext(ThemeContext);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className={`flex min-h-screen ${
            theme ? "bg-gray-800 text-white" : "bg-gray-200 text-black"
        }`}>

            {/* Desktop Sidebar */}
            <aside className="hidden md:block w-[250px] shrink-0 bg-white text-black min-h-screen">
                <SideBar />
            </aside>

            {/* Mobile Sidebar */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-50 md:hidden">

                    {/* Overlay */}
                    <div
                        className="absolute inset-0 bg-black/50"
                        onClick={() => setSidebarOpen(false)}
                    />

                    {/* Sidebar drawer */}
                    <aside className="relative w-[75%] max-w-[300px] h-full bg-white text-black shadow-xl">
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="absolute right-3 top-3 text-2xl"
                        >
                            ✕
                        </button>

                        <SideBar
                            closeSidebar={() => setSidebarOpen(false)}
                        />
                    </aside>
                </div>
            )}

            {/* Main Content */}
            <div className="flex-1 min-w-0 flex flex-col">

                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                />

                <main className="p-3 md:p-5 flex-1">
                    {children}
                </main>

            </div>
        </div>
    );
}
