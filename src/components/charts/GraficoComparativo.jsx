import { useRef, useEffect } from 'react';
import * as d3 from 'd3';

function GraficoComparativo({ datos }) {

  const svgRef = useRef(null);

  useEffect(() => {

    const svg = d3.select(svgRef.current);

    svg.selectAll('*').remove();

    if (!datos || datos.labels.length === 0) return;

    const ancho = 700;
    const alto = 350;

    const margen = {
      top: 30,
      right: 30,
      bottom: 60,
      left: 55
    };

    svg.attr('viewBox', `0 0 ${ancho} ${alto}`)
       .attr('width', '100%');

    // Preparación de datos
    const registros = datos.labels.map((fecha, i) => ({
      fecha,
      maxima: datos.values[i],
      minima: datos.minimas[i]
    }));

    // Escala horizontal
    const x = d3.scaleBand()
      .domain(datos.labels)
      .range([margen.left, ancho - margen.right])
      .padding(0.2);

    // Escala para agrupar las barras
    const xInterna = d3.scaleBand()
      .domain(['maxima', 'minima'])
      .range([0, x.bandwidth()])
      .padding(0.1);

    // Escala vertical
    const y = d3.scaleLinear()
      .domain([
        Math.min(0, d3.min(datos.minimas)),
        Math.max(0, d3.max(datos.values)) + 2
      ])
      .nice()
      .range([alto - margen.bottom, margen.top]);

    // Eje X
    svg.append('g')
      .attr('transform', `translate(0,${alto - margen.bottom})`)
      .call(
        d3.axisBottom(x)
          .tickFormat(fecha => fecha.slice(5))
      );

    // Eje Y
    svg.append('g')
      .attr('transform', `translate(${margen.left},0)`)
      .call(
        d3.axisLeft(y)
          .tickFormat(valor => `${valor}°C`)
      );

    // Agrupación de barras
    const grupos = svg.selectAll('.grupo')
      .data(registros)
      .enter()
      .append('g')
      .attr('class', 'grupo')
      .attr('transform', d =>
        `translate(${x(d.fecha)},0)`
      );

    // Creación de las barras
    const barras = grupos.selectAll('rect')
      .data(d => [
        {
          tipo: 'maxima',
          valor: d.maxima,
          fecha: d.fecha
        },
        {
          tipo: 'minima',
          valor: d.minima,
          fecha: d.fecha
        }
      ])
      .enter()
      .append('rect')
      .attr('x', d => xInterna(d.tipo))
      .attr('width', xInterna.bandwidth())
      .attr('y', y(0))
      .attr('height', 0)
      .attr('rx', 4)
      .attr('fill', d =>
        d.tipo === 'maxima' ? '#f97316' : '#2563eb'
      );

    // Animación
    barras.transition()
      .duration(800)
      .attr('y', d => Math.min(y(0), y(d.valor)))
      .attr('height', d =>
        Math.abs(y(0) - y(d.valor))
      );

    // Información emergente
    barras.append('title')
      .text(d =>
        `${d.fecha} - ${d.tipo}: ${d.valor} °C`
      );

    // Efectos interactivos
    barras
      .on('mouseenter', function () {
        d3.select(this).attr('opacity', 0.7);
      })
      .on('mouseleave', function () {
        d3.select(this).attr('opacity', 1);
      });

  }, [datos]);

  return (
    <div className="grafico-d3">

      <h2>Comparación de temperaturas</h2>

      <div className="leyenda-grafica">
        <span style={{ color: '#f97316' }}>
          ● Temperatura máxima
        </span>

        <span style={{ color: '#2563eb' }}>
          ● Temperatura mínima
        </span>
      </div>

      {datos?.labels?.length > 0 ? (
        <svg ref={svgRef}></svg>
      ) : (
        <p>No hay datos disponibles.</p>
      )}

    </div>
  );
}

export default GraficoComparativo;