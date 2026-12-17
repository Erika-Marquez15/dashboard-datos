import { useRef, useEffect } from 'react';
import * as d3 from 'd3';

function GraficoTendencia({ datos }) {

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
        left: 85
    };

    svg.attr('viewBox', `0 0 ${ancho} ${alto}`)
       .attr('width', '100%');

    // Escala horizontal
    const x = d3.scalePoint()
      .domain(datos.labels)
      .range([margen.left, ancho - margen.right])
      .padding(0.3);

    // Escala vertical
    const y = d3.scaleLinear()
      .domain([
        d3.min(datos.values) - 2,
        d3.max(datos.values) + 2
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
            .ticks(6)
            .tickFormat(valor => `${valor}°C`)
      );

    // Línea de tendencia
    const linea = d3.line()
      .x((valor, i) => x(datos.labels[i]))
      .y(valor => y(valor))
      .curve(d3.curveMonotoneX);

    svg.append('path')
      .datum(datos.values)
      .attr('fill', 'none')
      .attr('stroke', '#2563eb')
      .attr('stroke-width', 3)
      .attr('d', linea)
      .attr('opacity', 0)
      .transition()
      .duration(800)
      .attr('opacity', 1);

    // Puntos interactivos
    const puntos = svg.selectAll('circle')
      .data(datos.values)
      .enter()
      .append('circle')
      .attr('cx', (valor, i) => x(datos.labels[i]))
      .attr('cy', valor => y(valor))
      .attr('r', 5)
      .attr('fill', '#2563eb');

    puntos.append('title')
      .text((valor, i) =>
        `${datos.labels[i]}: ${valor} °C`
      );

    puntos
      .on('mouseenter', function () {
        d3.select(this)
          .attr('r', 8)
          .attr('fill', '#f97316');
      })
      .on('mouseleave', function () {
        d3.select(this)
          .attr('r', 5)
          .attr('fill', '#2563eb');
      });

  }, [datos]);

  return (
    <div className="grafico-d3">

      <h2>Tendencia de temperatura máxima</h2>

      {datos?.labels?.length > 0 ? (
        <svg ref={svgRef}></svg>
      ) : (
        <p>No hay datos disponibles.</p>
      )}

    </div>
  );
}

export default GraficoTendencia;