function PanelFiltros({ filtros, setFiltros }) {

  function limpiarFiltros() {
    setFiltros({
      categoria: 'Todas',
      fecha: ''
    });
  }

  return (
    <div className="panel-filtros">

      <label htmlFor="categoria">Categoría</label>

      <select
        id="categoria"
        value={filtros.categoria}
        onChange={(e) =>
          setFiltros({
            ...filtros,
            categoria: e.target.value
          })
        }
      >
        <option value="Todas">Todas</option>
        <option value="Computadoras">Computadoras</option>
        <option value="Accesorios">Accesorios</option>
        <option value="Pantallas">Pantallas</option>
      </select>

      <label htmlFor="fecha">Fecha</label>

      <input
        id="fecha"
        type="date"
        value={filtros.fecha}
        onChange={(e) =>
          setFiltros({
            ...filtros,
            fecha: e.target.value
          })
        }
      />

      <button onClick={limpiarFiltros}>
        Limpiar filtros
      </button>

    </div>
  );
}

export default PanelFiltros;