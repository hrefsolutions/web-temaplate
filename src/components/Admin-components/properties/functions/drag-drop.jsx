import React from "react";
import { useFormikContext } from "formik";
import { sortableContainer, sortableElement } from "react-sortable-hoc";
import { arrayMoveImmutable } from "array-move";

const SortableItem = sortableElement(({ value, currentIndex, onDelete }) => (
  <div style={{ position: "relative", margin: "10px" }}>
    <button
      type="button"
      className="btn btn-danger fa fa-trash"
      style={{ position: "absolute", right: "5px", top: "5px" }}
      onClick={() => onDelete(currentIndex)}
    />
    <img
      src={value}
      alt={`Imagen ${currentIndex + 1}`}
      style={{
        width: "160px",
        height: "140px",
        borderRadius: "10px",
        cursor: "pointer",
        objectFit: "cover",
      }}
    />
  </div>
));

const SortableList = sortableContainer(({ items, onDelete }) => {
  return (
    <div
      className="row"
      style={{
        display: "flex",
        flexWrap: "wrap",
        borderRadius: "10px",
        border: "1px solid gray",
        padding: "10px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {items.map((value, index) => (
        <SortableItem
          key={`item-${index}`}
          index={index}
          currentIndex={index}
          value={value}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
});

const ImageReorder = ({ images }) => {
  const { setFieldValue } = useFormikContext();
  const [currentImages, setCurrentImages] = React.useState(images);

  const onSortEnd = ({ oldIndex, newIndex }) => {
    const newArr = arrayMoveImmutable(currentImages, oldIndex, newIndex);
    setCurrentImages(newArr);
    setFieldValue("img", newArr);
  };

  const handleDelete = (index) => {
    const newArr = currentImages.filter((_, i) => i !== index);
    setCurrentImages(newArr);
    setFieldValue("img", newArr);
  };

  return (
    <SortableList
      items={currentImages}
      onDelete={handleDelete}
      onSortEnd={onSortEnd}
      axis="xy"
    />
  );
};

export default ImageReorder;
