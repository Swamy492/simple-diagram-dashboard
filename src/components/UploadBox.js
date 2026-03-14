import React from "react";

function UploadBox({ setImage }) {

  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
    }
  };

  return (
    <div className="upload-box">

      <input
        type="file"
        accept="image/png, image/jpeg"
        onChange={handleUpload}
      />

    </div>
  );
}

export default UploadBox;