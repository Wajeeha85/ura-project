"use client";

import { useState, useEffect } from "react";

export function useScreenWidth(): number {
  const [screenWidth, setScreenWidth] = useState<number>(window.innerWidth);

  useEffect(() => {
    // Update the screenWidth state when the window is resized
    function handleResize() {
      setScreenWidth(window.innerWidth);
    }

    // Attach the event listener
    window.addEventListener("resize", handleResize);

    // Clean up the event listener on unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // Empty dependency array to run effect only once

  return screenWidth;
}
