import React, { useState, useEffect } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
import { getComponents } from "../services/api";
import "../App.css";

function Dashboard() {

  const [image, setImage] = useState(null);
  const [filename, setFilename] = useState("");
  const [components, setComponents] = useState([]);

  useEffect(() => {
    getComponents().then((data) => {
      setComponents(data);
    });
  }, []);

  const handleUpload = (img, name) => {
    setImage(img);
    setFilename(name);
  };

    const handleDelete = () => {
        setImage(null);
        setFilename("");
    };

  return (
    <div className="dashboard">

      <h1 className="title">Diagram Dashboard</h1>

      <div className="upload-box">
        <UploadBox onUpload={handleUpload} />
        {filename && <p>Uploaded File: {filename}</p>}
      </div>

      <div className="layout">

        <div className="viewer">
          <DiagramViewer image={image} onDelete={handleDelete} />
        </div>

        <div className="sidebar">
          <ComponentList components={components} />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;