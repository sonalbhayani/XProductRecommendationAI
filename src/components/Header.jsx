
import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { MdDarkMode } from "react-icons/md";
import { FaBars } from "react-icons/fa";

export default function Header({ onMenuClick }) {
    const { theme, setTheme } = useContext(ThemeContext);

    return (
        <header className="flex flex-row items-center justify-between gap-3 p-4 md:m-5">

            <div className="flex items-center gap-3">
                {/* Mobile hamburger */}
                <button
                    onClick={onMenuClick}
                    className="md:hidden text-2xl cursor-pointer"
                >
                    <FaBars />
                </button>

                <h1 className="font-bold text-lg md:text-xl">
                    Product Recommendation AI
                </h1>
            </div>

            <div className="flex items-center gap-2 shrink-0">
                <p>{theme ? "Dark" : "Light"}</p>

                <button
                    onClick={() => setTheme(!theme)}
                    className="cursor-pointer text-xl"
                >
                    <MdDarkMode />
                </button>
            </div>

        </header>
    );
}
