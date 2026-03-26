import React, { useEffect } from 'react';

export const Planeta = ({ nombre }) => {

  useEffect(() => {
    console.log(`¡El planeta ${nombre} ha aparecido!`);

    return () => {
      console.log(`¡El planeta ${nombre} ha desaparecido!`);
    };
  }, []);

  return (
    <div style={{
      margin: "10px",
      padding: "10px",
      background: "#eee",
      borderRadius: "5px"
    }}>
      🌍 {nombre}
    </div>
  );
};