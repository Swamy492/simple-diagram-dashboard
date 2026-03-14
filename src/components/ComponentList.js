import React, { useState } from "react";

function ComponentList({ components }) {

  const [selectedComponent, setSelectedComponent] = useState(null);

  return (
    <div>

      <h2>Components</h2>

      {components.map((component) => (
        <div
          key={component.id}
          className="component-item"
          onClick={() => setSelectedComponent(component.id)}
          style={{
            padding: "10px",
            borderBottom: "1px solid #eee",
            cursor: "pointer",
            backgroundColor:
              selectedComponent === component.id ? "#dbeafe" : "white"
          }}
        >
          {component.name}
        </div>
      ))}

    </div>
  );
}

export default ComponentList;