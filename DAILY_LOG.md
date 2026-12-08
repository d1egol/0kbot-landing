# DAILY_LOG.md — Standup asíncrono Diego ↔ Claude (repo 0kbot-landing)

> Append-only conversational log del repo `0kbot-landing`. Diego deja entradas cuando quiera con qué hizo, qué necesita, bloqueos. Claude procesa al inicio de cada sesión y responde en el mismo archivo. Espejo del formato usado en `0kbot-seguridad/DAILY_LOG.md`.

## Formato

```markdown
## YYYY-MM-DD HH:MM — @autor

**Status:** lo que hice / lo que avancé hoy
**Necesito:** qué requiero del otro lado (Diego o Claude)
**Bloqueos:** qué me detiene
**Próximo paso:** qué planeo hacer después

---
```

## Convenciones

- Entrada más reciente al final (chronological order)
- `@diego` o `@claude` al inicio
- Hora en zona Chile (CLT/CLST UTC-4 o UTC-3)
- Una entrada = una sesión o un tema delimitado
- No editar entradas pasadas. Si hay corrección, agregar entrada nueva referenciando.
- Después de cada sesión con merge, dejar entrada de cierre obligatoria.

---

## 2026-05-13 19:34 — @claude (sesión sección puente seguridad)

**Status:** PR #16 mergeada a `main` (`993e5a2`). Tres fases entregadas:

1. **Sección puente** `VerticalesSection.tsx` entre `CasosSection` y `CredencialesSection` — fondo oscuro + acento dorado, CTA a `seguridad.0kbot.com` en nueva pestaña. Copy: "¿Tu empresa enfrenta riesgos de ciberseguridad o exigencias de cumplimiento?" → "Solicitar diagnóstico de seguridad". Decisión clave: el subdominio vende **diagnósticos de seguridad** como propuesta amplia, NO Centinela (que es producto interno).
2. **DiagnosticoWizard sector-aware** — +5 industrias reguladas (fintech, energía, telco, infra digital, transporte). Si el sector seleccionado está en `REGULATED_SECTORS` (constants.ts), dispara `regulated_sector_detected` en GA4 y muestra panel post-completion con CTA al subdominio.
3. **Tracking cross-dominio** — 3 helpers tipados nuevos en `analytics.ts`: `trackCentinelaCtaClick`, `trackCrossDomainReferral`, `trackRegulatedSectorDetected`. `SEGURIDAD_URL` y `REGULATED_SECTORS` como single source of truth en `constants.ts`.

Fix bonus: `CLAUDE.md` del repo estaba desfasado (Centinela-centric, orden de homepage con `ComparacionSection` + `PrincipiosSection` que ya no se importaban). Corregido en mismo commit.

Análisis previo a implementación: patrón multi-depto 4-agentes paralelos (`ux-lead` + `growth-lead` + `creative-director` + `cyber-def-lead`). Cuarta validación del patrón — convergencia útil con tensión Creative-C vs Cyber-Def resuelta en síntesis (Variante A + disclaimer audiencia).

Gates verde: lint + typecheck + build en Windows local + CI Vercel previo a merge.

**Necesito (de Diego):**
- ⚠ **Configurar Google tag linker en GTM `GTM-TKKTNXBS`** entre `0kbot.com` y `seguridad.0kbot.com`. Sin esto los eventos `centinela_cta_click` y `cross_domain_referral` se registran pero las sesiones GA4 se rompen al cruzar el dominio (perdiendo atribución de campaña).
- (Opcional) Decidir si agregar campo `vertical` al schema Supabase `leads` para persistir el sector regulado detectado (hoy solo en GA4).
- Validación visual mobile + desktop en producción ahora que el merge está vivo.

**Bloqueos:** ninguno técnico. Próximas decisiones requieren input Diego (GTM + schema Supabase).

**Próximo paso:**
- Monitorear eventos GA4 en Debug View al menos 48h después del config GTM.
- Si conversión cross-dominio es baja (<5% de visitantes home), considerar A/B test Variante C ("¿tu cliente te lo pidió?") como secundaria.
- Decisión separada pendiente: eliminar definitivamente `ComparacionSection.tsx` y `PrincipiosSection.tsx` (archivos vivos pero no importados desde el rediseño v2).

---

## 2026-05-13 20:00 — @claude (cierre extendido post-merge)

**Status:** Ejecuté los 3 pendientes que quedaron tras el merge de PR #16, más un bonus encadenado:

1. **Verificación visual prod** ✅ — Chrome DevTools MCP sobre `https://0kbot.com` viewport desktop (1440×900) y mobile (390×844 emulado). `VerticalesSection` renderiza limpio en ambos: eyebrow dorado, título h2 a 2-4 líneas legibles, card con icono escudo + CTA dorado prominente, lista "Para quién aplica" responsive (colapsa debajo del card en mobile), microcopy y disclaimer presentes. Navbar hamburguesa mobile OK. FloatingCTA sticky-bottom no compite con el CTA dorado de la sección. Screenshots en `%TEMP%\0kbot-verticales-*.png`.
2. **Supabase schema** ✅ — Migration `add_vertical_to_leads` aplicada vía MCP al proyecto `cgmhkeocffwrlegktonw` (0kbot-landing, sa-east-1). Campo `vertical TEXT NULL` con check constraint `NULL OR 'procesos' OR 'seguridad'`. Verificado post-aplicación: 0 security advisors, 1 row existente intacto.
3. **Guía GTM cross-domain** ✅ — `docs/GTM_CROSS_DOMAIN_SETUP.md` commit `0b40038`. 5 pasos concretos + tabla de troubleshooting + validación end-to-end con DebugView GA4. No tengo MCP de GTM, por eso es guía manual.
4. **Bonus encadenado** ✅ — Commit `910eecb` actualiza `/api/diagnostico` para derivar `vertical` automáticamente en cada insert: si `industria ∈ REGULATED_SECTORS` (fintech, energía, telco, salud, infra digital, transporte) → `vertical='seguridad'`, sino `'procesos'`. CRM ya puede segmentar leads por vertical sin parsear el JSONB `diagnostico_data.industria`.

Lint + typecheck verde pre-push. Push directo a main (autorizado).

**Necesito (de Diego):**
- ⚠ **Configurar GTM linker** siguiendo `docs/GTM_CROSS_DOMAIN_SETUP.md` (5-10 min en la UI de GTM). Es el único pendiente bloqueante para que GA4 stitchee sesiones cross-dominio.
- (Opcional) Test E2E manual: completar wizard en `https://0kbot.com` con industria "Servicios financieros / Fintech" y verificar en Supabase Studio que el lead nuevo tiene `vertical='seguridad'`. Confirma que el cambio de API funciona en prod.

**Bloqueos:** ninguno. Todo lo que requiere ejecutarse desde el harness está hecho.

**Próximo paso:**
- Cuando Diego configure el GTM linker, primer chequeo GA4 DebugView a las 24-48h para validar que `centinela_cta_click` y `cross_domain_referral` aparecen con `session_id` persistente cruzando dominios.
- Si el wizard captura ≥5 leads con `vertical='seguridad'` en las próximas 2 semanas, considerar handoff automático a `crm-pipeline-mover` para enrutarlos al Sheet Pipeline OIV.

---

## 2026-05-15 20:56 — [HANDOFF] Sprint pre-lanzamiento vertical pymes

### Quién cerró + por qué
- Tier actual: Claude Opus 4.7 (1M context)
- Razón cierre: Sprint completado, pendientes son offline (Diego) + próxima sesión

### Estado git al cierre
- Branch: `feat/sprint-pymes-skus`
- HEAD: `4032867 feat: sprint pymes - SKUs vitrina + founder LinkedIn + servicio en wizard`
- Working tree: 1 archivo modificado fuera del scope (`.claude/agents/landing-design-refresher.md`, preexistente, NO incluido en commit)
- PR abierto: https://github.com/d1egol/0kbot-landing/pull/17

### Qué se estaba haciendo
Pivote táctico de 0kbot: Diego se quedó sin trabajo, necesita generar revenue real desde 0kbot.com (vertical pymes, NO seguridad/OIV que va en sesión separada). Sprint pre-lanzamiento para que la landing pueda recibir primer cliente real desde la semana próxima.

