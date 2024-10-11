"use client";

import { useState, useEffect } from "react";
import styles from "./Carousel.module.css";
import { Image } from "@nextui-org/react";

const Carousel = ({ images }: any) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [numImagesToShow, setNumImagesToShow] = useState(3);

  const updateImagesToShow = () => {
    if (window.innerWidth >= 1024) {
      setNumImagesToShow(3);
    } else if (window.innerWidth >= 768) {
      setNumImagesToShow(2);
    } else {
      setNumImagesToShow(1);
    }
  };

  useEffect(() => {
    updateImagesToShow(); // Initial call
    window.addEventListener("resize", updateImagesToShow); // Handle resize

    return () => {
      window.removeEventListener("resize", updateImagesToShow); // Cleanup listener
    };
  }, []);

  // Move to the next slide
  const nextSlide = () => {
    if (currentIndex < images.length - numImagesToShow) {
      setCurrentIndex(currentIndex + numImagesToShow);
    } else {
      setCurrentIndex(0); // Loop back to start
    }
  };

  // Move to the previous slide
  const prevSlide = () => {
    if (currentIndex === 0) {
      setCurrentIndex(images.length - numImagesToShow); // Go to last slide
    } else {
      setCurrentIndex(currentIndex - numImagesToShow);
    }
  };

  // Function to display the current images based on the index
  const displayImages = () => {
    const slides = [];
    for (let i = 0; i < numImagesToShow; i++) {
      const imageIndex = (currentIndex + i) % images.length;
      slides.push(
        <div key={imageIndex} className={styles.slide}>
          <Image
            className={styles.sliderImage}
            src={images[imageIndex].links}
            alt={`Slide ${imageIndex}`}
          />
        </div>
      );
    }
    return slides;
  };

  return (
    <div className={styles.carousel}>
      <div>
        <div className={styles.slides}>
          <div className={styles.slideContainer}>{displayImages()}</div>
        </div>
        <div className={styles.buttonContainer}>
          <button onClick={prevSlide} className={styles.button}>
            <img src="/prev-slider-img.svg" /> {/* Previous Icon */}
          </button>
          <button onClick={nextSlide} className={styles.button}>
            <img src="/next-slider-img.svg" /> {/* Next Icon */}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Carousel;
