function PanelFiltros({ filtros, setFiltros }) {

  function limpiarFiltros() {
    setFiltros({
      categoria: 'Todas',
      fecha: '',
      dias: 7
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

      <label htmlFor="fecha">Fecha de venta</label>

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

      <label htmlFor="dias">Periodo climático</label>

      <select
        id="dias"
        value={filtros.dias}
        onChange={(e) =>
          setFiltros({
            ...filtros,
            dias: Number(e.target.value)
          })
        }
      >
        <option value={3}>Próximos 3 días</option>
        <option value={5}>Próximos 5 días</option>
        <option value={7}>Próximos 7 días</option>
      </select>

      <button onClick={limpiarFiltros}>
        Limpiar filtros
      </button>

    </div>
  );
}

export default PanelFiltros;