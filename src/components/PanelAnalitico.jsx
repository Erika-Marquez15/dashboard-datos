import { useState } from 'react';
import { obtenerSerieDeTiempo } from '../services/dataService';
import TarjetaMetrica from './TarjetaMetrica';

function PanelAnalitico() {

  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  async function consultarDatos() {
    setCargando(true);
    setError('');
    setDatos([]);

    try {
      const resultado = await obtenerSerieDeTiempo();
      setDatos(resultado);

    } catch {
      setError('Error al obtener los datos. Verifica tu conexión.');

    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="panel-analitico">

      <h2>Panel de Análisis Climático</h2>
      <p>Pronóstico del clima de Ciudad de México</p>

      <button
        onClick={consultarDatos}
        disabled={cargando}
      >
        Consultar clima
      </button>

      {cargando && <p>Analizando datos...</p>}

      {error && (
        <p role="alert" style={{ color: 'red' }}>
          {error}
        </p>
      )}

      {datos.length > 0 && (
        <>
          <h3>Pronóstico del día: {datos[0].fecha}</h3>

          <div className="tarjetas">

            <TarjetaMetrica
              titulo="Temperatura máxima"
              valor={`${datos[0].temperaturaMaxima} °C`}
            />

            <TarjetaMetrica
              titulo="Temperatura mínima"
              valor={`${datos[0].temperaturaMinima} °C`}
            />

            <TarjetaMetrica
              titulo="Precipitación"
              valor={`${datos[0].precipitacion} mm`}
            />

          </div>

          <div className="contenedor-tabla">
            <h2>Pronóstico de los próximos 7 días</h2>

            <table>
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Máxima (°C)</th>
                  <th>Mínima (°C)</th>
                  <th>Precipitación (mm)</th>
                </tr>
              </thead>

              <tbody>
                {datos.map((dia) => (
                  <tr key={dia.fecha}>
                    <td>{dia.fecha}</td>
                    <td>{dia.temperaturaMaxima}</td>
                    <td>{dia.temperaturaMinima}</td>
                    <td>{dia.precipitacion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

    </div>
  );
}

export default PanelAnalitico;