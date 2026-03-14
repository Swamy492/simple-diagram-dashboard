import React, { useState } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";

function Dashboard() {

  const [image, setImage] = useState(null);

  const components = [
    { id: 1, name: "Resistor" },
    { id: 2, name: "Capacitor" },
    { id: 3, name: "Diode" },
    { id: 4, name: "Transistor" }
  ];

  return (
    <div>

      <h1>Simple Diagram Dashboard</h1>

      <UploadBox setImage={setImage} />

      <div className="dashboard-container">

        <div className="viewer">
          <DiagramViewer image={image} />
        </div>

        <div className="sidebar">
          <ComponentList components={components} />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;