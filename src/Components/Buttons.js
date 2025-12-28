import React from "react";

function Buttons({ setImagenActual, IMAGENES }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <button onClick={() => setImagenActual(IMAGENES.img1)}>Imagen 1</button>
      <button onClick={() => setImagenActual(IMAGENES.img2)}>Imagen 2</button>
      <button onClick={() => setImagenActual(IMAGENES.img3)}>Imagen 3</button>
    </div>
  );
}

export default Buttons;
