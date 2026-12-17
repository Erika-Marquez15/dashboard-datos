import { useState, useMemo } from 'react';
import Navbar from './Navbar';
import PanelAnalitico from './PanelAnalitico';
import GraficoTendencia from './charts/GraficoTendencia';
import GraficoComparativo from './charts/GraficoComparativo';

import { formatearParaGrafico } from '../services/dataService';

function DashboardLayout({ children, filtros, dias = 7 }) {

  // Estado compartido de los datos climáticos
  const [datosClima, setDatosClima] = useState([]);

  // Filtrado de datos según el periodo seleccionado
  const datosFiltrados = useMemo(() => {
    return datosClima.slice(0, dias);
  }, [datosClima, dias]);

  // Preparación de datos para las gráficas D3.js
  const datosGraficos = useMemo(() => {
    return formatearParaGrafico(datosFiltrados);
  }, [datosFiltrados]);

  return (
    <div className="dashboard-layout">

      {/* Barra lateral */}
      <aside className="barra-lateral">

        <h2>Menú principal</h2>

        <nav>
          <a href="#ventas">Dashboard de ventas</a>
          <a href="#graficas">Gráficas</a>
          <a href="#tabla">Detalle de ventas</a>
          <a href="#clima">Análisis climático</a>
          <a href="#graficas-clima">Gráficas climáticas</a>
        </nav>

        {/* Panel de filtros */}
        <div className="seccion-filtros">
          <h3>Filtros</h3>
          {filtros}
        </div>

      </aside>

      {/* Contenido principal */}
      <main className="contenido-principal">

        {/* Encabezado */}
        <Navbar />

        <div className="contenido-dashboard">

          {/* Componentes de ventas */}
          {children}

          {/* Panel de análisis climático */}
          <section id="clima">

            <PanelAnalitico
              datos={datosFiltrados}
              setDatos={setDatosClima}
            />

          </section>

          {/* Gráficas climáticas con D3.js */}
          <section id="graficas-clima">

            <h2>Visualización avanzada de datos climáticos</h2>

            <div className="graficas-climaticas">

              {/* Gráfica de líneas */}
              <GraficoTendencia
                datos={datosGraficos}
              />

              {/* Gráfica de barras */}
              <GraficoComparativo
                datos={datosGraficos}
              />

            </div>

          </section>

        </div>

      </main>

    </div>
  );
}

export default DashboardLayout;