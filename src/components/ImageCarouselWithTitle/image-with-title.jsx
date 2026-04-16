import React from "react";
import ImageCarousel from "../ImageCarousel/image-carousel";
import PropertyTitle from "../PropertyTitle/property-title";

const ImageCarouselWithTitle = ({
  currentImage,
  setCurrentImage,
  property,
}) => (
  <div>
    <ImageCarousel
      currentImage={currentImage}
      setCurrentImage={setCurrentImage}
      property={property}
    />
    <PropertyTitle property={property} />
  </div>
);

export default ImageCarouselWithTitle;
