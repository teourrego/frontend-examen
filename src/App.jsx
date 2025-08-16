import ComponenteUno from "./ComponenteUno";
import ComponenteDos from "./ComponenteDos";
import ComponenteTres from "./ComponenteTres";
import "./index.css";

function App() {
  return (
    <div className="contenedor">
      <ComponenteUno />
      <div className="derecha">
        <ComponenteDos />
        <div className="tres-contenedores">
          <ComponenteTres titulo="TÍTULO" />
          <ComponenteTres titulo="TÍTULO" />
          <ComponenteTres titulo="TÍTULO" />
        </div>
      </div>
    </div>
  );
}

export default App;