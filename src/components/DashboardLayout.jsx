import Navbar from './Navbar';

function DashboardLayout({ children, filtros }) {
  return (
    <div className="dashboard-layout">

      <aside className="barra-lateral">
        <h2>Menú principal</h2>

        <nav>
          <a href="#ventas">Dashboard de ventas</a>
          <a href="#graficas">Gráficas</a>
          <a href="#tabla">Detalle de ventas</a>
          <a href="#clima">Análisis climático</a>
        </nav>

        <div className="seccion-filtros">
          <h3>Filtros</h3>
          {filtros}
        </div>
      </aside>

      <main className="contenido-principal">
        <Navbar />

        <div className="contenido-dashboard">
          {children}
        </div>
      </main>

    </div>
  );
}

export default DashboardLayout;