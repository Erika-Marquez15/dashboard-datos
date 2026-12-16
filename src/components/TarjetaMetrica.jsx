function TarjetaMetrica({ titulo, valor }) {
  return (
    <div className="tarjeta">
      <h3>{titulo}</h3>
      <h2>{valor}</h2>
    </div>
  );
}

export default TarjetaMetrica;