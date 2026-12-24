import { enPrimera, pallets, type Pallet } from "@/lib/frio";
import css from "./frio.module.css";

function Deposito({x, alerta, numero}: {x: number; alerta: boolean; numero: number}) {
  const borde = alerta ? "#e87626" : "#779fea";
  return <g transform={`translate(${x},198)`}>
    <path d="M-152 0 0 76 152 0v10L0 87l-152-77Z" fill="#8aa9e8"/>
    <path d="M-152 0 0-76 152 0 0 76Z" fill="url(#hielo)" stroke={borde}/>
    {[-2,-1,0,1,2].map(i => <g key={i} stroke={borde} opacity=".26">
      <path d={`M${-76+i*25} ${-38-i*12.5}l152 76M${76+i*25} ${-38+i*12.5}l-152 76`}/>
    </g>)}
    <path d="M-152 0v-78L0-154v78Z" fill="url(#pared)" stroke={borde}/>
    <path d="M0-154 152-78V0L0-76Z" fill={alerta ? "#ffdfbd" : "#abcafb"} stroke={borde}/>
    {[1,-1].map(dir => <g key={dir} transform={`scale(${dir},1)`}>
      {Array.from({length:11},(_,i)=><path key={i} d={`M${12.6*(i+1)} ${-154+6.3*(i+1)}v78`} stroke="white" strokeWidth="2" opacity=".44"/>)}
      <path d="M0-154 152-78" stroke={borde} strokeWidth="4"/>
      <path d="M4-148 145-78" stroke="white" strokeWidth="2"/>
      <path d="M0-80 152-4" stroke={borde} strokeWidth="3"/>
    </g>)}
    <g transform="translate(-122 -76) skewY(-26.565)">
      <rect width="88" height="32" rx="3" fill="#638ada"/>
      <rect x="-3" y="-4" width="88" height="32" rx="3" fill="white"/>
      {[13,40,67].map(u=><g key={u} transform={`translate(${u},12)`}>
        <circle r="11" fill="#203e8d"/>
        {[0,90,180,270].map(r=><path key={r} d="M0 0 Q-6-7 0-9 Q7-8 0 0Z" fill="#accfff" transform={`rotate(${r})`}/>)}
        <circle r="2.5" fill="white"/>
      </g>)}
    </g>
    <g transform="translate(94 -86) skewY(26.565)">
      <rect x="-22" y="-9" width="44" height="29" rx="3" fill="#f5faff"/>
      <text y="12" textAnchor="middle" fontSize="21" fontWeight="700" fill="#163c99">C{numero}</text>
    </g>
    <circle cy="-136" r="12" fill={alerta ? "#f39755" : "#16d7fc"} opacity=".35"/>
    <circle cy="-136" r="6" fill={alerta ? "#f56715" : "#0a69fb"} stroke="white" strokeWidth="3"/>
  </g>;
}

function ubicacion(id:Pallet["id"],primera:boolean) {
  switch(id) {
    case "A": return primera ? [110,208] : [505,167];
    case "B": return [216,218];
    case "C": return primera ? [110,208] : [444,216];
    case "D": return [555,221];
  }
}
function Carga({id,color}:{id:string; color:"ambar"|"azul"|"verde"}) {
  const [top,izq,der,base] = {
    azul:["#86bdff","#3979ed","#1743bd","#102d88"],
    ambar:["#ffcf81","#fc903f","#c9551b","#943710"],
    verde:["#73f5df","#14ad9d","#007467","#005252"],
  }[color];
  return <g>
    <path d="M-51 0 0-25 51 0 0 26Z" fill="#103982" opacity=".14" transform="translate(2 5)"/>
    <path d="M-45 0 0-22 45 0v6L0 28-45 6Z" fill="#355384"/>
    <path d="M-45 0 0 22 45 0M-45 6 0 28 45 6" fill="none" stroke="#aec1df" strokeWidth="3"/>
    {[0,-18,-36].map(dy=><g key={dy} transform={`translate(0,${dy})`} stroke="white" strokeWidth=".65">
      <path d="M-41-17 0-37.5 41-17 0 4Z" fill={top}/>
      <path d="M-41-17 0 4V21L-41 0Z" fill={izq}/>
      <path d="M41-17 0 4V21L41 0Z" fill={der}/>
      <path d="M-20.5 10v-17l41-21M20.5 10v-17l-41-21" fill="none" strokeWidth="1.3"/>
    </g>)}
    <rect x="-16" y="-35" width="32" height="31" rx="6" fill="white"/>
    <text y="-11" textAnchor="middle" fontWeight="700" fontSize="24" fill={base}>{id}</text>
  </g>;
}

export function Camaras({min,activa,revisar,ganador,descripcion}: {
  min:number; activa:boolean; revisar:string[]; ganador?:string; descripcion:string;
}) {
  return <svg role="img" aria-label={descripcion} viewBox="0 0 680 302" className={css.escena}>
    <defs>
      <linearGradient id="hielo" x2=".8" y2="1"><stop stopColor="#b7cdff"/><stop offset="1" stopColor="#edfaff"/></linearGradient>
      <linearGradient id="pared"><stop stopColor="#aacafa"/><stop offset="1" stopColor="#e4f3ff"/></linearGradient>
    </defs>
    <Deposito x={175} numero={1} alerta={activa}/>
    <Deposito x={505} numero={2} alerta={false}/>
    <g fill="none">
      <path d="M175 62C251-10 282 78 340 37S450 5 505 62" stroke="#a4cbfa" strokeWidth="2"/>
      <path d="M175 62C243 21 298 80 340 37S462 23 505 62" stroke="#4b99ef" strokeDasharray="4 5"/>
      <circle cx="340" cy="37" r="6" fill="#1845e5" stroke="white" strokeWidth="3"/>
    </g>
    {pallets.map(p => {
      const [x,y] = ubicacion(p.id,enPrimera(p,min));
      return <g key={p.id} className={css.carga} style={{transform:`translate(${x}px, ${y}px)`}}>
        <Carga id={p.id} color={p.id===ganador ? "verde" : revisar.includes(p.id) ? "ambar" : "azul"}/>
      </g>;
    })}
  </svg>;
}
