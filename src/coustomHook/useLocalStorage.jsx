
import { useState, useEffect } from "react";

export default function useLocalstorage({ key, initialValue }) {
    console.log("Key:", key);
    console.log("Initial Value:", initialValue);

  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);

      return item !== null
        ? JSON.parse(item)
        : typeof initialValue === "function"
          ? initialValue()
          : initialValue;

    } catch (error) {
      console.error("Read error:", error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      console.log("Saving key:", key);
      console.log("Saving value:", storedValue);

      localStorage.setItem(key, JSON.stringify(storedValue));

      console.log("Saved successfully:", localStorage.getItem(key));

    } catch (error) {
      console.error("Write error:", error);
    }
  }, [key, storedValue]);

  const setValue = (value) => {
    setStoredValue((currentValue) =>
      typeof value === "function"
        ? value(currentValue)
        : value
    );
  };

  return [storedValue, setValue];
}
