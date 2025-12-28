import React from "react";

function ImageD({ imagen }) {
  return (
    <div style={{ margin: "20px" }}>
      <img
        src={imagen}
        alt="Imagen seleccionada"
        style={{ width: "300px", height: "200px", border: "2px solid #333" }}
      />
    </div>
  );
}

export default ImageD;
