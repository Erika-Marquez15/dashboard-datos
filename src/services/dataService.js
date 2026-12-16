import ventas from "../data/ventas.json";
import apiClient from './apiClient';

export async function obtenerDatosVisualizacion() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(ventas);
    }, 1000);
  });
}

export function procesarDatos(datos) {
  return datos.map((item) => ({
    ...item,
    total: item.cantidad * item.precio
  }));
}

export async function obtenerSerieDeTiempo() {
  const respuesta = await apiClient.get('/forecast', {
    params: {
      latitude: 19.4326,
      longitude: -99.1332,
      daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum',
      timezone: 'auto',
      forecast_days: 7
    }
  });

  const diario = respuesta.data.daily;

  return diario.time.map((fecha, index) => ({
    fecha: fecha,
    temperaturaMaxima: diario.temperature_2m_max[index],
    temperaturaMinima: diario.temperature_2m_min[index],
    precipitacion: diario.precipitation_sum[index]
  }));
}