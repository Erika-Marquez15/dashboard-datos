import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

function GraficaVentas({ datos }) {
  return (
    <div className="contenedor-grafica">

      <h2>Ventas por producto</h2>

      {datos.length > 0 ? (

        <ResponsiveContainer width="100%" height={350}>

          <BarChart data={datos}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="producto" />

            <YAxis
              width={80}
              tickFormatter={(valor) =>
                `$${valor.toLocaleString("es-MX")}`
              }
            />

            <Tooltip
              formatter={(valor) =>
                `$${Number(valor).toLocaleString("es-MX")}`
              }
            />

            <Bar
              dataKey="total"
              name="Ventas"
              fill="#2563eb"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      ) : (
        <p>No hay datos para mostrar.</p>
      )}

    </div>
  );
}

export default GraficaVentas;