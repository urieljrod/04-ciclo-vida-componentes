import React, { useState, useEffect, useMemo } from 'react';
import { Planeta } from './Planeta';


export const App = () => {

  const [distancia, setDistancia] = useState(0);
  const [combustible, setCombustible] = useState(100);
  const [estadoNave, setEstadoNave] = useState("En órbita");
  const [planetasVisitados, setPlanetasVisitados] = useState([]);

  useEffect(() => {
    console.log("¡El panel de control está listo!");

    const intervalo = setInterval(() => {
      setDistancia(d => d + 10);
      setCombustible(c => Math.max(c - 5, 0));
    }, 1000);

    return () => {
      clearInterval(intervalo);
      console.log("El panel de control se ha apagado.");
    };
  }, []);

  useEffect(() => {
    console.log("¡Combustible actualizado!");
  }, [combustible]);

  const mensajeEstado = useMemo(() => {
    console.log("Calculando estado...");
    return `Estado actual: ${estadoNave}`;
  }, [estadoNave]);

  const aterrizar = () => {
    const planeta = `Planeta ${planetasVisitados.length + 1}`;

    setEstadoNave("Aterrizando");
    setPlanetasVisitados([...planetasVisitados, planeta]);
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>
      <h1>🚀 Panel de Control Espacial</h1>

      <h2>Distancia: {distancia} km</h2>
      <h2>Combustible: {combustible}%</h2>
      <h2>{mensajeEstado}</h2>

      <button onClick={aterrizar}>
        Aterrizar
      </button>

      <h3>Planetas visitados</h3>
      {planetasVisitados.map((planeta, index) => (
        <Planeta key={index} nombre={planeta} />
      ))}
    </div>
  );
};
