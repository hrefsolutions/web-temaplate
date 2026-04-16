import React, { useState } from "react";

const ImageCarousel = ({ currentImage, setCurrentImage, property }) => {
  const [dragStart, setDragStart] = useState(0);
  const [dragEnd, setDragEnd] = useState(0);

  const handleImageClick = (newImage) => {
    setCurrentImage(newImage);
  };

  const handleDragStart = (e) => {
    const clientX = e.type === "touchstart" ? e.touches[0].clientX : e.clientX;
    setDragStart(clientX);
  };

  const handleDragEnd = () => {
    if (dragStart > dragEnd + 50) {
      handleNextImage();
    } else if (dragStart < dragEnd - 50) {
      handlePreviousImage();
    }
    setDragStart(0);
    setDragEnd(0);
  };

  const handleDragMove = (e) => {
    const clientX = e.type === "touchmove" ? e.touches[0].clientX : e.clientX;
    setDragEnd(clientX);
  };

  const handleNextImage = () => {
    const currentIndex = property.img.indexOf(currentImage);
    const nextIndex = (currentIndex + 1) % property.img.length;
    setCurrentImage(property.img[nextIndex]);
  };

  const handlePreviousImage = () => {
    const currentIndex = property.img.indexOf(currentImage);
    const prevIndex = (currentIndex - 1 + property.img.length) % property.img.length;
    setCurrentImage(property.img[prevIndex]);
  };

  return (
    <div className="relative pt-10" style={{ position: "relative" }}>
      <img
        className="img-responsive-detail"
        src={currentImage}
        alt="Property"
        style={{ borderRadius: "25px", display: "block", margin: "0 auto" }}
        onTouchStart={handleDragStart}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
        onMouseDown={handleDragStart}
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          position: "absolute",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1,
        }}
      >
        <span
          onClick={() => handleImageClick(property.coverImg)}
          style={{
            cursor: "pointer",
            marginRight: "10px",
            width: "15px",
            height: "15px",
            borderRadius: "50%",
            border: "2px solid white",
            backgroundColor:
              currentImage === property.coverImg ? "white" : "transparent",
          }}
        />
        {property.img.map((image, index) => (
          <span
            key={index}
            onClick={() => handleImageClick(image)}
            style={{
              cursor: "pointer",
              marginRight: index < property.img.length - 1 ? "10px" : "0",
              width: "15px",
              height: "15px",
              borderRadius: "50%",
              border: "2px solid white",
              backgroundColor: currentImage === image ? "white" : "transparent",
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
