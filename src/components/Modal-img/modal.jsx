import { Carousel, Modal } from "react-bootstrap";
import React, { useState } from "react";

const ModalImages = ({ images, show, handleClose }) => {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  const CustomPrevButton = ({ onClick }) => (
    <span className="fas fa-chevron-left text-black" onClick={onClick}></span>
  );

  const CustomNextButton = ({ onClick }) => (
    <span className="fas fa-chevron-right text-black" onClick={onClick}></span>
  );

  return (
    <Modal
      show={show}
      onHide={handleClose}
      size="xl"
      dialogClassName="my-large-modal"
      centered
    >
      <Modal.Header >
        <Modal.Title>Imagenes</Modal.Title>
        <button onClick={()=>handleClose(false)} className="btn btn-outline-secondary">X</button>
      </Modal.Header>
      <Modal.Body>
        <Carousel
          indicators={false}
          activeIndex={index}
          interval={null}
          onSelect={handleSelect}
          prevLabel=""
          nextLabel=""
          touch={true}
          prevIcon={
            <CustomPrevButton onClick={handleSelect.bind(null, index - 1)} />
          }
          nextIcon={
            <CustomNextButton onClick={handleSelect.bind(null, index + 1)} />
          }
        >
          {images.map((image, idx) => (
            <Carousel.Item key={idx}>
              <img src={image} className="img-carrousel" alt={`Slide ${idx}`} />
            </Carousel.Item>
          ))}
        </Carousel>
      </Modal.Body>
    </Modal>
  );
};

export default ModalImages;
