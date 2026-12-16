function TablaDatos({ datos }) {
  return (
    <div className="contenedor-tabla">
      <h2>Detalle de ventas</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {datos.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.producto}</td>
              <td>{item.cantidad}</td>
              <td>${item.precio.toLocaleString("es-MX")}</td>
              <td>${item.total.toLocaleString("es-MX")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaDatos;