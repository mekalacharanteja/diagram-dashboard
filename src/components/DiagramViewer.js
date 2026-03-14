import React from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

const DiagramViewer = ({ image, onDelete }) => {

  if (!image) {
    return <p>Upload a diagram to view</p>;
  }

  return (

    <TransformWrapper
      centerOnInit
      minScale={1}
      wheel={{ step: 0.1 }}
    >

      {({ zoomIn, zoomOut, resetTransform }) => (

        <>

          <div className="controls">
            <button onClick={() => zoomIn()}>Zoom In</button>
            <button onClick={() => zoomOut()}>Zoom Out</button>
            <button onClick={() => resetTransform()}>Reset</button>
            <button onClick={onDelete}>Delete</button>
          </div>

          <TransformComponent wrapperClass={image ? "viewer-wrapper" : ""}>

            <img
              src={image}
              alt="diagram"
              className="diagram-image"
            />

          </TransformComponent>

        </>

      )}

    </TransformWrapper>

  );

};

export default DiagramViewer;