const pasos = [
  ["Conversamos", "En 30 minutos revisamos qué le cuesta tiempo a tu equipo. La reunión es sin costo."],
  ["Diseñamos", "Recibes una propuesta con alcance, plazo y precio cerrado. Tú decides si avanzamos."],
  ["Implementamos", "Probamos la solución con tu equipo y la dejamos funcionando en tus sistemas. Es tuya."],
];

export default function ComoTrabajamosSection() {
  return (
    <details id="como-trabajamos" className="grupo">
      <summary>Cómo trabajamos contigo</summary>
      <ol>
        {pasos.map(([titulo, texto], i) => (
          <li key={titulo}><span>0{i+1}</span><h3>{titulo}</h3><p>{texto}</p></li>
        ))}
      </ol>
    </details>
  );
}