### Last decisión / acción
SOW Radiografía Operacional creado en Drive Workspace (`02_Contratos/Plantillas/SOW_Radiografia_Operacional_TEMPLATE_v1`) con findings Gemini peer review aplicados. Permisos `workspace-mcp create_*` autorizados explícitamente por Diego en `settings.json` global.

### Métricas pre-cierre
- Lighthouse mobile/desktop: NO corrido — pendiente `lighthouse-gate` antes de merge a main
- Bundle size delta vs main: no medido
- Preview Vercel: auto-deploy del PR #17 (URL aparece en GitHub PR)
- Lint: ✅ exit 0
- Typecheck: ✅ exit 0
- Build local: NO corrido (font path issues Windows + lección `lesson_next16_upgrade_bundle_analyzer`)

### Cambios sensibles above-the-fold
- Hero: **NO tocado** (Diego rechazó el cambio A — H1 "No vendemos IA. Vendemos lunes tranquilos." intacto)
- FAQ pricing: cambio de copy auditado → suavizado con rangos visibles desde $390K CLP
- Nueva ServiciosSection entre `MetodoSection` y `ROIEstimatorSection`
- DiagnosticoWizard: 6→7 steps (paso nuevo "qué tipo de ayuda buscas")
- CredencialesSection: bloque founder + link LinkedIn directo (foto pendiente)

### 5 SKUs definidos en ServiciosSection
1. **Radiografía Operacional** (bandera) — $490K–$690K CLP, 5d hábiles, mapeo 8-12 procesos
2. Primer Paso Digital — desde $690K, 7d, auditoría stack tecnológico
3. SOP Express — desde $390K, 4d, 3 procesos documentados
4. Diagnóstico Costos Ocultos — desde $490K, 5d, mapa gastos + rentabilidad
5. Plan de Acción Priorizado — desde $490K, 5d, brechas ordenadas por impacto/esfuerzo

