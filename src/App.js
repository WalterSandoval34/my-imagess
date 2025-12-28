import React, { useState } from "react";
import ImageD from "./Components/ImageD";
import Buttons from "./Components/Buttons";

const IMAGENES = {
  img1: "https://th.bing.com/th/id/R.2d50ad30eac05aca86df520feaa8a012?rik=tttiioXQqUiCmQ&pid=ImgRaw&r=0",
  img2: "https://img.freepik.com/premium-photo/tree-with-sun-setting-it_873391-36.jpg",
  img3: "https://img.freepik.com/premium-photo/sunset-with-reflection-tree_662214-187453.jpg",
};

function App() {
  const [imagenActual, setImagenActual] = useState(IMAGENES.img1);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      
      <Buttons setImagenActual={setImagenActual} IMAGENES={IMAGENES} />

      
      <ImageD imagen={imagenActual} />
    </div>
  );
}

export default App;
