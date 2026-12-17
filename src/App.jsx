import { useState, useEffect } from 'react';

import DashboardLayout from './components/DashboardLayout';
import TarjetaMetrica from './components/TarjetaMetrica';
import TablaDatos from './components/TablaDatos';
import PanelAnalitico from './components/PanelAnalitico';
import PanelFiltros from './components/PanelFiltros';

import GraficaVentas from './components/GraficaVentas';

import {
  obtenerDatosVisualizacion,
  procesarDatos
} from './services/dataService';

import './App.css';

function App() {

  const [datos, setDatos] = useState([]);
  const [datosFiltrados, setDatosFiltrados] = useState([]);
  const [cargando, setCargando] = useState(true);

  const [filtros, setFiltros] = useState({
    categoria: 'Todas',
    fecha: ''
  });

  useEffect(() => {
    async function cargarDatos() {
      const respuesta = await obtenerDatosVisualizacion();
      const datosProcesados = procesarDatos(respuesta);

      setDatos(datosProcesados);
      setCargando(false);
    }

    cargarDatos();
  }, []);

  useEffect(() => {
    const resultado = datos.filter((item) => {

      const coincideCategoria =
        filtros.categoria === 'Todas' ||
        item.categoria === filtros.categoria;

      const coincideFecha =
        filtros.fecha === '' ||
        item.fecha === filtros.fecha;

      return coincideCategoria && coincideFecha;
    });

    setDatosFiltrados(resultado);

  }, [filtros, datos]);

  const totalVentas = datosFiltrados.reduce(
    (acumulador, item) => acumulador + item.total,
    0
  );

  const totalProductos = datosFiltrados.reduce(
    (acumulador, item) => acumulador + item.cantidad,
    0
  );

  const tiposProductos = datosFiltrados.length;

  return (
    <DashboardLayout
      filtros={
        <PanelFiltros
          filtros={filtros}
          setFiltros={setFiltros}
        />
      }
    >

      <section id="ventas">

        <h1>Dashboard de Ventas</h1>

        {cargando ? (
          <h2>Cargando datos...</h2>
        ) : (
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
        )}

      </section>

      <section id="graficas">
        {!cargando && (
          <GraficaVentas datos={datosFiltrados} />
        )}
      </section>

      <section id="tabla">

        {datosFiltrados.length > 0 ? (
          <TablaDatos datos={datosFiltrados} />
        ) : (
          !cargando && <p>No se encontraron resultados.</p>
        )}

      </section>

      <section id="clima">
        <PanelAnalitico />
      </section>

    </DashboardLayout>
  );
}

export default App;