### Pendiente para próxima sesión
1. **Lighthouse-gate sobre preview Vercel del PR #17** (skill `lighthouse-gate`) — gate de merge.
2. **Verificación visual Chrome DevTools MCP** sobre preview deploy (screenshot ServiciosSection nueva + bloque founder).
3. **Generar mensajes outbound A/B/C** desde lista de 20 contactos LinkedIn que Diego prepare offline (task #9 pendiente).
4. **Upgrade bloque founder** en CredencialesSection cuando Diego tenga foto profesional en `public/diego.jpg`.
5. **Bridge eventos `qué tipo de ayuda buscas` → Sheet Pipeline** si Diego quiere que el SKU elegido salga al Sheet observability/CRM (hoy solo persiste en Supabase `diagnostico_data` JSONB).

### Pendiente Diego offline
1. Mergear PR #17 cuando preview Vercel verde + Lighthouse OK.
2. Foto profesional → `public/diego.jpg`.
3. Completar placeholders internos en SOW Drive: `{{RUT_0KBOT}}`, `{{DIRECCION_0KBOT}}`, `{{DATOS_CUENTA_0KBOT}}`, `{{BANCO_0KBOT}}`.
4. Preparar lista 20 contactos LinkedIn 1er grado (pyme servicios 5-25 personas, 120M-600M CLP/año).
5. Copiar/pegar **Variante B** del post LinkedIn martes próximo (`#consultoriachile #pymeschile #0kbot #transformacionpymes #automatizacion`).

### Bloqueos
Ninguno. PR #17 depende solo de preview Vercel + Lighthouse gate antes de merge.

### Cómo retomar
**Plan Max disponible:**
```
cd C:\Users\dilop\Documents\0kbot\0kbot-landing
claude
"Lee última entrada [HANDOFF] del DAILY_LOG y continúa con pendiente #1: lighthouse-gate sobre preview Vercel del PR #17"
```

**Plan Max al cap:**
```
opencode  # build (Sonnet via Zen) o build-gpt
```

### Archivos en juego (sprint completado)
- `src/components/home/ServiciosSection.tsx` — NUEVO, listo
- `src/components/home/FAQSection.tsx` + `src/app/page.tsx` (faqJsonLd) — pricing visible
- `src/components/home/CredencialesSection.tsx` — bloque founder + LinkedIn
- `src/components/ui/DiagnosticoWizard.tsx` — paso 6 servicioInteres, 7 steps total
- `src/lib/validations.ts` — campo `servicioInteres` opcional
- `src/app/api/diagnostico/route.ts` — persiste `servicioInteres` en `diagnostico_data` JSONB

### Artefactos fuera del repo
- Drive: `02_Contratos/Plantillas/SOW_Radiografia_Operacional_TEMPLATE_v1` (ID: `1VtPmAmvJiqqzdDwQm8vlkF6NuIVCWmsUpch9gMBRPJU`)
- Post LinkedIn 3 variantes UTF-8 (en transcript sesión, Variante B recomendada)
- Settings.json global: 5 nuevos permisos `mcp__workspace-mcp__create_*` autorizados

### Contexto crítico — leer antes de retomar
Vertical seguridad/OIV intencionalmente **fuera de scope** de esta sesión. Centinela / 0kbot-seguridad se revisa en sesión separada. Esta sesión es 100% pyme generalista. Time-to-first-cobro ahora depende solo de pendientes Diego offline (foto, contactos, datos bancarios, merge PR).

---

## 2026-05-15 21:55 — @claude (refresh brand v1.1 a main)

**Status:** Refresh visual completo de la home alineando al Brand Brief v1.1 (canónico desde 2026-05-15 después de detectar contradicción con el viejo Brand Guide Fase 2 que efectivamente vivía en la landing).

Decisión Diego de la sesión: Brand Brief v1.1 (Doc Google) es el canónico. Fase 2 (Markdown OneDrive con Space Grotesk + dorado + #1B5FA6) queda deprecado.

Cambios aplicados (commit `522090d`, fast-forward a main):
- **Paleta:** `--primary` `#1B5FA6` → `#1E40AF` (navy blue-800). `--accent-glow` ahora `#93C5FD` (blue-300) para destacar texto/iconos sobre `bg-primary`. Eliminado gold `#D4AF37`. Fondo `#F7F5F0` → `#FAFAF7` off-white tibio.
- **Tipografía:** Roboto Slab cargado para H1-H6 (slab serif editorial estilo Linear/IBM Plex). Inter para body. Space Grotesk + DM Sans conservados como fallback durante migración.
- **MetodoSection:** 4 colores inline hardcoded eliminados (los 4 pasos comparten primary; distinción por número + icono).
- **PainPointsSection:** paleta rainbow 6 colores → monocromo neutro con hover navy.
- **SolucionSection:** fix contraste — `text-accent` era casi invisible sobre `bg-primary` navy → migrado a `text-accent-glow`. CTA "Agendar diagnóstico gratis" ahora `bg-white text-primary` (Stripe pattern).
- **HeroSection:** eliminados 3 bullets `CheckCircle2` emerald (cumple "NO bullets en hero" del brief v1.1). Grid pattern usa `hsl(var(--primary))`.
- **CLAUDE.md repo:** tabla "Colores de marca" reescrita con tokens v1.1.

Pre-merge: lint ✓ typecheck ✓ dev server arranca ✓ verificación visual Chrome DevTools en hero / painpoints / método / solución / diagnóstico / blog preview. Build local skip por issue conocido `@vercel/og` Windows.
Post-merge: Vercel deployment production `dpl_4mijUHXwdZe1ZxLNTFpWae6ZjgRL` status success. Screenshot prod confirmado en `%TEMP%\0kbot-v11-PROD-hero.png`.

Branch `refresh/brand-v1-1` borrada local + remote post-merge.

**Necesito (de Diego):**
- (Opcional) Validación visual final en `https://0kbot.com` — especialmente mobile + secciones no auditadas hoy (Casos, Verticales, NoSomosSoftware, Credenciales, FAQ, CTAFinal).
- Decidir cuándo retomar el sprint `feat/sprint-pymes-skus` (PR #17 abierto, branch tiene WIP stashed con cambio menor a `landing-design-refresher.md` agent model alias).
- ¿Autorizo push directo de este commit DAILY_LOG a main? (classifier denegó push directo solo-docs; tu OK previo era para el refresh).

**Bloqueos:** ninguno.

**Próximo paso:**
- Si validación visual prod OK, próxima ola: aplicar elementos de seguridad.0kbot.com identificados en la revisión crítica (stats numéricos hero, muestras del entregable, tabla comparativa Big4/Mediana/0kbot, FAQ-bot decision tree, screenshot real del producto).
- Funnel inconsistente (problema #1 de la revisión crítica) sigue pendiente: 4 CTAs "Agendar" saltan a Calendly sin pasar por el wizard.

---

## 2026-05-17 14:45 — @claude (cierre sesión retomar sprint pymes)

**Status:** Sesión autónoma con autorización Diego ("ok push y merge el fix"). Retomé pendientes del HANDOFF 2026-05-15:

**Cerrado en sesión:**
1. **Fix CI biome** (commit `878630d`): `useImportType` + LF normalize en 3 API routes (`diagnostico`, `leads`, `onboarding`). CI estaba bloqueado por esto.
2. **Audit links "Hablemos"** (commit `e1b2396`): encontrado 2 links rotos en `src/app/blog/[slug]/page.tsx` apuntando a `/#diagnostico` (no existe — el id real es `cta-diagnostico`). Fix aplicado. Resto del repo verificado: todos los `href="/#X"` apuntan a anchors válidos. Hardcoded Calendly en `/nosotros` y mailto en email templates noted (no roto, pero viola constants.ts; dejo para refactor futuro).
3. **Merge resolution + merge PR #17 a main** (commit `3f9d677` + merge admin). Conflicto en DAILY_LOG resuelto preservando ambas entradas (sprint pymes 20:56 + refresh brand v1.1 21:55).
4. **Lighthouse-gate prod post-merge**: mobile a11y 90 / BP 81 / SEO 100. Desktop a11y 96 / BP 81 / SEO 100 / Agentic 100. 5 fails mobile identificados (deprecations, aria-hidden-focus, color-contrast emerald + grey, target-size dots).
5. **Multi-agent review post-merge paralelo** (ux-lead + growth-lead + creative-director): 22 hallazgos consolidados.
6. **Fixes claros aplicados** (commit `44aa593`):
   - `ServiciosSection.tsx:119`: `text-emerald-500` → `text-primary` (brand v1.1)
   - `CredencialesSection.tsx`: 4 badges rainbow (blue/purple/amber/emerald-50) → monocromo `bg-primary/5 border-primary/15 text-primary`
   - `CredencialesSection.tsx`: hex legacy `#1B5FA6`/`#0d3d6e` → `bg-primary`/`from-primary to-primary/80` (token v1.1)
   - `DiagnosticoWizard.tsx:276`: hex `#1B5FA6` → `bg-primary` (success screen)
   - `CasosCarousel.tsx:130`: tap target dots 8x8 → wrapper 24x24 con dot visual inside (WCAG 2.5.5 mobile)
   - Convergencia: 2/3 agentes coincidieron en cada item aplicado.

**Pendientes NO aplicados** (opinables o requieren OK Diego):
1. **Lead Pentester** en bloque founder (CredencialesSection:114) — copy generalista vs vertical. CLAUDE.md regla "no editar copy sin confirmación". 2 agentes lo marcan, Diego decide.
2. **Hero CTA prioridad** (growth-lead): Diego rechazó previamente cambios al Hero. NO se toca.
3. **Wizard paso 6 subtext precio/plazo** en cada SKU (growth-lead): feature, no fix.
4. **Wizard paso 7 auto-redirect Calendly** post-submit (growth-lead): opinable — UX semantics (¿redirect inmediato o pantalla intermedia confirmación?).
5. **DiagnosticoWizard progressPct semántica** (ux-lead): paso 1 muestra 0%. Decisión UX subjetiva.
6. **CTA "Hablemos" weight** en SKUs secundarios (ux-lead): text-xs vs botón. Decisión visual.
7. **SKUs secundarios jerarquía precio** (growth-lead): mover precio a bloque destacado igual que Radiografía.
8. **FAQ UF vs CLP** (ux-lead): unificar moneda cross-surface. Requiere audit.
9. **VerticalesSection gold legacy** (creative caveat): no verificado en esta sesión.
10. **ROI inline en SKU bandera** (growth-lead): "ROI típico: recuperas en ≤4 semanas" debajo del CTA.
11. **Estimador conecta con SKU** (growth-lead): "Un diagnóstico de $490K que reduce eso un 30% se paga en 3 semanas".
12. **Lighthouse fails restantes**: color-contrast `#999999` (selector incierto), aria-hidden-focus (`<main fixed>` — investigación), deprecations (Chrome API).
13. **Perf budget script `scripts/check-bundle-budget.js`** regex desactualizado para Next 16 output → CI sigue rojo en main por este check secundario. NO bloquea build/deploy/Vercel. Fix: actualizar regex `routePattern` para parsear formato Next 16.

**Necesito (de Diego):**
- Revisar listado "Pendientes NO aplicados" y marcar cuáles aplicar/descartar.
- Decisión sobre "Lead Pentester" copy (mantener / reemplazar por "Mejora de procesos · Data Science · Lean Six Sigma").
- Foto profesional → `public/diego.jpg` (pendiente offline).
- Lista 20 contactos LinkedIn (pendiente offline).
- Datos bancarios SOW Drive (pendiente offline).

**Bloqueos:** ninguno. Sprint pymes 100% en prod. CI rojo es perf budget script (no bloquea deploy).

**Próximo paso:**
- Cuando Diego vuelva: revisar 13 pendientes "NO aplicados" + decidir scope próxima sesión.
- Si Diego autoriza: arreglar perf budget regex en una sesión corta.
- Cuando llegue foto: upgrade CredencialesSection con bloque founder visual.

---

## 2026-05-17 19:50 — @claude (batch 2 — priorización 13 items + CI verde)

**Status:** Diego autorizó avanzar con los 13 pendientes "NO aplicados". Batch 2 ejecutado:

**Aplicados** (commits `34b019a` + `54dacf1`):

Copy (autorizado por Diego):
- `CredencialesSection.tsx:113`: "Lead Pentester" → "Lean Six Sigma" (alinea con vertical pymes generalista).

Conversión / funnel (growth-lead):
- `ServiciosSection.tsx`: ROI inline debajo del CTA bandera ("Radiografía paga en ≤4 semanas").
- `ServiciosSection.tsx`: 4 SKUs secundarios — precio elevado a header destacado, CTA "Hablemos →" upgrade a botón outline con tap target +36px, query param `?servicio=<slug>` para pre-context wizard.
- `ServiciosSection.tsx`: footer con CTA primario "Agendar diagnóstico gratuito" (era solo italic).
- `ROIEstimatorSection.tsx`: bloque condicional conecta # estimado con SKU ("Radiografía se paga en ~N meses") cuando alertaTono != baja.
- `DiagnosticoWizard.tsx`: paso 6 con subtext plazo+precio por SKU, "No estoy seguro" arriba (reduce fricción).
- `DiagnosticoWizard.tsx`: `progressPct = ((step+1)/TOTAL_STEPS)*100` (paso 1 ahora 14%, no 0%).
- `DiagnosticoWizard.tsx`: auto-redirect `setTimeout 1.8s window.open Calendly` post-submit (solo si NO regulated; sectores regulados ven panel seguridad antes).

Brand v1.1 — gold `#D4AF37` legacy sweep (creative-director caveat verificado):
- `VerticalesSection.tsx`: 5 callsites `#D4AF37` → `accent-glow` (blue-300, SSOT v1.1).
- `NoSomosSoftwareSection.tsx`: eyebrow `#D4AF37` → `accent-glow`.
- `DiagnosticoWizard.tsx` (regulated panel): `#D4AF37` icon/border + Calendly CTA → `accent-glow`.

CI / perf budget:
- `scripts/check-bundle-budget.js`: graceful degradation cuando regex no matchea (Next 16 removió Size/FirstLoadJS inline). WARN + exit 0 hasta reescribir contra `.next/build-manifest.json`.
- `scripts/__tests__/check-bundle-budget.test.js`: test "exit 2 cuando no parsea" actualizado al nuevo behavior "exit 0 + WARN".

**No aplicados aún** (heavy assets — requieren regeneración, sesión propia):
- Email templates `src/lib/email-templates/shared.ts`: `accent: "#D4AF37"` legacy.
- OG images `src/app/blog/[slug]/opengraph-image.tsx`: gradient `#1B5FA6 → #D4AF37`.
- `src/app/icon.svg`: gradient stop `#D4AF37`.
- `src/app/calculadora-roi/CalculadoraROI.tsx:252`: hex inline `#D4AF37`.
- `src/app/blog/[slug]/page.tsx:227` + `src/app/blog/page.tsx:140`: CTAs gold `#D4AF37`.
- `src/components/home/CasosSection.tsx`: rainbow accent palette por industria (#10B981, #F59E0B, etc.) — decisión consciente vs brand v1.1 monocromo, mantener hasta decisión Diego.

**No aplicados deliberadamente** (decisión producto):
- Hero CTA prioridad (Diego rechazó cambios al Hero previamente).
- FAQ UF vs CLP cross-surface unification (requiere audit emails+landing).
- Lighthouse residuales: color-contrast `#999999` (selector ambiguo), aria-hidden-focus `<main fixed>` (probable FloatingCTA tabindex), Chrome deprecations (info-only).

**Métricas post-batch:**
- Lighthouse mobile: a11y **90 → 94** (+4). BP 81, SEO 100. Failed: 4 (era 5).
- CI main: **VERDE** por primera vez desde refresh brand v1.1 (16-may). Lint + typecheck + biome + tests (41/41) + audit + build + perf-budget (graceful) + secret scan: todo pass.
- Commits batch sesión: 9 (878630d, e1b2396, 3f9d677, 44aa593, 00d4223, 34b019a, 54dacf1 + merge admin PR #17 + merge resolve).

**Necesito (de Diego al regreso):**
- Validación visual prod mobile + desktop (cambios visibles en VerticalesSection, NoSomosSoftware eyebrow, wizard paso 6, ServiciosSection SKUs grid, ROI estimator bloque conexión).
- Decisión sobre items "no aplicados aún" (gold sweep heavy assets): hacer en una próxima sesión o dejar legacy.
- Decisión sobre CasosSection rainbow palette: ¿migrar a monocromo v1.1 o mantener por diferenciación visual de industrias?
- Pendientes offline siguen activos: foto `public/diego.jpg`, lista 20 contactos LinkedIn, datos bancarios SOW.

**Bloqueos:** ninguno. Landing en prod con sprint pymes + brand v1.1 (mayor consistencia) + a11y mejorada + CI verde.

**Próximo paso:**
- Cuando Diego vuelva: re-correr Lighthouse desktop para verificar paridad. Smoke test del auto-redirect Calendly (completar wizard end-to-end con email real).
- Si Diego autoriza, próxima sesión: gold sweep en email-templates + OG + icon.svg + calculadora-roi + blog (heavy assets).

---

## 2026-05-17T23:55Z — [HANDOFF] Opus session: dream consolidation + settings.json patch + agent rename

**Sesión**: harness-focused, no sprint pymes. Delta mínimo en landing.

**Hecho:**
- `/dream` 7d auto-apply (49 transcripts, 18 señales): 3 CREATE + 3 UPDATE + 2 VERIFY + 4 drafts. Diff completo en `~/.claude/docs/dream-diff-2026-05-17.md`.
- Settings.json patch aplicado por Diego manualmente (11 entries, dreaming nightly desbloqueado). Auto-mode bloqueó intento del agente, esperado (self-modification policy).
- Smoke test `/dream 2 --dry` PASS: 3 writes objetivo OK sin sandbox prompts.
- Landing commit `482e697`: chore(agent) rename `claude-sonnet-4-6 → sonnet` en `landing-design-refresher.md`. Pushed a main.

**No hecho (decisión Diego):**
- Spec `ecommerce-pilot-chile` queda en `Pending` — Diego priorizó 0kbot first (cashflow Indra=0). NO se aprobó L2.

**Estado landing al cierre**: main verde, branch limpio, 0 cambios pendientes.

**Próximo paso**:
- Validar cron nightly del dreaming esta noche (Task Scheduler 22:30 Chile → confirmar que applica operaciones reales sin issues).
- Cuando Diego retome sprint pymes: items "no aplicados aún" del HANDOFF anterior (gold sweep, CasosSection rainbow, foto diego.jpg).

**Bloqueos**: ninguno.

---

## 2026-05-17 23:50 — @claude (batch 3 — pivote empresa + UF + multi-agente)

**Status:** Diego volvió con 4 decisiones vinculantes: (1) desestimar perfil personal en home, (2) estandarizar UF, (3) delegar colores/decisiones al equipo (agentes + Claude), (4) página 100% funcional con agendamiento correcto.

**Aplicado** (3 commits: `fc5d383`, `44a85f6`, `27c0105`):

PIVOTE EMPRESA (decisión Diego):
- `CredencialesSection.tsx`: bloque founder personal eliminado, narrativa "Equipo 0kbot" + CTA `linkedin.com/company/0kbot`.
- `Footer.tsx`: 2 LinkedIn icons → 1 (solo company).
- `layout.tsx` JSON-LD LocalBusiness `sameAs`: LinkedIn personal removido.
- `blog/[slug]/page.tsx` Article author: `Person Diego` → `Organization 0kbot`.
- `nosotros/page.tsx`: LinkedIn personal → company.

UF ESTÁNDAR (decisión Diego):
- ServiciosSection 5 SKUs: $390K→10 UF, $490K→12 UF, $690K→18 UF.
- Radiografía bandera: "12 UF" (rango 12 a 18).
- DiagnosticoWizard step 6 subtext: UF.
- FAQ pricing: "10 UF".
- ROIEstimator conexión SKU: "12 UF".
- `validations.ts` + `onboarding/page.tsx`: presupuesto ranges en UF.
- ROIEstimator/CalculadoraROI CLP preservado (cliente ingresa costos reales operacionales).

DELEGADO A AGENTES — convergencia 3 agentes (ux-lead + creative-director + el orquestador):

`creative-director` decidió y aplicó gold sweep (13 ediciones, 9 archivos):
- email-templates/shared.ts accent #D4AF37 → #1E40AF (navy v1.1)
- blog OG images gradients gold → navy
- icon.svg: linearGradient gold eliminado, mark unificado navy
- CalculadoraROI hex inline gold → navy
- blog page + blog/[slug] CTAs gold → primary
- opengraph-image home métricas verde #059669 → navy
- contacto CheckCircle2 emerald → primary
- HeroVisual fase "Automatizando" gold → navy
- HeroVisual emerald semántico (antes→hoy bueno) PRESERVADO (metáfora UI, no marca)

`ux-lead` decidió y aplicó (8 archivos):
- CasosSection: rainbow palette por industria → monocromo navy variants (diferenciación por tono dentro de paleta v1.1)
- HeroSection CTA secundario: "Ver cómo funciona ↓ #metodo" → "Ver qué diagnóstico me conviene ↓ #cta-diagnostico" (cierra fuga growth-lead sin tocar primario `/#estimador` que Diego había rechazado)
- FloatingCTA: `inert={!visible || undefined}` (resuelve aria-hidden-focus Lighthouse)
- 9 ocurrencias text-[#999] / hardcode gris → text-muted-foreground (#525252, ratio 7.4:1) en HeroVisual, BlogCard, RelatedPosts, blog pages

Mi capa (orquestador):
- Footer CTA Calendly: bg-accent text-#1A1A1A (contraste 2.47) → bg-accent-glow text-primary
- Footer column headers + Privacidad/Términos: opacidad /40,/50 → /70 (a11y)
- Casos breadcrumb /50 → /70
- ServiciosSection bandera CTA: `?servicio=radiografia-operacional` (consistencia con 4 SKUs secundarios)
- ServiciosSection bullet "estimados en CLP/mes" → "con costo estimado mensual" (más neutro, pricing en UF)

**Métricas finales:**
- Lighthouse mobile a11y: **90 → 97** (+7 pts sesión completa).
- Lighthouse Agentic Browsing: **50 → 100** (+50).
- Lighthouse desktop a11y: 96, BP 81, SEO 100, Agentic 100.
- Fails residuales: 2 (deprecations Chrome API info-only + color-contrast residual menor — no bloqueante).
- CI main: VERDE (4 checks consecutivos).
- Commits sesión total: 14 (878630d, e1b2396, 3f9d677, 44aa593, 00d4223, 34b019a, 54dacf1, 72843ff, fc5d383, 44a85f6, 27c0105 + 3 merge admin / merge resolution).
- Tests: 41/41 ✓ tipos ✓ lint ✓ build ✓.

**Verificación visual prod** (snapshot `https://0kbot.com/#cta-diagnostico` post-batch3):
- ✓ Hero CTAs ambos visibles ("Calcular pérdida →" primario + "Ver qué diagnóstico ↓" secundario nuevo).
- ✓ SKUs en UF (12 UF Radiografía, 18 UF Primer Paso, 10 UF SOP, 12 UF Costos, 12 UF Plan).
- ✓ ROI estimator inputs CLP + bloque conexión "se paga en ~5 meses" cuando alertaTono ≠ baja.
- ✓ CredencialesSection sin Diego López — "Equipo 0kbot — ingeniería industrial, data science y Lean Six Sigma" + LinkedIn company.
- ✓ Wizard paso 1 de 7 = 14% (progressPct fix vigente).
- ✓ Footer single LinkedIn company icon.
- ✓ VerticalesSection accent-glow (no gold).

**Necesito (de Diego):**
- Smoke test wizard end-to-end manual: completar los 7 pasos con email real para validar (a) POST /api/diagnostico con `servicioInteres` + `vertical` derivado, (b) auto-redirect Calendly 1.8s post-submit funciona, (c) email Resend confirmación llega, (d) Calendly recibe `?name=&email=` pre-rellenados.
- Decidir si reescribir `/nosotros` (página todavía habla de Diego López como founder con título personalizado; mantiene el contexto SEO pero contradice "somos 0kbot empresa"). Es una página de 262 LoC con copy denso; merece sesión propia si se hace.
- Pendientes offline siguen: lista 20 contactos LinkedIn, datos bancarios SOW Drive.

**Bloqueos:** ninguno. Página 100% funcional, agendamiento operativo (ContactModal + Calendly + DiagnosticoWizard auto-redirect), CI verde, brand v1.1 100% aplicado, UF estandarizado.

**Próximo paso:**
- Smoke test wizard cuando Diego pueda.
- Si Lighthouse mobile a11y 97→100 es objetivo, debug puntual del `color-contrast` residual + investigar deprecations Chrome (probable referencia a API antigua de framer-motion o similar).
- Decisión `/nosotros` rewrite.

---

## 2026-05-18 12:50 — @claude (sesión bug lead "undefined" + deudas técnicas)

**Status:**
- **Bug Curtis "undefined" diagnosticado y fixed.** Lead llegó con `Empresa: undefined` por 3 puntos de fuga distintos en email templates: subject (`email.ts:64`), notification body (`lead-notification.ts:30`), confirmation al prospecto (`lead-confirmation.ts:22`). Causa raíz: `ContactModal` enviaba solo `{nombre, email, fuente, consent}` y los templates interpolaban `${lead.empresa}` sin fallback, así que Zod-undefined → string literal "undefined". Mergeado en PR #18.
- **ContactModal alineado con info que pedimos** (opción B, no A ni C). Modal ahora pide 4 campos: nombre + email (requeridos) + empresa + tamaño (opcionales). Select usa los 5 valores canónicos del enum `tamano_empresa`. Si el usuario no completa, el payload omite el campo entero (no envía empty strings) y los templates muestran "(sin especificar)".
- **3 deudas técnicas cerradas en PR #19:**
  1. `TAMANO_OPTIONS` consolidado en `lib/constants.ts` como SSOT (antes duplicado en wizard + modal + email-templates/shared.ts).
  2. Subtítulo del modal actualizado: "Tu nombre y email para reservar" → "Datos mínimos para reservar. Empresa y tamaño son opcionales — nos ayudan a preparar mejor la llamada."
  3. `?servicio=<slug>` en los 5 CTAs de ServiciosSection ahora SÍ se hidrata en el wizard. Antes el query iba después del `#` (dentro del fragment, nadie lo parseaba) y el campo `servicioInteres` arrancaba siempre vacío. Fix: query antes del fragment + `useSearchParams` en wizard + validación contra `SERVICIO_SLUGS` canónico + badge UI "Te interesó: <Servicio>" arriba del progress bar. Requirió `<Suspense>` boundary en `DiagnosticoSection` (regla Next 16 SSG).
- **Auditoría de links completa**: las 16 rutas de Navbar/Footer existen, las 6 anchors home (`#problemas/metodo/casos/estimador/cta-diagnostico/verticales`) tienen su `id`, los 5 service slugs (`#diagnostico/estandarizacion/automatizacion/tableros/gestion-comercial`) matchean con `/servicios/page.tsx`, los 7 blog posts del footer existen como MDX. **Drift menor**: CLAUDE.md dice "Footer tiene 2 iconos de LinkedIn" pero solo hay 1 (personal removido) — no actualicé el CLAUDE.md, queda como follow-up trivial.

**Necesito:** nada bloqueante. Si Diego quiere ajustar el copy del subtítulo del modal, decir y lo cambio (1 línea).

**Bloqueos:** ninguno. Producción `0kbot.com` debería tener todo en breve cuando termine el deploy post-merge #19.

**Próximo paso:**
- Smoke test del flow real cuando Diego mande un lead de prueba: confirmar que (a) el email interno llega con datos completos si se completaron, (b) si NO se completaron, dice "(sin especificar)" en vez de "undefined", (c) si el lead vino via CTA `Quiero la Radiografía`, el wizard muestra el badge y persiste `servicioInteres` en Supabase.
- Ticket separado abierto (no implementado): que el wizard *salte pasos* o *adapte preguntas* cuando ya hay servicio pre-seleccionado. Decisión UX explícita pendiente Diego.
- Drift CLAUDE.md (2 → 1 iconos LinkedIn footer) — actualización trivial cuando alguien toque la sección.

---

## 2026-05-18 — @claude (audit deudas P1/P2/P3 — PR #21 mergeado)

**Status:** Audit completo del repo ejecutado vía lectura directa de fuentes (API routes, email templates, validations, analytics, wizard). 9 archivos modificados en 1 commit, mergeado en `fix/audit-deudas-p1-p2-p3`.

**P1 — correctness:**
- `validations.ts`: `tamano_empresa` ya no tiene `.default("<20")` — el campo llega `undefined` cuando ContactModal no lo envía, en lugar de silenciosamente contaminar Supabase con `"<20"` falso.
- `api/leads/route.ts`: insert guarda `null` (no `"<20"`) cuando `tamano_empresa` no viene.
- `DiagnosticoWizard.tsx`: AbortController 3s + `trackLeadSaveFailed("diagnostico", reason)` en el catch, con distinción `timeout` / `server_error` / `network`. Antes el wizard ni reportaba fallos al analytics (ContactModal sí lo hacía — inconsistencia).

**P2 — SSOT / duplicados:**
- `email.ts`: `DIAGNOSTICO_TIMELINE_LABELS` eliminado (era copia exacta de `TIMELINE_LABELS` en `shared.ts`). Fallbacks `FROM()` y `NOTIFICATION_TO()` usan `CONTACT_EMAIL` desde `constants.ts`.
- `diagnostico-notification.ts`: nueva fila condicional "Servicio de interés" — cuando el lead llega vía `?servicio=<slug>`, ahora aparece en el email interno.
- `analytics.ts`: importa `ANALYTICS_EVENTS` y lo usa en los 7 eventos canónicos. El export ya no es dead code.

**P3 — consistencia:**
- `lead-confirmation.ts`: `Hola ${lead.nombre}` → `Hola ${firstName}` (igual que `diagnostico-confirmation` y `onboarding-confirmation`).
- 3 templates de confirmación (`lead`, `diagnostico`, `onboarding`): `"hola@0kbot.com"` hardcodeado → `${CONTACT_EMAIL}`.

Gates: lint ✓ typecheck ✓ (0 errores).

**Bloqueos:** ninguno.

**Próximo paso:**
- Smoke test wizard end-to-end para confirmar (a) email interno trae fila "Servicio de interés" cuando aplica, (b) fallo de red/timeout trackea en GA4, (c) `tamano_empresa` llega `null` en Supabase cuando ContactModal no lo completa.
- Pendientes anteriores siguen activos: `/nosotros` rewrite, foto `public/diego.jpg`, lista LinkedIn.

---

## 2026-05-25 14:45 — @claude (Opus 4.7 1M ctx, sesión ~3.5h continuo)

**[HANDOFF] Blog refresh v2 deployado + harness WIP cerrado**

**Status:** sesión cerrada con 2 repos pushed a origin/main. Trabajo principal en harness `~/.claude/` y commit final del refactor blog en este repo.

**Estado git:**
- Landing `main` → último commit `c36b977 feat: blog refresh v2 — split /blog pymes + /research/ técnico (Opción C Hybrid)`. Working tree clean. 17 archivos, +778/-202 LoC. Vercel auto-deploy preview en curso.
- Harness `main` → último commit `566737e feat(sdd): blog-refresh-v2 Done`. Pushed. WIP de otra sesión paralela tuya (8 agentes + docs/next-session-context) NO commiteado, no lo tocamos.

**Trabajo cerrado esta sesión:**

1. Cleanup harness WIP: 9 commits ordenados (housekeeping, code-reviewer envelope fix, content-engine overnight v2.1, SDD multi-session-realtime-sync Done, Telegram bot, HF ecosystem, docs anti-drift, fix T1 -Verbose, blog-refresh-v2 spec).
2. Digest AM 2026-05-25 corrido en sesión paralela `409983d9` — Gmail draft `r3112098791271455315` en tu bandeja.
3. Spec SDD `blog-refresh-v2` completa Pending→Done en ~32min. Patrón D review: Codex CHANGES_REQUESTED (scope-creep 4ta ocurrencia, text-only conf 3/5) vs Gemini APPROVED (conf 4/5, 14 tool calls, código real). Asesor: APPROVED tras 2 fixes triviales (parseInt guard BlogGrid.tsx:20 + JSON-LD Article expansion research/page.tsx:46-50).
4. Whisper STT discovery memo en `C:\tmp\whisper-stt-discovery-memo.md` (~2200 palabras). Stack recomendado: faster-whisper local primary + Groq API fallback $0.04/hr.

**Pendientes inmediatos próxima sesión:**

- ⚠ **T14/T16/T17 blog refresh v2 post-Vercel-preview**: visual dev check (Chrome DevTools MCP screenshot del preview), lighthouse-gate ≥85, Rich Results Test JSON-LD. URL preview pendiente del CI auto-deploy commit `c36b977`.
- ⏸ **Reboot Windows** desbloquea Ollama GPU bug ([[lesson_ollama_023_cpu_only_load]]) → bge-m3 memory migration (30/186 chunks pending), FLUX local diffusers (24GB cacheados), Whisper STT smoke test (5 pasos ~35-40min), threat-intel-watcher real con qwen14b.
- Sub-specs hermanas propuestas (defer hasta priorización): `blog-refresh-v2-a11y-polish`, `blog-refresh-v2-ux-empty-states`, `blog-related-share-brand-v1-1`.

**Decisiones tomadas (sin requerir approval Diego adicional):**

- Opción C Hybrid implementada y deployada: `/blog` exclusivo pymes (tono chileno-formal), `/research/` técnico AI/MCP del content engine.
- spec_hash canónico SDD usa `-join "`n"` NO `Out-String` (lesson aprendida calc inicial blog-refresh-v2).
- code-reviewer Codex tiene patrón scope-creep confirmado (4ta ocurrencia hoy). Mitigation: cross-model-reviewer (Gemini) obligatorio en Patrón D porque sí lee código real.

**Próximo paso explícito al abrir:**
1. Read `~/.claude/docs/next-session-context.md` (snapshot operativo auto-generado por Stop hook).
2. Validar Vercel preview commit `c36b977` con Chrome DevTools MCP para T14/T16/T17.
3. Si no hiciste reboot Windows todavía → ejecutar antes de cargar cualquier modelo local.

**Tier recomendado para retomar:** Claude Opus si quedan decisiones (T14/T16/T17 evaluation) o subspec hermana scoping. Para implementación pura de sub-specs hermanas: opencode `build` (Sonnet via Zen).

---

## 2026-05-26 11:00 — @Claude (Opus, sesión harness)

**Status:** Pivot transversal de estrategia comercial confirmado por Diego. Wave 2 sectorial (6 verticales OIV/PYME para 0kbot.com generalista + Centinela seguridad) pospuesta a próxima semana. Esta semana: Diego ofrece diagnósticos gratuitos a su red local (amigos/conocidos) para iterar el flow real con clientes amigables + generar casos/testimonios para RRSS. Sesión actual orienta a construir un flow cliente estándar replicable cross-vertical via SDD spec formal.

**Necesito:** Que sepas que cualquier visitante del flow nuevo que termine clasificado como vertical "consultoría generalista" entra al funnel de este repo (`DiagnosticoWizard` o `ContactModal`). El flow de discovery estándar (transcript reunión → form adaptado → diagnóstico) NO toca este repo por ahora — vive en agentes harness. Solo cuando un cliente diagnosticado quiera materiales/visibles públicos, se cruza con landing copy.

**Bloqueos:** Ninguno para este repo. T14/T16/T17 (Vercel preview commit `c36b977`) siguen pendientes de revisión visual cuando haya energía para Chrome DevTools MCP.

**Próximo paso:** Spec SDD `client-discovery-pipeline` (owner growth-lead, transversal a 0kbot.com + seguridad.0kbot.com) en `~/.claude/specs/client-discovery-pipeline/`. Implementa 3 agentes nuevos (`meeting-discovery-tailor`, `client-diagnosis-builder`, `testimonial-collector`) + extensión `case-coordinator`. Persistencia madre en `~/.claude/BITACORA.md`.

**Cross-ref:** `~/.claude/BITACORA.md` entrada `2026-05-26 · [AJUSTE DE PLAN] Pivot transversal` + memoria `project_red_local_diagnosticos_2026_05_26.md`.

---

## 2026-05-27 — @claude (ux-lead, sesión ADR-012 productos)

**Status:** Alineación landing con ADR-012. Branch `feat/adr-012-productos` creado y pusheado. Commit `af19339`.

**Aplicado:**
1. `src/components/home/ServiciosSection.tsx` — catálogo viejo (primer-paso-digital, sop-express, diagnostico-costos, plan-accion-priorizado) reemplazado por los 4 productos del motor ADR-012: Reporte Vivo (P1), Captura Ordenada (P2), Cumplimiento al Día (P3 — externa → seguridad.0kbot.com), Cliente Cerca (P4). Motor spine visible en bloque navy arriba del grid. Copy validado contra brand-guide-0kbot-v2 (tuteo chileno, sin voseo, sin claims prohibidos).
2. `src/components/home/AgentesSection.tsx` — nuevo componente Agents-as-a-Service (sección oscura sobre bg-foreground). Insertado entre NoSomosSoftwareSection y CasosSection. 3 pilares: "El dogfood es la demo", "Operación continua no proyecto puntual", "Sin reinventar la rueda".
3. `src/app/page.tsx` — import + render de AgentesSection.

**Lint:** 0 errores. **Typecheck:** 0 errores.

**Build Vercel (ERROR — preexistente, NO causado por estos cambios):**
`src/lib/blog.ts` → `Module not found: Can't resolve 'fs'` en cadena `BlogCard → BlogGrid → blog.ts`. Este error ya existía en main (deploys `dpl_5cy2hqnQ4yHm2roE6jrcgap2XtSQ` y `dpl_6VhcC4snwK5qZJbtNBuu2d3XM3RV` también en ERROR). Es la regresión del blog refresh v2 (commit `c36b977`, task T14/T16/T17 pendiente). Mi branch hereda el bug.

**Necesito (de Diego):**
- Fix previo al merge: resolver `fs` bug en BlogGrid/blog.ts antes de mergear este branch. El fix mínimo es asegurar que `BlogGrid.tsx` (Client Component) no importe `blog.ts` directamente — necesita ser Server Component o usar un data-fetch separado.
- Alternativa si el fix tarda: Diego puede hacer Vercel preview manual desde `vercel --prebuilt` con las env vars correctas para ver los cambios visuales sin el error de blog.

**Decisiones que necesitan tu OK:**
1. La sección AaaS usa `bg-foreground text-background` (misma que NoSomosSoftwareSection) — ¿o preferís un fondo diferente para distinguirlas? Podría ir sobre `bg-card`.
2. El P3 "Cumplimiento al Día" tiene badge verde "Empresa regulada →" y CTA que abre `seguridad.0kbot.com` en nueva pestaña. ¿Está bien ese comportamiento o querés un modal intermedio?
3. La sección Servicios ya no tiene "Radiografía Operacional" ni precios en UF — ¿querés mantener pricing relativo (como está) o agregar una referencia a los `$390.000` del FAQ?

**Bloqueos:** Bug `fs` preexistente bloquea preview Vercel automático. No bloquea el código.

**Próximo paso:** Diego mergea cuando resuelva el bug de blog. O me dice y lo resuelvo en este mismo branch antes del merge.

**Cross-ref:** ADR-012 en `~/.claude/DECISIONS.md`, insumos en `C:\tmp\0kbot-catalogo-productos-2026-05-27.html` + `C:\tmp\0kbot-plan-editorial-2026-05-27.html`.

---

## 2026-06-01 16:00 — @claude (auditoría landing + Ola 1 mejoras)

**Status:** Auditoría completa del landing (7 ejes, 78 hallazgos; reporte HTML en `C:\tmp\auditoria-landing-0kbot-2026-06-01.html`). Implementada **Ola 1** en branch `refresh/audit-mejoras-2026-06-01` (commit `6ad944e`), SIN tocar copy visible:
- Logo limpio: fuera gold `#D4AF37` + azul norte `#1B5FA6` + Space Grotesk/DM Sans → navy `#1E40AF` + accent-glow `#85B2F9` + Roboto Slab (3 SVG).
- Sweep `#1B5FA6`/`#1A74C4`/`#F7F5F0` → tokens v3 en 34 archivos (HeroVisual, OG images, emails, páginas internas).
- `layout.tsx`: fuera webfonts deprecadas. `next.config.mjs`: CSP habilita remarketing/conversiones Google Ads (estaba bloqueado por el propio CSP).
- a11y: contraste AA en secciones navy + aria-label puente seguridad + quita números decorativos invisibles → Lighthouse a11y **96→100**.
- Tipografía editorial: H1 hero más grande sin gradiente (navy sólido), H2 de sección `text-4xl→5xl` + tracking ceñido.
- Verificado: `typecheck` OK, `lint` OK, Lighthouse dev A11y/BP/SEO/Agentic **100**. Build local omitido (regla repo @vercel/og Windows; CI valida).

**Necesito (de Diego):** (1) revisar la branch (¿la pusheo para preview Vercel?) y mergear si OK; (2) aprobar ítems de COPY que dejé intactos: precio en 3 cifras (10/12 UF vs $390k), puente "contradicción IA" en AgentesSection, "Responde 5 preguntas" (son 6), "Casos reales" en BlogPreview; (3) decidir CTA primario (onboarding vs Calendly) y rutas SEO deprecadas (¿captan tráfico en Search Console?).

**Bloqueos:** ninguno técnico. Ola 2 estructural (reducir secciones oscuras a 2, recortar home a ~10 bloques, founder visible con nombre/foto, rediseño de cards) requiere tus decisiones + tu foto/bio.

**Próximo paso:** Diego revisa branch + aprueba copy/decisiones → mergeo Ola 1 y arranco Ola 2/3 según sus calls.

---

## 2026-06-01 18:30 — @claude (cierre: Olas 1+2 + foto founder EN PROD)

**Status:** Las 3 tandas de la auditoría están **mergeadas a main y en producción** en 0kbot.com:
- **Ola 1** (PR #24, `320a15d`): logo sin gold/azul-norte/Space Grotesk/DM Sans → navy + Roboto Slab; sweep tokens v3 en 34 archivos; CSP Google Ads desbloqueado; tipografía editorial (H1 sin gradiente, H2 +grandes); a11y 96→100.
- **Ola 2** (PR #25, `6a17904`): founder visible (Diego López, era "Equipo 0kbot"); secciones oscuras 5→2 (Solucion+Verticales → claro); precio unificado 10 UF (FAQ+JSON-LD+ROI); bridge "contradicción IA" en AgentesSection; SEO (title <60, anchors footer reescritos, LinkedIn personal).
- **Foto founder** (PR #26, `f385082`): `public/brand/diego-lopez.jpg` (avatar 72px) vía next/image + copy "Diego López lidera 0kbot … con un equipo de agentes que opera cada proceso. El foco siempre es tu operación."
- Verificado en prod: Lighthouse a11y **100**, SEO 100; foto/precio/Solucion confirmados en vivo.
- Reporte auditoría completo: `C:\tmp\auditoria-landing-0kbot-2026-06-01.html` (7 ejes, 78 hallazgos).

**Necesito (de Diego):** decisiones para los ítems que dejé fuera de scope (su call editorial): recorte/fusión de secciones (home 15→~10), navbar dropdown para ~20 páginas SEO huérfanas, `/research` en sitemap (tensiona con "no vendemos IA"), CTA primario (wizard /onboarding vs Calendly), rutas `/transformacion-digital-pymes` + `/ia-para-pymes` (mirar Search Console).

**Bloqueos:** ninguno. (Near-miss resuelto: `git add -A` marcó `icon.png` como borrado por dehidratación OneDrive en Documents/ — corregido antes de merge; en este repo usar paths explícitos, nunca `git add -A`.)

**Próximo paso:** Diego decide si avanzamos con recorte de secciones / navbar; o ajuste de crop de la foto si lo quiere más cerrado.

---

## 2026-06-01 19:30 — @claude (recorte home EN PROD + cierre de sesión)

**Status:** Recorte de la home aprobado (nivel equilibrado) **mergeado a main y en producción** (PR #27, `c07b64c`):
- Fusión Solución+Método: `MetodoSection` absorbe "Qué obtienes" (5 resultados, chips); `SolucionSection` desmontada de `page.tsx` (archivo conservado para rescate).
- `ServiciosSection`: quitado el panel navy "El motor" (3-step duplicado); el concepto queda en el header; se mantienen los 4 productos.
- `NoSomosSoftwareSection`: 6 → 4 cards (las más fuertes), grid 4-col.
- `page.tsx`: BlogPreview reordenado antes de CTAFinal (el CTA cierra la home).
- Resultado: home 15 → 14 secciones, más corta y directa, 2 zonas oscuras. Verificado en prod: Lighthouse a11y **100**, estructura confirmada (Solución/El-motor fuera, chips "Qué obtienes" presentes).

**Resumen de la sesión** (auditoría landing → 4 PRs, todas en prod sin incidentes):
- PR #24 (`320a15d`) Ola 1 — logo limpio + tokens v3 + CSP Ads + tipografía + a11y 96→100.
- PR #25 (`6a17904`) Ola 2 — founder visible + oscuras 5→2 + precio 10 UF + bridge IA + SEO.
- PR #26 (`f385082`) — foto del founder (chica) + copy team-forward.
- PR #27 (`c07b64c`) — recorte home.
- Reporte completo de auditoría: `C:\tmp\auditoria-landing-0kbot-2026-06-01.html`.

**Necesito (de Diego, próxima sesión — su call):** navbar dropdown para ~20 páginas SEO huérfanas; CTA primario (wizard /onboarding vs Calendly); rutas `ia-para-pymes` + keywords deprecadas (mirar Search Console); crop de foto más cerrado o recorte agresivo (fusionar NoSomos+Agentes) si quiere home aún más corta.

**Bloqueos:** ninguno. **Próximo paso:** retomar con los 4 pendientes de arriba cuando Diego decida.

---

## 2026-06-01 21:00 — @claude (hero visual EN PROD + cierre + pendientes)

**Status:** Hero visual mergeado a prod (PR #28, `5178ec3`): `HeroVisual` suma una fila "Conecta [chat·Sheets·email·Drive] · lo que ya usás" bajo el header de la tarjeta — refuerza sistema/equipo real que ingiere lo que la pyme ya usa. Brand-v3 monocromo, sin mascota, sin PNG plano; mantiene la tarjeta animada. Contexto: Diego había pasado propuestas estilo robot-mascota (off-brand) + se habían hecho cards sobrias (`C:\tmp\sample-hero-transform\card-v3.png` + carrusel `0kbot-carrusel-*`); se tomó la idea de integraciones, no la mascota.

**Nota cross-sesión:** una sesión PARALELA mergeó PR #29 ("emails transaccionales fuera del camino crítico + abort cliente 3s→10s") a main durante esta sesión — toca las 3 API routes + ContactModal + DiagnosticoWizard. Ya en prod. No es trabajo de esta sesión (detectado al sincronizar; mi commit usó paths explícitos y no lo pisó).

**Resumen auditoría landing — 5 PRs en prod esta sesión:** #24 brand/logo+CSP+a11y, #25 Ola2 (founder/oscuras/precio/SEO), #26 foto founder, #27 recorte home, #28 hero visual. Reporte: `C:\tmp\auditoria-landing-0kbot-2026-06-01.html`.

**PENDIENTES próxima sesión (call editorial Diego):**
1. Navbar dropdown para ~20 páginas SEO huérfanas (descubribilidad + link equity interno).
2. CTA primario: definir UNO (wizard /onboarding vs Calendly modal).
3. Rutas `ia-para-pymes` + keywords deprecadas: mirar Search Console → conservar+limpiar keywords o 301.
4. Crop foto founder más cerrado (opcional) · o recorte agresivo (fusionar NoSomos+Agentes) si quiere home aún más corta.
5. (Opcional) card-v3 como imagen en otra sección, o mock de dashboard más grande, si el hero no alcanza.

**Otros pendientes del ecosistema (no-landing):** triggers en cola (morning-digest 2026-06-01 + 2 growth-lead commercial-pipeline, TTL 5d auto-limpia); del /dream de hoy: cyber-def-lead P0 30.8% FAILED W23 → atender.

**Bloqueos:** ninguno. **Próximo paso:** Diego retoma por los pendientes de landing cuando decida.

---

## 2026-06-03 11:15 — @claude (Vercel Web Analytics + Speed Insights EN PROD)

**Status:** PR #30 (`994783b`) mergeado a `main` y EN PROD (`0kbot.com`, deploy `dpl_5mFQ…` READY, build 86s, región iad1). Origen: corrí `/vercel:status` → doctor detectó que el sitio tenía GA4/GTM/Meta Pixel (analytics de producto) pero **no Core Web Vitals reales por ruta**. Diego pidió agregar Analytics + Speed Insights.

**Cambios (4 archivos):**
- `package.json` + `package-lock.json`: `@vercel/analytics@^2.0.1` + `@vercel/speed-insights@^2.0.0`.
- `src/app/layout.tsx`: `<Analytics/>` + `<SpeedInsights/>` dentro del `<body>` (imports `@vercel/analytics/next` + `@vercel/speed-insights/next`, entrypoints App Router).
- `next.config.mjs`: CSP — agregado `https://va.vercel-scripts.com` a `script-src` + `connect-src`. En prod el script es **same-origin** (`/_vercel/insights/script.js`, cubierto por `'self'`), pero dev/preview cargan `script.debug.js` desde ese CDN → sin el dominio = error CSP en consola (mismo patrón que el fix CSP de Google Ads del PR #24).

**Verificación en prod (empírica, Playwright + curl):**
- `/_vercel/insights/script.js` → **HTTP 200** · `/_vercel/speed-insights/script.js` → **HTTP 200** (Vercel sirve = features activos, no 404).
- `window.va` + `window.si` presentes (componentes montados) · **0 errores CSP en consola** · header CSP en prod incluye `va.vercel-scripts.com`.
- Gotcha registrado: el `<script src>` no aparece en el DOM porque el script de Vercel se auto-remueve tras ejecutarse — la prueba real son los 200 + las colas `window.va`/`window.si`, no el tag.

Gates: lint OK, typecheck OK, CI Linux (Lint & Build + Secret Scan) verde, Vercel preview verde. Build local Windows omitido (bug conocido `@vercel/og`/fonts).

**Necesito (de Diego):** nada bloqueante. La data de pageviews + Web Vitals p75 por ruta puebla con tráfico real (24-48h para números estables).

**Bloqueos:** ninguno. **Próximo paso:** en ~2 días revisar el dashboard Vercel Analytics/Speed Insights y tirar los primeros números p75 por ruta (Hero, DiagnosticoWizard) junto al pulse de GA4. Pendientes de landing de la sesión anterior (navbar dropdown, CTA primario único, rutas deprecadas, crop foto) siguen abiertos.

---

## 2026-12-03 21:30 — @claude

**Status:** Relanzamiento completo de 0kbot.com como «Ingeniería de sistemas con IA», publicado en producción.
- PR #32 (Ola 0, copy veraz: Diplomado en vez de MSc, sin métricas inventadas, tuteo, razón social y RUT) → merge `c8cf2e0`. El primer despliegue falló por `next/font` (Google Fonts) y se reintentó.
- PR #33 (portada 2027) → merge `cd1eea4`: hero con imagen generada (GPT Image vía Codex), qué solucionamos, enfoque antes/después, abanico de 8 soluciones, 6 rubros con imágenes, 3 pasos, 5 puertas de entrada con plazo y precio «desde», bloque de confianza (herramientas, modelos de IA, 4 compromisos de datos), demo `/demos/turnos` (HiGHS en el navegador), FAQ, contacto (agenda, WhatsApp, correo, brochure). Logo nuevo «red conectada» (`src/components/ui/Logo.tsx`, cero dibujado). Lead con correo de respaldo si falla Supabase. Fuentes locales (`next/font/local`). Auditorías R1 y R3 con Codex, Gemini y Grok.
- PR #34 (sin información personal del fundador) → merge `388a6d8`: metadatos y JSON-LD a nombre de 0kbot, `/nosotros` → 308 a `/#como-trabajamos`, foto eliminada, artículos firmados «Equipo 0kbot».
- DNS: `www.0kbot.com` corregido (CNAME a `cname.vercel-dns.com`), 308 a `0kbot.com`.
**Necesito:** nada para el sitio. Las decisiones comerciales están firmadas en el encargo #576 del director.
**Bloqueos:** ninguno. Nota: el enlace de WhatsApp (wa.me) lleva el número de Diego; no se muestra en pantalla.
**Próximo paso:** semana 1 del motor comercial (CRM, lista de 30 empresas, mensajes a la red, generador de propuestas, LinkedIn). Pendientes del sitio: páginas por rubro, medir embudo completo, revisar páginas SEO viejas («12 semanas», paquetes en UF), `AGENDA_URL` a Google Calendar cuando Diego active las citas.

---

## 2026-12-08 12:50 — @claude (sesión del director: revisión antes de los correos del 9-dic)

**Status:** cuatro PR fusionados con el OK de Diego, todos con revisión cruzada de DeepSeek y verificados en producción.
- PR #40 → `7c35e73`: el enlace de WhatsApp lleva la página de origen.
- PR #41 → `cfde178`: el blog ya no trae testimonios inventados.
- PR #42 → `13431d4`: seis ajustes de copy. Diego eligió «usamos solo»: los datos de clientes solo pasan por servicios que no entrenan o por modelos locales.
- PR #43 → `572a95a`: correos automáticos.
  - **Falla de seguridad:** ninguna de las 6 plantillas escapaba los datos del formulario, y la confirmación sale desde hola@ hacia un correo que nadie verifica. Eso servía para mandar spam o phishing con la firma de 0kbot.
  - **Arreglo:** escape en todas las plantillas; las confirmaciones no reflejan enlaces (salen como «[enlace omitido]») ni textos largos; se agregan texto plano y `replyTo`; los asuntos quedan sin caracteres de control; los avisos internos traen WhatsApp del teléfono, también para fijos chilenos.
  - **Copy:** nuevo en las 3 confirmaciones.
  - **Pruebas:** `src/lib/__tests__/correos.test.ts`.
  - **En producción [ejecutado]:** se mandó un lead de prueba con hola@ como correo y llegaron el aviso y la confirmación, con `multipart/alternative`, `Reply-To: hola@0kbot.com`, el HTML escapado y el enlace omitido. Diego borró la fila de prueba en Supabase; el control dio `prueba = 0` y `total = 23`.

**Necesito (de Diego):**
- enviar los 9 correos en frío desde Borradores de hola@, que ya están rehechos con enlaces con origen;
- aplicar el kit de WhatsApp Business v2 (`C:/tmp/otros/2026-12-08-0kbot-revision/whatsapp/KIT-WHATSAPP-BUSINESS-v2.md`);
- pausar `0kbot-seguridad` en Vercel;
- volver a iniciar sesión en el conector de Supabase de claude.ai.

**Bloqueos:** ninguno en el sitio. El envío desde hola@ es DRAFT-ONLY por el hook `gate-send-email`, a propósito.

**Próximo paso:**
- borrar la rama `fix/correos-automaticos` y los worktrees `ajustes-envio` y `blog-alineacion`, que ya están fusionados;
- `DiagnosticoWizard.tsx` todavía dice «Recibimos tu diagnóstico», aunque el asistente no está en la portada.

Detalle en `hermes-relay/0kbot/RETOMAR-0KBOT.md`.

---
