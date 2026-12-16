import { useState, useEffect } from 'react';

import Navbar from './components/Navbar';
import TarjetaMetrica from './components/TarjetaMetrica';
import TablaDatos from './components/TablaDatos';
import PanelAnalitico from './components/PanelAnalitico';

import {
  obtenerDatosVisualizacion,
  procesarDatos
} from './services/dataService';

import './App.css';

function App() {

  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {

    async function cargarDatos() {
      const respuesta = await obtenerDatosVisualizacion();

      const datosProcesados = procesarDatos(respuesta);

      setDatos(datosProcesados);
      setCargando(false);
    }

    cargarDatos();

  }, []);

  const totalVentas = datos.reduce(
    (acumulador, item) => acumulador + item.total,
    0
  );

  const totalProductos = datos.reduce(
    (acumulador, item) => acumulador + item.cantidad,
    0
  );

  const tiposProductos = datos.length;

  return (
    <div>
      <Navbar />

      <div className="contenedor">

        <h1>Dashboard de Ventas</h1>

        {cargando ? (
          <h2>Cargando datos...</h2>
        ) : (
          <>
            <div className="tarjetas">

              <TarjetaMetrica
                titulo="Ventas totales"
                valor={`$${totalVentas.toLocaleString("es-MX")}`}
              />

              <TarjetaMetrica
                titulo="Unidades vendidas"
                valor={totalProductos}
              />

              <TarjetaMetrica
                titulo="Tipos de productos"
                valor={tiposProductos}
              />

            </div>

            <TablaDatos datos={datos} />
            
            <PanelAnalitico />
          </>
        )}

      </div>
    </div>
  );
}

export default App;