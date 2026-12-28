import test from "node:test";
import assert from "node:assert/strict";
import { medir } from "./medir-recorrido.mjs";

const fin = "2026-12-22";
const corte = {ultimo:fin,reciente:{ini:fin,fin,totales_cl:[{keys:[fin],clicks:1,impressions:17}]}};
const verificado = {ini:fin,fin,origen:"web_0kbot",agenda_clic:4,reservas_confirmadas:2,reuniones_realizadas:1};
test("no infiere reservas a partir de clics", () => {
  assert.match(medir(corte), /Reservas confirmadas · Sin verificar/);
  assert.match(medir(corte,verificado), /realizadas de esas reservas · 1/);
  assert.match(medir(corte,{...verificado,reuniones_realizadas:0}), /realizadas de esas reservas · 0/);
});
test("rechaza datos personales, resultados sin origen y cruces inválidos", () => {
  for(const parcial of [{fin:"2026-12-21"}, {correo:"dato"}, {origen:"otro"}, {reuniones_realizadas:3}, {agenda_clic:-1}])
    assert.throws(()=>medir(corte,{...verificado,...parcial}));
  assert.throws(()=>medir({...corte,ultimo:"2026-12-20"}));
});

test("distingue explorar un rubro, elegir un tema y salir a la agenda directa", () => {
  const datos = {...verificado, rubro_elegido:3, problema_elegido:1, agenda_proyecto_directo:2};
  const informe = medir(corte,datos);
  assert.match(informe,/Selecciones de rubro · 3/);
  assert.match(informe,/Selecciones de problema · 1/);
  assert.match(informe,/De ellos, proyectos directos · 2/);
  assert.throws(()=>medir(corte,{...datos,agenda_proyecto_directo:5}));
});
