import React, { useState } from "react";

function DiagramViewer({ image }) {

  const [zoom, setZoom] = useState(1);

  const zoomIn = () => {
    setZoom((prev) => prev + 0.2);
  };

  const zoomOut = () => {
    setZoom((prev) => (prev > 0.4 ? prev - 0.2 : prev));
  };

  const resetZoom = () => {
    setZoom(1);
  };

  return (
    <div>

      <h3>Diagram Viewer</h3>

      <div className="controls">
        <button onClick={zoomIn}>Zoom In</button>
        <button onClick={zoomOut}>Zoom Out</button>
        <button onClick={resetZoom}>Reset</button>
      </div>

      <div className="diagram-container">

        {image ? (
          <img
            src={image}
            alt="diagram"
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "top left"
            }}
          />
        ) : (
          <p>No diagram uploaded</p>
        )}

      </div>

    </div>
  );
}

export default DiagramViewer;