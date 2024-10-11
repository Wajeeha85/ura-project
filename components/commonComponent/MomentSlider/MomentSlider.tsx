"use client";

import { useState, useEffect } from "react";
import styles from "./MomentSlider.module.css"; // Importing CSS Module for styling

const MomentsSlider = ({ items }: any) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(6); // Default to 6 for desktop

  // Function to adjust number of items based on window width
  const updateItemsPerPage = () => {
    const width = window.innerWidth;
    if (width >= 1024) {
      setItemsPerPage(6); // Desktop
    } else if (width >= 768) {
      setItemsPerPage(2); // Tablet
    } else {
      setItemsPerPage(1); // Mobile
    }
  };

  useEffect(() => {
    updateItemsPerPage(); // Initial check
    window.addEventListener("resize", updateItemsPerPage); // Update on window resize
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const nextSlide = () => {
    if (currentIndex < items.length - itemsPerPage) {
      setCurrentIndex(currentIndex + 1); // Move to the next item
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1); // Move to the previous item
    }
  };

  return (
    <div className={styles.slider}>
      <button className={styles.prevButton} onClick={prevSlide}>
        <img src="prev-slider-img.svg" />
      </button>

      <div className={styles.sliderContainer}>
        <div
          className={styles.sliderWrapper}
          style={{
            transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
          }}
        >
          {items.map((item: any, index: any) => (
            <div
              className={styles.sliderItem}
              key={index}
              style={{ minWidth: `${100 / itemsPerPage}%` }}
            >
              <img src={item.imageSrc} alt={item.name} />
              <h3 className="text-[#747577] text-[24px] leading-[28px] font-[600] text-center mt-[22px]">
                {item.name}
              </h3>
            </div>
          ))}
        </div>
      </div>

      <button className={styles.nextButton} onClick={nextSlide}>
        <img src="next-slider-img.svg" />
      </button>
    </div>
  );
};

export default MomentsSlider;
