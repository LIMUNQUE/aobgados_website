import { useState, useEffect } from 'react';

export function useAbogados() {
  const [abogados, setAbogados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/abogados.csv')
      .then((res) => res.text())
      .then((csvText) => {
        const lines = csvText.trim().split('\n');
        const parsedData = lines.slice(1).map((line) => {
          // Expresión regular para separar por comas ignorando las que están dentro de comillas
          const values = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
          return {
            id: Number(values[0]),
            nombre: values[1] ? values[1].replace(/^"|"$/g, '') : '',
            especialidad: values[2] ? values[2].replace(/^"|"$/g, '') : '',
            ciudad: values[3] ? values[3].replace(/^"|"$/g, '') : '',
            provincia: values[4] ? values[4].replace(/^"|"$/g, '') : '',
            rating: Number(values[5] || 0),
            casos: Number(values[6] || 0),
            iniciales: values[7] ? values[7].replace(/^"|"$/g, '') : '',
            color: values[8] ? values[8].replace(/^"|"$/g, '') : '',
            verificado: values[9] === 'true',
            destacado: values[10] === 'true',
            bio: values[11] ? values[11].replace(/^"|"$/g, '') : ''
          };
        });
        setAbogados(parsedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error cargando CSV:', err);
        setError(err);
        setLoading(false);
      });
  }, []);

  return { abogados, loading, error };
}
