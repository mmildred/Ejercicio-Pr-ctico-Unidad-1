import { useState } from "react";

function ButtonState() {
  const [texto, setTexto] = useState("Haz clic aquí");

  const handleClick = () => {
    setTexto("¡Ya cambió el texto!");
  };

  return (
    <button onClick={handleClick}>
      {texto}
    </button>
  );
}

export default ButtonState;
