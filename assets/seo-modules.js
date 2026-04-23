/* === CURSO SEO LOCAL — 15 MÓDULOS === */
const SEO_MODULES = [
{
  id: 'seo-01',
  title: '01 · Por qué el SEO es el canal más rentable',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 01 · Fundamentos</div>
      <h1>El canal que te trae clientes <em>mientras duermes.</em></h1>
      <p class="mod-lede">Antes de tocar una sola página, necesitas entender por qué el SEO bien hecho es el activo digital más rentable que puede tener un negocio local. Y por qué la mayoría nunca lo aprovecha.</p>
      <div class="mod-meta-row">
        <div class="mm"><div class="mm-v">12<span>min</span></div><div class="mm-l">Lectura</div></div>
        <div class="mm"><div class="mm-v">5</div><div class="mm-l">Conceptos clave</div></div>
        <div class="mm"><div class="mm-v">1</div><div class="mm-l">Calculadora</div></div>
      </div>
    </div>

    <p class="intro">Cada día, en tu ciudad, alguien escribe en Google exactamente el servicio que tú vendes. <strong>Alguien va a recibir esa llamada.</strong> La pregunta es si va a ser tu negocio o el de enfrente.</p>

    <h2 class="sec">Lo que está en juego (con datos)</h2>
    <p>El comportamiento del consumidor local ha cambiado. Antes se preguntaba al vecino, ahora se pregunta a Google. Estos son los números que definen el juego:</p>

    <div class="stats-row">
      <div class="st"><div class="st-num">76<span>%</span></div><div class="st-lbl">Búsquedas locales acaban en visita ese mismo día</div></div>
      <div class="st"><div class="st-num">28<span>%</span></div><div class="st-lbl">De esas visitas acaban en compra</div></div>
      <div class="st"><div class="st-num">+<span>70</span>%</div><div class="st-lbl">Clics van a resultados orgánicos (no de pago)</div></div>
      <div class="st"><div class="st-num">3<span>x</span></div><div class="st-lbl">Más clics recibe el #1 que el #2 en Google</div></div>
    </div>

    <h2 class="sec">Distribución de clics por posición</h2>
    <p>La primera posición no es "un poquito mejor" que la segunda. Es <em class="hl">brutalmente mejor</em>. Mira cómo se reparten los clics en una búsqueda típica:</p>

    <div class="chart">
      <div class="chart-head">
        <div>
          <div class="chart-title">% de clics por posición en Google</div>
          <div class="chart-sub">Promedio global, búsquedas con intención local (fuente: estudios sector 2024-2025)</div>
        </div>
      </div>
      <div class="chart-bars">
        <div class="bar-row"><div class="bar-label">Posición #1</div><div class="bar-track"><div class="bar-fill accent-dark" style="width:39%">39,8%</div></div><div class="bar-value">39,8%</div></div>
        <div class="bar-row"><div class="bar-label">Posición #2</div><div class="bar-track"><div class="bar-fill" style="width:18%">18,7%</div></div><div class="bar-value">18,7%</div></div>
        <div class="bar-row"><div class="bar-label">Posición #3</div><div class="bar-track"><div class="bar-fill" style="width:10%">10,2%</div></div><div class="bar-value">10,2%</div></div>
        <div class="bar-row"><div class="bar-label">Posición #4</div><div class="bar-track"><div class="bar-fill mid" style="width:7%">7,2%</div></div><div class="bar-value">7,2%</div></div>
        <div class="bar-row"><div class="bar-label">Posición #5</div><div class="bar-track"><div class="bar-fill mid" style="width:5%">5,1%</div></div><div class="bar-value">5,1%</div></div>
        <div class="bar-row"><div class="bar-label">Posición #6-10</div><div class="bar-track"><div class="bar-fill low" style="width:12%">12,1%</div></div><div class="bar-value">12,1%</div></div>
        <div class="bar-row"><div class="bar-label">Página 2+</div><div class="bar-track"><div class="bar-fill low" style="width:4%">&lt;5%</div></div><div class="bar-value">&lt;5%</div></div>
      </div>
    </div>

    <div class="call call-warn">
      <div class="call-ico">Dato incómodo</div>
      <p>Si estás en la página 2 de Google, es como si no existieras. Menos del 5% de la gente llega hasta ahí. Por eso "un poquito de SEO" no funciona: o estás en el top 5, o no estás.</p>
    </div>

    <h2 class="sec">SEO vs anuncios pagados: la matemática que nadie te cuenta</h2>

    <div class="compare">
      <div class="cmp bad">
        <div class="cmp-hd">Anuncios pagados (SEM)</div>
        <h5>Alquilas tráfico</h5>
        <ul>
          <li>Pagas cada clic, cueste o no un cliente</li>
          <li>Cuando paras la inversión, paras los clientes</li>
          <li>Coste por clic sube con la competencia</li>
          <li>Solo el 30% de clics van aquí</li>
          <li>CPC medio: 1,20€ — 4,50€</li>
        </ul>
      </div>
      <div class="cmp good">
        <div class="cmp-hd">SEO orgánico</div>
        <h5>Compras un activo</h5>
        <ul>
          <li>El tráfico llega las 24h sin pagar por clic</li>
          <li>Los resultados se acumulan con el tiempo</li>
          <li>Tu posición se revaloriza, no se devalúa</li>
          <li>Se lleva el 70%+ de los clics totales</li>
          <li>Coste: fijo y amortizable en pocos meses</li>
        </ul>
      </div>
    </div>

    <h2 class="sec">Calcula lo que te está costando NO aparecer</h2>
    <p>Introduce los datos de tu sector. Te sorprenderá cuánto dinero en clientes potenciales se va a tu competencia cada mes simplemente porque ellos aparecen y tú no.</p>

    <div class="calc" data-calc="seo-roi">
      <div class="calc-head">
        <div class="calc-eyebrow">Calculadora · ROI del SEO local</div>
        <h4>¿Cuánto vale posicionar tu negocio?</h4>
      </div>
      <div class="calc-inputs">
        <div class="calc-field"><label>Visitas mensuales que podrías captar</label><input name="visits" type="number" value="500"></div>
        <div class="calc-field"><label>Tasa de conversión web (%)</label><input name="conv" type="number" step="0.5" value="3"></div>
        <div class="calc-field"><label>Ticket medio por cliente (€)</label><input name="ticket" type="number" value="120"></div>
        <div class="calc-field"><label>Coste mensual del SEO (€)</label><input name="cost" type="number" value="450"></div>
      </div>
      <div class="calc-out">
        <div class="co-row"><span class="co-lbl">Clientes nuevos / mes</span><span class="co-val" data-out="clients">—</span></div>
        <div class="co-row"><span class="co-lbl">Facturación estimada / mes</span><span class="co-val" data-out="monthly">—</span></div>
        <div class="co-row"><span class="co-lbl">Facturación estimada / año</span><span class="co-val big" data-out="annual">—</span></div>
        <div class="co-row"><span class="co-lbl">ROI anual</span><span class="co-val" data-out="roi">—</span></div>
      </div>
    </div>

    <h2 class="sec">Lo que vas a aprender en este curso</h2>
    <div class="cards">
      <div class="card-b"><div class="cb-ico">Parte 1 · Estrategia</div><h4>Investigación y palabras clave</h4><p>Cómo encontrar las búsquedas que realmente te traen clientes, no solo tráfico.</p></div>
      <div class="card-b"><div class="cb-ico">Parte 2 · Técnico</div><h4>SEO on-page y técnico</h4><p>Las correcciones técnicas que desbloquean tu web para que Google la entienda.</p></div>
      <div class="card-b"><div class="cb-ico">Parte 3 · Local</div><h4>Google Business y Maps</h4><p>Aparecer en el mapa cuando alguien busca tu servicio cerca.</p></div>
      <div class="card-b"><div class="cb-ico">Parte 4 · Contenido</div><h4>Contenido que convierte</h4><p>Cómo escribir páginas que rankean y, sobre todo, que hacen que llamen.</p></div>
    </div>

    <div class="call call-success">
      <div class="call-ico">Compromiso</div>
      <p>Este curso no es teórico. Cada módulo acaba con un checklist accionable. Si completas los 15, tu web estará en mejor forma SEO que el 90% de negocios de tu sector. Promesa.</p>
    </div>
  `
},
{
  id: 'seo-02',
  title: '02 · Cómo funciona realmente Google',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 02 · Fundamentos</div>
      <h1>Entender a Google es <em>dejar de adivinar.</em></h1>
      <p class="mod-lede">Google no es magia. Es un sistema con reglas concretas. Cuando entiendes las tres fases por las que pasa tu web, todo lo demás del curso encaja.</p>
    </div>

    <h2 class="sec">Las 3 fases del motor de búsqueda</h2>
    <p>Cada URL de internet pasa por tres puertas antes de aparecer en los resultados. Si tu web falla en cualquiera de ellas, <strong>estás fuera del juego</strong>.</p>

    <div class="cards c3">
      <div class="card-b">
        <div class="cb-ico">Fase 1</div>
        <h4>🕷 Rastreo (Crawling)</h4>
        <p>Un bot llamado Googlebot visita tu web siguiendo enlaces. Si no puede acceder a una página, no existe.</p>
      </div>
      <div class="card-b">
        <div class="cb-ico">Fase 2</div>
        <h4>📚 Indexación</h4>
        <p>Google guarda la página en su índice y decide de qué trata. Si no indexa, no apareces.</p>
      </div>
      <div class="card-b">
        <div class="cb-ico">Fase 3</div>
        <h4>🏆 Ranking</h4>
        <p>Cuando alguien busca, Google elige qué páginas mostrar y en qué orden. Aquí se juega todo.</p>
      </div>
    </div>

    <h2 class="sec">¿Qué factores mira Google para rankear?</h2>
    <p>Hay más de 200 señales. Pero estas son las que mueven la aguja para negocios locales:</p>

    <div class="chart">
      <div class="chart-head">
        <div>
          <div class="chart-title">Peso aproximado de los factores de ranking local</div>
          <div class="chart-sub">Estimación basada en estudios de correlación 2024-2025</div>
        </div>
      </div>
      <div class="chart-bars">
        <div class="bar-row"><div class="bar-label">Relevancia de contenido</div><div class="bar-track"><div class="bar-fill accent-dark" style="width:24%">24%</div></div><div class="bar-value">24%</div></div>
        <div class="bar-row"><div class="bar-label">Enlaces entrantes</div><div class="bar-track"><div class="bar-fill accent-dark" style="width:20%">20%</div></div><div class="bar-value">20%</div></div>
        <div class="bar-row"><div class="bar-label">Google Business</div><div class="bar-track"><div class="bar-fill" style="width:17%">17%</div></div><div class="bar-value">17%</div></div>
        <div class="bar-row"><div class="bar-label">Señales on-page</div><div class="bar-track"><div class="bar-fill" style="width:14%">14%</div></div><div class="bar-value">14%</div></div>
        <div class="bar-row"><div class="bar-label">Reseñas</div><div class="bar-track"><div class="bar-fill mid" style="width:11%">11%</div></div><div class="bar-value">11%</div></div>
        <div class="bar-row"><div class="bar-label">Comportamiento (CTR, tiempo)</div><div class="bar-track"><div class="bar-fill mid" style="width:8%">8%</div></div><div class="bar-value">8%</div></div>
        <div class="bar-row"><div class="bar-label">Técnico (velocidad, mobile)</div><div class="bar-track"><div class="bar-fill low" style="width:6%">6%</div></div><div class="bar-value">6%</div></div>
      </div>
    </div>

    <h2 class="sec">Cómo se ve una SERP (página de resultados) local</h2>
    <p>Cuando alguien en tu ciudad busca tu servicio, Google no le muestra 10 resultados iguales. Le muestra esto:</p>

    <div class="mockup">
      <div class="mk-bar">
        <div class="mk-dots"><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-dot"></span></div>
        <div class="mk-url">google.com/search?q=fisioterapeuta+valencia</div>
      </div>
      <div class="serp">
        <div class="serp-search">
          <div class="g"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span></div>
          <div class="serp-q">fisioterapeuta valencia</div>
          <div style="color:#4285f4;font-size:1.2rem">🔍</div>
        </div>
        <div class="serp-tabs"><span>Todo</span><span>Maps</span><span>Imágenes</span><span>Noticias</span><span>Vídeos</span></div>
        <div class="serp-count">Aproximadamente 2.340.000 resultados (0,42 segundos)</div>

        <div class="serp-ad">
          <div class="serp-r-url"><span class="serp-ad-lbl">Anuncio</span> fisio-center.com › valencia</div>
          <div class="serp-r-title">FisioCenter Valencia — Reserva cita online</div>
          <div class="serp-r-desc">Tratamientos personalizados desde 35€. Primera valoración gratuita. <b>Fisioterapeuta</b> colegiado en <b>Valencia</b> centro.</div>
        </div>

        <div class="map-pack">
          <div class="mp-head">
            <div class="mp-t">Lugares · fisioterapeuta cerca de Valencia</div>
            <div class="mp-link">Ver más →</div>
          </div>
          <div class="mp-grid">
            <div class="mp-list">
              <div class="mp-item you">
                <div class="mp-num">A</div>
                <div><div class="mp-name">Tu Clínica <span class="serp-rank-badge you">Tú aquí</span></div><div class="mp-rating"><b>★ 4,9</b> · 127 reseñas · Abierto</div></div>
              </div>
              <div class="mp-item">
                <div class="mp-num">B</div>
                <div><div class="mp-name">FisioVital Valencia</div><div class="mp-rating"><b>★ 4,7</b> · 84 reseñas · Abierto</div></div>
              </div>
              <div class="mp-item">
                <div class="mp-num">C</div>
                <div><div class="mp-name">Centro Osteo & Fisio</div><div class="mp-rating"><b>★ 4,5</b> · 62 reseñas · Abierto</div></div>
              </div>
            </div>
            <div class="mp-map">
              <div class="mp-pin you" style="top:38%;left:28%"></div>
              <div class="mp-pin" style="top:58%;left:62%"></div>
              <div class="mp-pin" style="top:25%;left:72%"></div>
            </div>
          </div>
        </div>

        <div class="serp-result">
          <div class="serp-r-url">tu-clinica.com › valencia <span class="serp-rank-badge you">Tu web</span></div>
          <div class="serp-r-title highlight">Fisioterapeuta en Valencia — Tu Clínica</div>
          <div class="serp-r-desc">Tratamientos de <b>fisioterapia</b> en <b>Valencia</b>. Especialistas en lesiones deportivas y dolor crónico. Reserva tu cita hoy.</div>
        </div>

        <div class="serp-result">
          <div class="serp-r-url">competencia.es › fisioterapia <span class="serp-rank-badge comp">Competencia</span></div>
          <div class="serp-r-title">Fisioterapia Valencia | Competencia Fisio</div>
          <div class="serp-r-desc">Más de 15 años tratando pacientes en <b>Valencia</b>. Reserva tu consulta de <b>fisioterapia</b> al mejor precio.</div>
        </div>
      </div>
    </div>

    <div class="call call-info">
      <div class="call-ico">Clave del curso</div>
      <p>Para dominar SEO local necesitas atacar <strong>tres frentes a la vez</strong>: el Map Pack (Google Business), los resultados orgánicos (tu web) y los anuncios (si quieres). En este curso cubrimos los dos primeros — los que dan tráfico gratis y permanente.</p>
    </div>

    <h2 class="sec">Los mitos que debes olvidar hoy</h2>
    <div class="compare">
      <div class="cmp bad">
        <div class="cmp-hd">Lo que NO funciona</div>
        <h5>Mitos de los años 2010</h5>
        <ul>
          <li>Rellenar la web de palabras clave repetidas</li>
          <li>Comprar 500 enlaces baratos en paquetes</li>
          <li>"Darse de alta en 100 directorios"</li>
          <li>Ocultar texto blanco sobre fondo blanco</li>
          <li>Copiar el contenido de la competencia</li>
        </ul>
      </div>
      <div class="cmp good">
        <div class="cmp-hd">Lo que SÍ funciona hoy</div>
        <h5>SEO 2025</h5>
        <ul>
          <li>Contenido útil que responda dudas reales</li>
          <li>Enlaces de pocas pero buenas webs locales</li>
          <li>Ficha de Google Business impecable y activa</li>
          <li>Experiencia de usuario rápida y clara</li>
          <li>Autoridad real (experiencia demostrada)</li>
        </ul>
      </div>
    </div>

    <h2 class="sec">Checklist del módulo</h2>
    <div class="checklist" data-id="m02">
      <div class="cl-head"><div class="cl-title">Tu punto de partida</div><div class="cl-count"><b>0</b> de <span class="tot">4</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He buscado mi servicio + mi ciudad en Google y he anotado en qué posición aparezco</div><div class="cl-sub">Usa modo incógnito para que no te sesguen los resultados personalizados</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He identificado mis 3 competidores principales en esa búsqueda</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He comprobado si aparezco en el Map Pack (las 3 fichas con mapa)</div></div></div>
      <div class="cl-item" data-key="d"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He entendido las tres fases: rastreo, indexación y ranking</div></div></div>
    </div>
  `
},
{
  id: 'seo-03',
  title: '03 · Investigación de palabras clave',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 03 · Estrategia</div>
      <h1>Si apuntas a las palabras equivocadas, <em>rankear no sirve de nada.</em></h1>
      <p class="mod-lede">El error #1 de los negocios locales: obsesionarse con palabras genéricas imposibles, cuando lo rentable son las búsquedas específicas con intención de compra.</p>
    </div>

    <h2 class="sec">La pirámide de intención de búsqueda</h2>
    <p>No todas las búsquedas valen lo mismo. Alguien que busca "qué es fisioterapia" no te va a comprar. Alguien que busca "fisio para dolor lumbar Valencia precio" <em class="hl">está listo para pagarte hoy</em>.</p>

    <div class="funnel">
      <div class="funnel-row"><div class="funnel-bar">Informacional · "qué es una lámpara LED"</div><div class="funnel-side">Poca intención</div></div>
      <div class="funnel-row"><div class="funnel-bar b2">Navegacional · "philips hue app"</div><div class="funnel-side">Marca</div></div>
      <div class="funnel-row"><div class="funnel-bar b3">Comparativa · "mejores bombillas LED 2025"</div><div class="funnel-side">Investigando</div></div>
      <div class="funnel-row"><div class="funnel-bar b4">Comercial · "tienda iluminación Valencia"</div><div class="funnel-side">Cerca de comprar</div></div>
      <div class="funnel-row"><div class="funnel-bar b5">Transaccional · "comprar lámpara LED Valencia"</div><div class="funnel-side">Compra</div></div>
    </div>

    <h2 class="sec">La fórmula de la keyword local perfecta</h2>
    <p>Para negocios locales, la keyword ganadora casi siempre tiene esta estructura:</p>

    <div class="call call-success">
      <div class="call-ico">Fórmula</div>
      <p style="font-size:1.1rem;font-weight:700;color:var(--black);text-align:center;padding:12px 0">
        [ SERVICIO ] + [ MODIFICADOR ] + [ CIUDAD/BARRIO ]
      </p>
      <p style="text-align:center">Ejemplos: "dentista urgencias Barcelona" · "abogado laboralista Madrid centro" · "peluquería afro Sevilla"</p>
    </div>

    <h2 class="sec">Herramientas que usamos (y sus precios)</h2>
    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>Herramienta</th><th>Para qué</th><th>Plan free</th><th>Plan pago</th><th>Recomendación</th></tr></thead>
        <tbody>
          <tr><td><strong>Google Keyword Planner</strong></td><td>Volúmenes reales de Google</td><td><span class="tag good">Gratis</span></td><td class="price-cell">—</td><td>Imprescindible</td></tr>
          <tr><td><strong>Google Trends</strong></td><td>Tendencias y estacionalidad</td><td><span class="tag good">Gratis</span></td><td class="price-cell">—</td><td>Imprescindible</td></tr>
          <tr><td><strong>Ubersuggest</strong></td><td>Sugerencias rápidas</td><td><span class="tag mid">3 búsq/día</span></td><td class="price-cell">29€/mes</td><td>Para empezar</td></tr>
          <tr><td><strong>Ahrefs</strong></td><td>Análisis profundo + enlaces</td><td><span class="tag bad">Limitado</span></td><td class="price-cell">99€/mes</td><td>Profesional</td></tr>
          <tr><td><strong>Semrush</strong></td><td>All-in-one SEO</td><td><span class="tag bad">Muy limitado</span></td><td class="price-cell">129€/mes</td><td>Profesional</td></tr>
          <tr><td><strong>Answer The Public</strong></td><td>Preguntas que hace la gente</td><td><span class="tag mid">3 búsq/día</span></td><td class="price-cell">9€/mes</td><td>Para blog</td></tr>
          <tr><td><strong>Google Search Console</strong></td><td>Qué búsquedas ya te traen tráfico</td><td><span class="tag good">Gratis</span></td><td class="price-cell">—</td><td>Imprescindible</td></tr>
        </tbody>
      </table>
    </div>

    <h2 class="sec">El proceso paso a paso</h2>
    <ol class="bul">
      <li><strong>Haz un brainstorm de servicios.</strong> Lista todos los servicios que ofreces y cómo los llamaría un cliente (no cómo los llamas tú internamente).</li>
      <li><strong>Combina con modificadores.</strong> Añade: precio, barato, urgente, 24h, especialista, cerca de mí, online, a domicilio.</li>
      <li><strong>Combina con ubicaciones.</strong> Ciudad, barrios, zonas, pueblos vecinos. Cada combinación es una keyword potencial.</li>
      <li><strong>Valida volúmenes.</strong> Mete cada una en Keyword Planner. Busca un mínimo de 50 búsquedas/mes para negocios locales.</li>
      <li><strong>Analiza la competencia.</strong> Busca esa keyword en Google. ¿Quién aparece? ¿Son webs como la tuya o gigantes imposibles?</li>
      <li><strong>Prioriza.</strong> Ordena por: (volumen × intención) / dificultad. Esa es tu hoja de ruta.</li>
    </ol>

    <h2 class="sec">Calcula el valor de cada keyword</h2>
    <div class="calc" data-calc="keyword-value">
      <div class="calc-head">
        <div class="calc-eyebrow">Calculadora · Valor de una keyword</div>
        <h4>¿Cuánto vale rankear para esta búsqueda?</h4>
      </div>
      <div class="calc-inputs">
        <div class="calc-field"><label>Búsquedas mensuales</label><input name="searches" type="number" value="880"></div>
        <div class="calc-field"><label>CTR esperado si estás top 3 (%)</label><input name="ctr" type="number" step="0.5" value="22"></div>
        <div class="calc-field"><label>CPC medio (valor de un clic, €)</label><input name="cpc" type="number" step="0.1" value="2.1"></div>
      </div>
      <div class="calc-out">
        <div class="co-row"><span class="co-lbl">Clics mensuales</span><span class="co-val" data-out="clicks">—</span></div>
        <div class="co-row"><span class="co-lbl">Valor equivalente /mes</span><span class="co-val big" data-out="value">—</span></div>
        <div class="co-row"><span class="co-lbl">Valor equivalente /año</span><span class="co-val" data-out="annual">—</span></div>
      </div>
    </div>

    <h2 class="sec">Ejemplo de mapa de keywords para un dentista</h2>
    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>Keyword</th><th>Volumen</th><th>Intención</th><th>Dificultad</th><th>Prioridad</th></tr></thead>
        <tbody>
          <tr><td>dentista valencia</td><td>2.900</td><td><span class="tag neu">Comercial</span></td><td><span class="tag bad">Alta</span></td><td>Media</td></tr>
          <tr><td>dentista urgencias valencia</td><td>720</td><td><span class="tag good">Transaccional</span></td><td><span class="tag mid">Media</span></td><td><strong>Alta ★</strong></td></tr>
          <tr><td>precio ortodoncia invisible valencia</td><td>390</td><td><span class="tag good">Transaccional</span></td><td><span class="tag mid">Media</span></td><td><strong>Alta ★</strong></td></tr>
          <tr><td>implante dental valencia</td><td>1.300</td><td><span class="tag good">Transaccional</span></td><td><span class="tag bad">Alta</span></td><td>Media</td></tr>
          <tr><td>qué es un empaste</td><td>2.400</td><td><span class="tag bad">Informacional</span></td><td><span class="tag good">Baja</span></td><td>Baja</td></tr>
          <tr><td>limpieza dental ruzafa</td><td>140</td><td><span class="tag good">Transaccional</span></td><td><span class="tag good">Baja</span></td><td><strong>Alta ★</strong></td></tr>
        </tbody>
      </table>
    </div>

    <div class="call call-info">
      <div class="call-ico">Regla de oro</div>
      <p>Empieza por las keywords con <strong>alta intención + baja competencia</strong>, aunque tengan poco volumen. 140 búsquedas/mes de gente que quiere comprar valen más que 10.000 búsquedas de curiosos.</p>
    </div>

    <div class="checklist" data-id="m03">
      <div class="cl-head"><div class="cl-title">Construye tu mapa de keywords</div><div class="cl-count"><b>0</b> de <span class="tot">5</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He listado todos mis servicios como los buscaría un cliente</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He creado 30+ combinaciones servicio × modificador × ubicación</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He validado volúmenes en Google Keyword Planner</div></div></div>
      <div class="cl-item" data-key="d"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He clasificado cada keyword por intención</div></div></div>
      <div class="cl-item" data-key="e"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Tengo mi top 10 de keywords prioritarias</div></div></div>
    </div>
  `
},
{
  id: 'seo-04',
  title: '04 · Análisis de la competencia',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 04 · Estrategia</div>
      <h1>Tu competencia te está <em>dando el mapa gratis.</em></h1>
      <p class="mod-lede">Si alguien ya rankea primero para tu keyword, no necesitas inventar nada. Copia lo que hace bien, haz mejor lo que hace mal, y cierra el hueco.</p>
    </div>

    <h2 class="sec">Los 3 tipos de competidor que debes analizar</h2>
    <div class="cards c3">
      <div class="card-b"><div class="cb-ico">Tipo 1</div><h4>Competencia de negocio</h4><p>Otros negocios del mismo sector y zona. Los de siempre.</p></div>
      <div class="card-b"><div class="cb-ico">Tipo 2</div><h4>Competencia SEO directa</h4><p>Los que rankean en tus keywords (aunque no sean negocios iguales).</p></div>
      <div class="card-b"><div class="cb-ico">Tipo 3</div><h4>Directorios y agregadores</h4><p>Doctoralia, Idealista, Booking... A veces imposibles de batir, mejor aparecer dentro.</p></div>
    </div>

    <h2 class="sec">Framework: auditoría de competencia en 7 puntos</h2>
    <p>Para cada competidor top 3, revisa y puntúa del 1 al 10:</p>

    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>Dimensión</th><th>Qué mirar</th><th>Herramienta</th></tr></thead>
        <tbody>
          <tr><td><strong>Autoridad</strong></td><td>Domain Rating, backlinks totales, edad del dominio</td><td>Ahrefs · Moz</td></tr>
          <tr><td><strong>Contenido</strong></td><td>Nº páginas, frecuencia de publicación, profundidad de temas</td><td>Screaming Frog</td></tr>
          <tr><td><strong>On-page</strong></td><td>Títulos, estructura H1-H6, longitud, schema</td><td>Ver código fuente</td></tr>
          <tr><td><strong>Técnico</strong></td><td>Velocidad, Core Web Vitals, mobile, HTTPS</td><td>PageSpeed Insights</td></tr>
          <tr><td><strong>Google Business</strong></td><td>Nº reseñas, rating medio, frecuencia de posts, fotos</td><td>Google Maps</td></tr>
          <tr><td><strong>Palabras clave</strong></td><td>Para qué rankea, dónde es fuerte y dónde débil</td><td>Ahrefs · Semrush</td></tr>
          <tr><td><strong>Experiencia</strong></td><td>UX, claridad de oferta, CTA, formularios</td><td>Análisis manual</td></tr>
        </tbody>
      </table>
    </div>

    <h2 class="sec">Detectar el "gap" de contenido</h2>
    <p>Esta es la técnica más rentable del SEO competitivo. Herramientas como Ahrefs te dicen exactamente <em class="hl">qué keywords traen tráfico a tu competencia y tú no rankeas</em>. Ahí hay oro.</p>

    <div class="chart">
      <div class="chart-head">
        <div>
          <div class="chart-title">Ejemplo: gap de contenido vs. 3 competidores</div>
          <div class="chart-sub">Nº de keywords top 10 en Google</div>
        </div>
      </div>
      <div class="chart-bars">
        <div class="bar-row"><div class="bar-label">Competidor A</div><div class="bar-track"><div class="bar-fill accent-dark" style="width:88%">412 kw</div></div><div class="bar-value">412</div></div>
        <div class="bar-row"><div class="bar-label">Competidor B</div><div class="bar-track"><div class="bar-fill" style="width:62%">287 kw</div></div><div class="bar-value">287</div></div>
        <div class="bar-row"><div class="bar-label">Competidor C</div><div class="bar-track"><div class="bar-fill mid" style="width:40%">184 kw</div></div><div class="bar-value">184</div></div>
        <div class="bar-row"><div class="bar-label">Tu web actual</div><div class="bar-track"><div class="bar-fill low" style="width:9%">41 kw</div></div><div class="bar-value">41</div></div>
      </div>
    </div>

    <div class="call call-info">
      <div class="call-ico">Ventaja</div>
      <p>Cada keyword en la que todos tus competidores rankean y tú no es una <strong>página que deberías crear ya</strong>. Te da el mapa sin tener que adivinar.</p>
    </div>

    <h2 class="sec">Caso real: clínica estética en Sevilla</h2>
    <div class="case">
      <div class="case-hd">
        <div class="case-eyebrow">Caso de estudio · Sector estética</div>
        <h4>De posición 14 a top 3 en 5 meses analizando a 3 competidores</h4>
      </div>
      <div class="case-body">
        <div class="case-col before">
          <h5>Antes del análisis</h5>
          <div class="case-metric"><span>Keywords top 10</span><b>12</b></div>
          <div class="case-metric"><span>Visitas orgánicas /mes</span><b>340</b></div>
          <div class="case-metric"><span>Leads /mes</span><b>4</b></div>
          <div class="case-metric"><span>Posición media</span><b>18,4</b></div>
        </div>
        <div class="case-col after">
          <h5>5 meses después</h5>
          <div class="case-metric"><span>Keywords top 10</span><b>87</b></div>
          <div class="case-metric"><span>Visitas orgánicas /mes</span><b>2.850</b></div>
          <div class="case-metric"><span>Leads /mes</span><b>38</b></div>
          <div class="case-metric"><span>Posición media</span><b>6,2</b></div>
        </div>
        <div class="case-arrow">↑ +838% en visitas · +850% en leads</div>
      </div>
    </div>

    <div class="checklist" data-id="m04">
      <div class="cl-head"><div class="cl-title">Auditoría de competencia</div><div class="cl-count"><b>0</b> de <span class="tot">5</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He identificado mis 3 competidores directos en SEO</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He analizado cada uno en las 7 dimensiones del framework</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He detectado mi gap de contenido (keywords que ellos tienen y yo no)</div></div></div>
      <div class="cl-item" data-key="d"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He anotado 3 cosas que mi competencia hace peor que yo</div></div></div>
      <div class="cl-item" data-key="e"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Tengo lista de 10 páginas nuevas a crear basadas en el gap</div></div></div>
    </div>
  `
},
{
  id: 'seo-05',
  title: '05 · SEO On-page: la página perfecta',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 05 · Optimización</div>
      <h1>Anatomía de una página <em>que rankea y vende.</em></h1>
      <p class="mod-lede">Una página de servicio mal optimizada es como tener un cartel genial colgado del revés. Aquí tienes el esqueleto exacto que debe seguir cada URL.</p>
    </div>

    <h2 class="sec">Los 10 elementos on-page imprescindibles</h2>
    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>Elemento</th><th>Dónde</th><th>Reglas</th><th>Impacto SEO</th></tr></thead>
        <tbody>
          <tr><td><strong>Title tag</strong></td><td>&lt;head&gt;</td><td>50-60 caracteres · keyword al principio · marca al final</td><td><span class="tag good">Muy alto</span></td></tr>
          <tr><td><strong>Meta description</strong></td><td>&lt;head&gt;</td><td>140-160 caracteres · incluye CTA</td><td><span class="tag mid">Medio (CTR)</span></td></tr>
          <tr><td><strong>H1</strong></td><td>Top página</td><td>Uno solo por página · contiene keyword principal</td><td><span class="tag good">Alto</span></td></tr>
          <tr><td><strong>URL</strong></td><td>Barra de direcciones</td><td>Corta · descriptiva · con guiones · sin parámetros</td><td><span class="tag good">Alto</span></td></tr>
          <tr><td><strong>H2, H3...</strong></td><td>Cuerpo</td><td>Jerarquía lógica · cubren subtemas</td><td><span class="tag mid">Medio</span></td></tr>
          <tr><td><strong>Imágenes</strong></td><td>Cuerpo</td><td>Alt text descriptivo · nombre de archivo · WebP</td><td><span class="tag mid">Medio</span></td></tr>
          <tr><td><strong>Enlaces internos</strong></td><td>Cuerpo</td><td>Anchor text natural · a páginas relacionadas</td><td><span class="tag good">Alto</span></td></tr>
          <tr><td><strong>Schema markup</strong></td><td>&lt;head&gt;</td><td>Tipo LocalBusiness, Service, FAQ</td><td><span class="tag mid">Medio-alto</span></td></tr>
          <tr><td><strong>CTA</strong></td><td>Cuerpo + final</td><td>Visible · específico · botón grande</td><td><span class="tag neu">Conversión</span></td></tr>
          <tr><td><strong>NAP</strong></td><td>Footer</td><td>Nombre · Dirección · Teléfono idénticos a Google Business</td><td><span class="tag good">Alto (local)</span></td></tr>
        </tbody>
      </table>
    </div>

    <h2 class="sec">Anatomía visual: página de servicio perfecta</h2>
    <div class="mockup" style="padding:24px">
      <div style="border:2px dashed var(--green-border);border-radius:8px;padding:20px;margin-bottom:12px;background:var(--green-pale)">
        <div style="font-size:.7rem;color:var(--green-mid);font-weight:800;letter-spacing:1px">① TITLE TAG (no visible en web, sí en Google)</div>
        <div style="font-family:ui-monospace,monospace;font-size:.88rem;margin-top:6px;color:#1a0dab">Fisioterapia deportiva Valencia | Clínica Saludia</div>
      </div>
      <div style="border:1px solid var(--gray-line);border-radius:8px;padding:20px;margin-bottom:12px">
        <div style="font-size:.66rem;color:var(--green-mid);font-weight:800;letter-spacing:1px;margin-bottom:8px">② H1 — UNO SOLO</div>
        <div style="font-size:1.8rem;font-weight:900">Fisioterapia deportiva en Valencia</div>
      </div>
      <div style="border:1px solid var(--gray-line);border-radius:8px;padding:20px;margin-bottom:12px;background:var(--gray-light)">
        <div style="font-size:.66rem;color:var(--green-mid);font-weight:800;letter-spacing:1px;margin-bottom:8px">③ PÁRRAFO DE INTRO — KEYWORD EN LOS PRIMEROS 100 CARACTERES</div>
        <div style="font-size:.92rem;color:var(--gray-dark);line-height:1.6">Especialistas en <b>fisioterapia deportiva en Valencia</b> desde 2009. Tratamos lesiones de corredores, ciclistas, futbolistas y deportistas de alto rendimiento con un método propio y equipamiento de última generación.</div>
      </div>
      <div style="border:1px solid var(--gray-line);border-radius:8px;padding:20px;margin-bottom:12px">
        <div style="font-size:.66rem;color:var(--green-mid);font-weight:800;letter-spacing:1px;margin-bottom:8px">④ H2 — VARIACIONES DE LA KEYWORD</div>
        <div style="font-size:1.2rem;font-weight:800;margin-bottom:4px">Tratamientos de fisioterapia deportiva que ofrecemos</div>
        <div style="font-size:1.2rem;font-weight:800;margin-bottom:4px">Por qué elegir nuestra clínica en Valencia</div>
        <div style="font-size:1.2rem;font-weight:800">Precios y duración de sesiones</div>
      </div>
      <div style="border:1px solid var(--gray-line);border-radius:8px;padding:20px;margin-bottom:12px">
        <div style="font-size:.66rem;color:var(--green-mid);font-weight:800;letter-spacing:1px;margin-bottom:8px">⑤ FAQ — APUNTA A "PEOPLE ALSO ASK"</div>
        <div style="font-size:.9rem;font-weight:700;margin-bottom:6px">¿Cuánto cuesta una sesión de fisioterapia deportiva en Valencia?</div>
        <div style="font-size:.9rem;font-weight:700;margin-bottom:6px">¿Cuánto tarda en curar una lesión muscular?</div>
        <div style="font-size:.9rem;font-weight:700">¿Puedo ir sin diagnóstico médico previo?</div>
      </div>
      <div style="border:1px solid var(--gray-line);border-radius:8px;padding:20px;background:var(--green-dark);color:#fff">
        <div style="font-size:.66rem;color:var(--green-light);font-weight:800;letter-spacing:1px;margin-bottom:8px">⑥ NAP EN FOOTER + CTA VISIBLE</div>
        <div style="font-size:.95rem;font-weight:700">Clínica Saludia · C/ Colón 42, 46004 Valencia · 963 000 000</div>
      </div>
    </div>

    <h2 class="sec">Longitud ideal por tipo de página</h2>
    <div class="chart">
      <div class="chart-head"><div><div class="chart-title">Palabras recomendadas por tipo de página</div><div class="chart-sub">Promedio de top 3 en Google, sector servicios locales</div></div></div>
      <div class="chart-bars">
        <div class="bar-row"><div class="bar-label">Home</div><div class="bar-track"><div class="bar-fill" style="width:40%">600-900</div></div><div class="bar-value">~800</div></div>
        <div class="bar-row"><div class="bar-label">Servicio</div><div class="bar-track"><div class="bar-fill accent-dark" style="width:60%">1.000-1.500</div></div><div class="bar-value">~1.200</div></div>
        <div class="bar-row"><div class="bar-label">Localización</div><div class="bar-track"><div class="bar-fill" style="width:45%">800-1.200</div></div><div class="bar-value">~1.000</div></div>
        <div class="bar-row"><div class="bar-label">Blog informativo</div><div class="bar-track"><div class="bar-fill accent-dark" style="width:85%">1.800-2.500</div></div><div class="bar-value">~2.000</div></div>
        <div class="bar-row"><div class="bar-label">Guía completa</div><div class="bar-track"><div class="bar-fill accent-dark" style="width:100%">3.000+</div></div><div class="bar-value">3.000+</div></div>
      </div>
    </div>

    <div class="checklist" data-id="m05">
      <div class="cl-head"><div class="cl-title">Optimiza tu página estrella</div><div class="cl-count"><b>0</b> de <span class="tot">8</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Mi title tag incluye keyword + ubicación + marca en menos de 60 caracteres</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Mi meta description es persuasiva y tiene CTA</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Tengo UN solo H1 con la keyword principal</div></div></div>
      <div class="cl-item" data-key="d"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Mi URL es corta y descriptiva</div></div></div>
      <div class="cl-item" data-key="e"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">La página tiene al menos 1000 palabras de contenido útil</div></div></div>
      <div class="cl-item" data-key="f"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Las imágenes tienen alt text descriptivo</div></div></div>
      <div class="cl-item" data-key="g"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Hay enlaces internos a otras páginas relevantes</div></div></div>
      <div class="cl-item" data-key="h"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">El NAP (nombre, dirección, teléfono) está en el footer</div></div></div>
    </div>
  `
},
{
  id: 'seo-06',
  title: '06 · SEO Técnico sin ser técnico',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 06 · Técnico</div>
      <h1>Los 7 fallos técnicos que <em>penalizan tu web cada día.</em></h1>
      <p class="mod-lede">No necesitas saber programar. Solo necesitas saber qué revisar y cómo pedírselo a tu desarrollador. Este módulo te convierte en el jefe informado.</p>
    </div>

    <h2 class="sec">Core Web Vitals: los 3 números que Google mira</h2>
    <p>Desde 2021, Google usa tres métricas de experiencia de usuario como factor de ranking. Son las famosas <em class="hl">Core Web Vitals</em>.</p>

    <div class="cards c3">
      <div class="card-b">
        <div class="cb-ico">LCP</div>
        <h4>Largest Contentful Paint</h4>
        <p>Cuánto tarda en cargar lo más grande de tu página. <strong>Ideal: &lt;2,5 s</strong></p>
      </div>
      <div class="card-b">
        <div class="cb-ico">INP</div>
        <h4>Interaction to Next Paint</h4>
        <p>Cuánto tarda tu web en responder cuando alguien hace clic. <strong>Ideal: &lt;200 ms</strong></p>
      </div>
      <div class="card-b">
        <div class="cb-ico">CLS</div>
        <h4>Cumulative Layout Shift</h4>
        <p>Cuánto "baila" el contenido al cargar. <strong>Ideal: &lt;0,1</strong></p>
      </div>
    </div>

    <h2 class="sec">Los 7 fallos técnicos más comunes</h2>

    <div class="call call-danger">
      <div class="call-ico">Fallo #1</div>
      <p><strong>Web lenta.</strong> Por cada segundo extra de carga, pierdes un 20% de visitantes. Usa PageSpeed Insights y apunta a 90+ en móvil.</p>
    </div>
    <div class="call call-danger">
      <div class="call-ico">Fallo #2</div>
      <p><strong>No responsive / mal diseño móvil.</strong> Google indexa primero la versión móvil. Si tu web no funciona bien en un teléfono, no rankeas.</p>
    </div>
    <div class="call call-danger">
      <div class="call-ico">Fallo #3</div>
      <p><strong>Sin HTTPS.</strong> El candadito. Sin certificado SSL, los navegadores marcan tu web como "no segura" y Google la penaliza.</p>
    </div>
    <div class="call call-danger">
      <div class="call-ico">Fallo #4</div>
      <p><strong>Sitemap.xml roto o inexistente.</strong> Es el mapa que le das a Google. Sin él, hay páginas que nunca va a descubrir.</p>
    </div>
    <div class="call call-danger">
      <div class="call-ico">Fallo #5</div>
      <p><strong>Robots.txt bloqueando sin querer.</strong> El error clásico: el programador deja "Disallow: /" y toda la web queda oculta a Google.</p>
    </div>
    <div class="call call-danger">
      <div class="call-ico">Fallo #6</div>
      <p><strong>Enlaces rotos (404) sin redirección.</strong> Cada URL rota que Google encuentra es una señal de mantenimiento pobre.</p>
    </div>
    <div class="call call-danger">
      <div class="call-ico">Fallo #7</div>
      <p><strong>Contenido duplicado.</strong> La misma página accesible desde varias URLs diluye tu autoridad. Usa canonical tags.</p>
    </div>

    <h2 class="sec">Herramientas de diagnóstico (todas con plan gratis)</h2>
    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>Herramienta</th><th>Qué diagnostica</th><th>Nivel</th></tr></thead>
        <tbody>
          <tr><td><strong>Google Search Console</strong></td><td>Errores de indexación, posiciones, clicks, cobertura</td><td><span class="tag good">Fácil</span></td></tr>
          <tr><td><strong>PageSpeed Insights</strong></td><td>Velocidad y Core Web Vitals</td><td><span class="tag good">Fácil</span></td></tr>
          <tr><td><strong>Screaming Frog (500 URLs gratis)</strong></td><td>Auditoría técnica completa</td><td><span class="tag mid">Media</span></td></tr>
          <tr><td><strong>Google Rich Results Test</strong></td><td>Validación de schema markup</td><td><span class="tag good">Fácil</span></td></tr>
          <tr><td><strong>Sitebulb</strong></td><td>Auditoría visual, muy completa</td><td><span class="tag mid">Media</span></td></tr>
          <tr><td><strong>Ahrefs Webmaster Tools</strong></td><td>Errores técnicos + backlinks (gratis)</td><td><span class="tag mid">Media</span></td></tr>
        </tbody>
      </table>
    </div>

    <div class="call call-success">
      <div class="call-ico">Pro tip</div>
      <p>Si no te quieres meter en esto, envía un correo a tu desarrollador con estos 7 puntos y pide un informe de estado. Con esta lista ya suenas como un jefe que sabe lo que pide.</p>
    </div>

    <div class="checklist" data-id="m06">
      <div class="cl-head"><div class="cl-title">Diagnóstico técnico</div><div class="cl-count"><b>0</b> de <span class="tot">7</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He pasado mi home por PageSpeed Insights</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Mi web tiene HTTPS (candadito verde)</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Tengo Google Search Console activo y verificado</div></div></div>
      <div class="cl-item" data-key="d"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He comprobado mi sitemap.xml</div></div></div>
      <div class="cl-item" data-key="e"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Mi robots.txt no bloquea contenido importante</div></div></div>
      <div class="cl-item" data-key="f"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">No tengo errores 404 sin redirigir</div></div></div>
      <div class="cl-item" data-key="g"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">La web se ve bien en un móvil real</div></div></div>
    </div>
  `
},
{
  id: 'seo-07',
  title: '07 · Google Business Profile al 100%',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 07 · SEO Local</div>
      <h1>Tu ficha de Google Business <em>es más importante que tu web.</em></h1>
      <p class="mod-lede">Para un negocio local, la ficha en Google Maps/Business Profile determina quién aparece en el "Map Pack" — las 3 fichas con mapa. Y ahí va el 44% de los clics.</p>
    </div>

    <h2 class="sec">Por qué importa tanto</h2>
    <div class="stats-row">
      <div class="st"><div class="st-num">44<span>%</span></div><div class="st-lbl">De clics en búsquedas locales van al Map Pack</div></div>
      <div class="st"><div class="st-num">86<span>%</span></div><div class="st-lbl">De consumidores revisan reseñas antes de decidir</div></div>
      <div class="st"><div class="st-num">5<span>x</span></div><div class="st-lbl">Más probable recibir clic si tienes fotos</div></div>
      <div class="st"><div class="st-num">70<span>%</span></div><div class="st-lbl">De usuarios llaman o visitan tras verte en Maps</div></div>
    </div>

    <h2 class="sec">Los 3 factores de ranking en Maps</h2>
    <div class="cards c3">
      <div class="card-b"><div class="cb-ico">1</div><h4>Relevancia</h4><p>¿Tu ficha coincide con lo que se busca? Categorías, servicios, descripciones.</p></div>
      <div class="card-b"><div class="cb-ico">2</div><h4>Distancia</h4><p>¿Estás cerca de quien busca? No lo puedes cambiar, pero sí afinar zonas.</p></div>
      <div class="card-b"><div class="cb-ico">3</div><h4>Prominencia</h4><p>¿Cuánto se habla de ti? Reseñas, menciones, enlaces, autoridad online.</p></div>
    </div>

    <h2 class="sec">Los 15 elementos de una ficha 10/10</h2>
    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>#</th><th>Elemento</th><th>Regla clave</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Nombre del negocio</td><td>Exacto como en cartelería · sin añadir keywords</td></tr>
          <tr><td>2</td><td>Categoría principal</td><td>La más específica posible · determina el 40% del ranking</td></tr>
          <tr><td>3</td><td>Categorías secundarias</td><td>Hasta 9 · añade todas las que apliquen</td></tr>
          <tr><td>4</td><td>Dirección</td><td>Exacta · idéntica a la de tu web y Facebook (NAP)</td></tr>
          <tr><td>5</td><td>Teléfono</td><td>Local, no 900 · único para ti</td></tr>
          <tr><td>6</td><td>Horarios</td><td>Exactos · actualiza en festivos</td></tr>
          <tr><td>7</td><td>Web</td><td>Enlace a URL específica si es posible (tu página local)</td></tr>
          <tr><td>8</td><td>Descripción</td><td>750 caracteres · incluye servicios + ciudad naturalmente</td></tr>
          <tr><td>9</td><td>Servicios</td><td>Añade todos · cada servicio es una oportunidad de keyword</td></tr>
          <tr><td>10</td><td>Productos</td><td>Con fotos y precios · si aplica</td></tr>
          <tr><td>11</td><td>Fotos</td><td>Mínimo 10 · logo, fachada, interior, equipo, trabajos</td></tr>
          <tr><td>12</td><td>Posts semanales</td><td>Ofertas, novedades, eventos · renuevan la ficha</td></tr>
          <tr><td>13</td><td>Preguntas y respuestas</td><td>Adelántate: publica tú las FAQ y respóndelas</td></tr>
          <tr><td>14</td><td>Reseñas</td><td>Volumen + frescura + respuesta del dueño</td></tr>
          <tr><td>15</td><td>Mensajes activados</td><td>Permite a clientes contactarte desde la ficha</td></tr>
        </tbody>
      </table>
    </div>

    <h2 class="sec">El efecto de optimizar (caso real)</h2>
    <div class="case">
      <div class="case-hd">
        <div class="case-eyebrow">Caso de estudio · Peluquería en Bilbao</div>
        <h4>De fuera del Map Pack a posición #1 en 90 días</h4>
      </div>
      <div class="case-body">
        <div class="case-col before">
          <h5>Mes 0 (ficha abandonada)</h5>
          <div class="case-metric"><span>Posición en Maps</span><b>#12</b></div>
          <div class="case-metric"><span>Vistas de la ficha /mes</span><b>420</b></div>
          <div class="case-metric"><span>Acciones (llamadas/rutas)</span><b>18</b></div>
          <div class="case-metric"><span>Reseñas</span><b>23</b></div>
          <div class="case-metric"><span>Fotos</span><b>4</b></div>
        </div>
        <div class="case-col after">
          <h5>Mes 3 (ficha optimizada)</h5>
          <div class="case-metric"><span>Posición en Maps</span><b>#1</b></div>
          <div class="case-metric"><span>Vistas de la ficha /mes</span><b>4.820</b></div>
          <div class="case-metric"><span>Acciones (llamadas/rutas)</span><b>287</b></div>
          <div class="case-metric"><span>Reseñas</span><b>104</b></div>
          <div class="case-metric"><span>Fotos</span><b>56</b></div>
        </div>
        <div class="case-arrow">↑ +1047% en vistas · +1494% en acciones</div>
      </div>
    </div>

    <div class="checklist" data-id="m07">
      <div class="cl-head"><div class="cl-title">Auditoría de tu ficha</div><div class="cl-count"><b>0</b> de <span class="tot">10</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He reclamado y verificado mi ficha</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Categoría principal es la más específica posible</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He añadido todas las categorías secundarias relevantes</div></div></div>
      <div class="cl-item" data-key="d"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Mi NAP coincide en ficha, web y redes</div></div></div>
      <div class="cl-item" data-key="e"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He subido al menos 10 fotos de calidad</div></div></div>
      <div class="cl-item" data-key="f"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Descripción de 750 caracteres optimizada</div></div></div>
      <div class="cl-item" data-key="g"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He añadido todos mis servicios</div></div></div>
      <div class="cl-item" data-key="h"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He publicado al menos un post esta semana</div></div></div>
      <div class="cl-item" data-key="i"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He activado mensajes directos</div></div></div>
      <div class="cl-item" data-key="j"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Tengo proceso para pedir reseñas</div></div></div>
    </div>
  `
},
{
  id: 'seo-08',
  title: '08 · Estrategia de reseñas',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 08 · SEO Local</div>
      <h1>Las reseñas son <em>el nuevo boca a boca.</em></h1>
      <p class="mod-lede">Son señal de ranking, pero sobre todo son el factor de conversión #1. La diferencia entre un negocio con 4,7★ y uno con 4,2★ en la misma calle puede ser triplicar las llamadas.</p>
    </div>

    <h2 class="sec">El impacto matemático de las reseñas</h2>
    <div class="chart">
      <div class="chart-head"><div><div class="chart-title">% de usuarios que contactan según rating</div><div class="chart-sub">Estudio sobre 12.000 búsquedas locales, 2024</div></div></div>
      <div class="chart-bars">
        <div class="bar-row"><div class="bar-label">★ 5,0</div><div class="bar-track"><div class="bar-fill accent-dark" style="width:76%">76%</div></div><div class="bar-value">76%</div></div>
        <div class="bar-row"><div class="bar-label">★ 4,5-4,9</div><div class="bar-track"><div class="bar-fill accent-dark" style="width:68%">68%</div></div><div class="bar-value">68%</div></div>
        <div class="bar-row"><div class="bar-label">★ 4,0-4,4</div><div class="bar-track"><div class="bar-fill" style="width:42%">42%</div></div><div class="bar-value">42%</div></div>
        <div class="bar-row"><div class="bar-label">★ 3,5-3,9</div><div class="bar-track"><div class="bar-fill mid" style="width:19%">19%</div></div><div class="bar-value">19%</div></div>
        <div class="bar-row"><div class="bar-label">★ &lt; 3,5</div><div class="bar-track"><div class="bar-fill low" style="width:4%">4%</div></div><div class="bar-value">4%</div></div>
      </div>
    </div>

    <h2 class="sec">Las 4 dimensiones que mira Google</h2>
    <div class="cards">
      <div class="card-b"><div class="cb-ico">Cantidad</div><h4>Volumen total</h4><p>Más reseñas = más prominencia. El punto dulce empieza en 50+.</p></div>
      <div class="card-b"><div class="cb-ico">Calidad</div><h4>Media de estrellas</h4><p>Objetivo: mantenerse por encima de 4,5 sin manipular.</p></div>
      <div class="card-b"><div class="cb-ico">Frecuencia</div><h4>Reseñas recientes</h4><p>Google prioriza negocios activos. Una reseña al mes mínimo.</p></div>
      <div class="card-b"><div class="cb-ico">Respuesta</div><h4>Engagement del dueño</h4><p>Responder todas las reseñas (buenas y malas) mejora ranking.</p></div>
    </div>

    <h2 class="sec">Sistema de captación de reseñas en 4 pasos</h2>
    <ol class="bul">
      <li><strong>Momento exacto:</strong> pide la reseña cuando el cliente está más feliz (no al final del servicio, sino al día siguiente si ha ido bien).</li>
      <li><strong>Canal directo:</strong> SMS o WhatsApp con enlace corto a Google. Evita email (tasa de clic 2x menor).</li>
      <li><strong>Mensaje corto:</strong> "Hola [nombre], gracias por venir hoy. ¿Podrías dejarnos una reseña rápida aquí? [link]. Nos ayuda muchísimo."</li>
      <li><strong>Automatiza:</strong> herramientas como Trustmary, NiceJob o un simple Zapier pueden enviarlo tras cada cita/compra.</li>
    </ol>

    <h2 class="sec">Cómo responder reseñas (plantillas)</h2>
    <div class="compare">
      <div class="cmp good">
        <div class="cmp-hd">Reseña positiva 5★</div>
        <p style="font-size:.88rem;color:var(--gray-dark);line-height:1.6;font-style:italic">"¡Gracias, [nombre]! Nos alegra muchísimo que la experiencia con [servicio específico] haya sido buena. Te esperamos pronto. — [Tu nombre], [Negocio]"</p>
      </div>
      <div class="cmp bad">
        <div class="cmp-hd">Reseña negativa 1★</div>
        <p style="font-size:.88rem;color:var(--gray-dark);line-height:1.6;font-style:italic">"Hola [nombre], sentimos mucho lo ocurrido. No es el estándar que queremos ofrecer. Te escribimos por privado para resolverlo. Gracias por avisarnos — ayuda a mejorar. — [Tu nombre]"</p>
      </div>
    </div>

    <div class="call call-warn">
      <div class="call-ico">Prohibido</div>
      <p>Nunca compres reseñas ni uses "granjas". Google detecta patrones y puede desaparecer toda tu ficha. Una sola reseña falsa descubierta puede costar años de trabajo.</p>
    </div>

    <div class="checklist" data-id="m08">
      <div class="cl-head"><div class="cl-title">Tu sistema de reseñas</div><div class="cl-count"><b>0</b> de <span class="tot">6</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Tengo el enlace corto para pedir reseñas en Google</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Defino el momento exacto en el que pido la reseña</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Tengo plantilla de mensaje corto por SMS/WhatsApp</div></div></div>
      <div class="cl-item" data-key="d"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Respondo todas las reseñas en menos de 48 horas</div></div></div>
      <div class="cl-item" data-key="e"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Tengo plantilla para reseñas positivas y negativas</div></div></div>
      <div class="cl-item" data-key="f"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Meta: 4 reseñas nuevas al mes mínimo</div></div></div>
    </div>
  `
},
{
  id: 'seo-09',
  title: '09 · Contenido que rankea y vende',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 09 · Contenido</div>
      <h1>El blog <em>no es un diario.</em> Es tu máquina de clientes.</h1>
      <p class="mod-lede">La mayoría de negocios locales tienen blogs que son listas aleatorias de noticias. El blog que funciona es el que responde exactamente las preguntas que tus clientes hacen en Google.</p>
    </div>

    <h2 class="sec">La fórmula del artículo que rankea</h2>
    <div class="call call-success">
      <div class="call-ico">Fórmula</div>
      <p style="font-size:1.1rem;font-weight:700;text-align:center;padding:12px 0;color:var(--black)">Pregunta real + respuesta clara + profundidad + experiencia demostrada + CTA</p>
    </div>

    <h2 class="sec">Los 5 tipos de artículos ganadores</h2>
    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>Tipo</th><th>Formato</th><th>Ejemplo</th><th>Longitud</th></tr></thead>
        <tbody>
          <tr><td><strong>Pregunta directa</strong></td><td>¿Pregunta? → Respuesta</td><td>¿Cuánto cuesta un ortodoncista en Valencia?</td><td>1.200-1.800</td></tr>
          <tr><td><strong>Guía completa</strong></td><td>Guía de X: todo lo que necesitas saber</td><td>Guía completa de mudanzas en Madrid</td><td>2.500-4.000</td></tr>
          <tr><td><strong>Comparativa</strong></td><td>X vs Y: cuál elegir</td><td>Ortodoncia invisible vs brackets: qué elegir</td><td>1.500-2.500</td></tr>
          <tr><td><strong>Lista</strong></td><td>Los N mejores X en [ciudad]</td><td>Los 8 mejores parques de Barcelona para niños</td><td>1.500-2.500</td></tr>
          <tr><td><strong>Proceso paso a paso</strong></td><td>Cómo hacer X</td><td>Cómo preparar tu piscina antes del verano</td><td>1.200-2.000</td></tr>
        </tbody>
      </table>
    </div>

    <h2 class="sec">Estructura de un artículo 10/10</h2>
    <div class="funnel">
      <div class="funnel-row"><div class="funnel-bar">1. Title: keyword + beneficio</div><div class="funnel-side">Atención</div></div>
      <div class="funnel-row"><div class="funnel-bar b2">2. Introducción (3 líneas, responde en la primera)</div><div class="funnel-side">Validación</div></div>
      <div class="funnel-row"><div class="funnel-bar b3">3. Tabla/lista de contenidos</div><div class="funnel-side">Navegación</div></div>
      <div class="funnel-row"><div class="funnel-bar b4">4. Cuerpo con H2 por subtema</div><div class="funnel-side">Profundidad</div></div>
      <div class="funnel-row"><div class="funnel-bar b5">5. FAQ + CTA + siguiente paso</div><div class="funnel-side">Conversión</div></div>
    </div>

    <h2 class="sec">Frecuencia óptima según sector</h2>
    <div class="chart">
      <div class="chart-head"><div><div class="chart-title">Artículos/mes para ver resultados en 6 meses</div><div class="chart-sub">Recomendación según nivel de competencia</div></div></div>
      <div class="chart-bars">
        <div class="bar-row"><div class="bar-label">Nicho poco competido</div><div class="bar-track"><div class="bar-fill accent-dark" style="width:25%">2/mes</div></div><div class="bar-value">2</div></div>
        <div class="bar-row"><div class="bar-label">Negocio local típico</div><div class="bar-track"><div class="bar-fill accent-dark" style="width:40%">4/mes</div></div><div class="bar-value">4</div></div>
        <div class="bar-row"><div class="bar-label">Sector competido</div><div class="bar-track"><div class="bar-fill" style="width:70%">8/mes</div></div><div class="bar-value">8</div></div>
        <div class="bar-row"><div class="bar-label">Sector saturado</div><div class="bar-track"><div class="bar-fill mid" style="width:100%">12+/mes</div></div><div class="bar-value">12+</div></div>
      </div>
    </div>

    <div class="call call-info">
      <div class="call-ico">Calidad > cantidad</div>
      <p>Un artículo de 3.000 palabras bien investigado vale más que cinco de 600 palabras mal escritos. Google recompensa profundidad y experiencia, no volumen puro.</p>
    </div>

    <h2 class="sec">E-E-A-T: el marco de calidad de Google</h2>
    <div class="cards">
      <div class="card-b"><div class="cb-ico">Experience</div><h4>Experiencia real</h4><p>Mostrar que tú o tu equipo lo habéis hecho. Casos, fotos propias, ejemplos concretos.</p></div>
      <div class="card-b"><div class="cb-ico">Expertise</div><h4>Experticia técnica</h4><p>Autor identificado con credenciales. "Por Dr. X, colegiado nº..."</p></div>
      <div class="card-b"><div class="cb-ico">Authority</div><h4>Autoridad</h4><p>Menciones de terceros, enlaces de webs reconocidas, prensa.</p></div>
      <div class="card-b"><div class="cb-ico">Trust</div><h4>Confianza</h4><p>Datos de contacto claros, política de privacidad, reseñas visibles.</p></div>
    </div>

    <div class="checklist" data-id="m09">
      <div class="cl-head"><div class="cl-title">Plan de contenido</div><div class="cl-count"><b>0</b> de <span class="tot">5</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Tengo calendario editorial de 3 meses</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Cada artículo tiene keyword principal asignada</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Mis artículos siguen la estructura de 5 bloques</div></div></div>
      <div class="cl-item" data-key="d"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Cada artículo tiene autor identificado (E-E-A-T)</div></div></div>
      <div class="cl-item" data-key="e"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Cada artículo tiene CTA al final hacia un servicio</div></div></div>
    </div>
  `
},
{
  id: 'seo-10',
  title: '10 · Enlaces (link building) sin quemarse',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 10 · Autoridad</div>
      <h1>Un enlace bueno vale más que <em>100 enlaces baratos.</em></h1>
      <p class="mod-lede">Los enlaces son el segundo factor de ranking más importante. Pero comprarlos barato es la forma más rápida de que Google penalice tu web. Aquí tienes la estrategia limpia y rentable.</p>
    </div>

    <h2 class="sec">Qué es un buen enlace</h2>
    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>Dimensión</th><th>Malo</th><th>Bueno</th><th>Excelente</th></tr></thead>
        <tbody>
          <tr><td><strong>Relevancia</strong></td><td>Web casino enlaza a dentista</td><td>Web genérica local</td><td>Web del mismo sector/ciudad</td></tr>
          <tr><td><strong>Autoridad (DR)</strong></td><td>DR 0-10</td><td>DR 20-40</td><td>DR 50+</td></tr>
          <tr><td><strong>Tráfico</strong></td><td>Página sin visitas</td><td>Página con tráfico</td><td>Página ya rankeando</td></tr>
          <tr><td><strong>Anchor text</strong></td><td>"Clic aquí"</td><td>Marca + descripción</td><td>Natural, contextual</td></tr>
          <tr><td><strong>Ubicación</strong></td><td>Footer o sidebar</td><td>Dentro del cuerpo</td><td>Cuerpo de artículo editorial</td></tr>
          <tr><td><strong>Dofollow</strong></td><td>Nofollow sponsored</td><td>Nofollow natural</td><td>Dofollow editorial</td></tr>
        </tbody>
      </table>
    </div>

    <h2 class="sec">Las 8 estrategias éticas que sí funcionan</h2>
    <div class="cards">
      <div class="card-b"><div class="cb-ico">01</div><h4>Directorios locales de calidad</h4><p>Cámara de comercio, asociaciones del sector, páginas amarillas locales.</p></div>
      <div class="card-b"><div class="cb-ico">02</div><h4>Guest posts en medios locales</h4><p>Escribe un artículo útil para diarios locales o blogs del sector.</p></div>
      <div class="card-b"><div class="cb-ico">03</div><h4>Patrocinios y colaboraciones</h4><p>Evento del barrio, equipo deportivo, ONG. Salen con enlace.</p></div>
      <div class="card-b"><div class="cb-ico">04</div><h4>HARO / periodistas</h4><p>Responde a periodistas que piden fuentes. Enlace en medios tipo 20minutos.</p></div>
      <div class="card-b"><div class="cb-ico">05</div><h4>Menciones no enlazadas</h4><p>Busca quién te cita sin enlace → pide el enlace.</p></div>
      <div class="card-b"><div class="cb-ico">06</div><h4>Contenido linkable</h4><p>Estudios propios, datos únicos, herramientas gratuitas = imán de enlaces.</p></div>
      <div class="card-b"><div class="cb-ico">07</div><h4>Intercambios no directos</h4><p>A enlaza a B, B enlaza a C, C enlaza a A. Triangular es legítimo.</p></div>
      <div class="card-b"><div class="cb-ico">08</div><h4>Broken link building</h4><p>Encuentra enlaces rotos en webs relevantes, ofrece tu página como reemplazo.</p></div>
    </div>

    <div class="call call-danger">
      <div class="call-ico">Red flags</div>
      <p>Huye de: PBNs (redes de blogs privados), servicios de "100 enlaces por 50€", directorios extranjeros sin relación, comentarios en blogs con tu keyword como anchor, firmas en foros como estrategia.</p>
    </div>

    <h2 class="sec">Velocidad de adquisición ideal</h2>
    <div class="chart">
      <div class="chart-head"><div><div class="chart-title">Ritmo saludable de enlaces nuevos</div><div class="chart-sub">Nuevos referring domains por mes, negocio local</div></div></div>
      <div class="chart-bars">
        <div class="bar-row"><div class="bar-label">Mes 1-3 (arranque)</div><div class="bar-track"><div class="bar-fill" style="width:25%">2-4</div></div><div class="bar-value">2-4</div></div>
        <div class="bar-row"><div class="bar-label">Mes 4-6 (ritmo)</div><div class="bar-track"><div class="bar-fill accent-dark" style="width:45%">4-7</div></div><div class="bar-value">4-7</div></div>
        <div class="bar-row"><div class="bar-label">Mes 7-12 (escalada)</div><div class="bar-track"><div class="bar-fill accent-dark" style="width:65%">6-10</div></div><div class="bar-value">6-10</div></div>
        <div class="bar-row"><div class="bar-label">Red flag (spam)</div><div class="bar-track"><div class="bar-fill mid" style="width:100%">50+ /mes</div></div><div class="bar-value">50+</div></div>
      </div>
    </div>

    <div class="checklist" data-id="m10">
      <div class="cl-head"><div class="cl-title">Plan de enlaces</div><div class="cl-count"><b>0</b> de <span class="tot">5</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He hecho auditoría de mis enlaces actuales (Ahrefs Webmaster free)</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Tengo lista de 20 sitios locales potenciales</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He probado al menos 2 estrategias de las 8</div></div></div>
      <div class="cl-item" data-key="d"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He buscado menciones de mi marca sin enlace</div></div></div>
      <div class="cl-item" data-key="e"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Objetivo mensual de enlaces definido y realista</div></div></div>
    </div>
  `
},
{
  id: 'seo-11',
  title: '11 · SEO para IA (ChatGPT, Perplexity, Gemini)',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 11 · Futuro</div>
      <h1>El buscador ya no es <em>solo Google.</em></h1>
      <p class="mod-lede">Cada vez más gente pregunta directamente a ChatGPT o Perplexity "qué fisioterapeuta recomiendas en Valencia". Si no optimizas para ser citado por IAs, estás fuera de un canal que crece el 40% anual.</p>
    </div>

    <h2 class="sec">Cómo eligen las IAs a quién citar</h2>
    <div class="cards c3">
      <div class="card-b"><div class="cb-ico">1</div><h4>Datos estructurados</h4><p>Schema markup bien puesto → te entienden en segundos.</p></div>
      <div class="card-b"><div class="cb-ico">2</div><h4>Menciones consistentes</h4><p>Tu nombre + servicio + ciudad repetidos coherentemente en toda la web.</p></div>
      <div class="card-b"><div class="cb-ico">3</div><h4>Contenido citable</h4><p>Frases claras, datos concretos, respuestas directas. Las IAs odian el fluff.</p></div>
    </div>

    <h2 class="sec">Schema markup: los 5 tipos que importan</h2>
    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>Schema</th><th>Para qué</th><th>Dónde</th></tr></thead>
        <tbody>
          <tr><td><strong>LocalBusiness</strong></td><td>Dice a Google/IA qué eres, dónde y cuándo abres</td><td>Home + contacto</td></tr>
          <tr><td><strong>Service</strong></td><td>Cada servicio tuyo con precio y descripción</td><td>Páginas de servicio</td></tr>
          <tr><td><strong>FAQPage</strong></td><td>Preguntas y respuestas — muy citables por IA</td><td>FAQ + artículos</td></tr>
          <tr><td><strong>Review/AggregateRating</strong></td><td>Tus reseñas aparecen con estrellas en SERP</td><td>Home + servicios</td></tr>
          <tr><td><strong>Article</strong></td><td>Autor, fecha, tipo de artículo</td><td>Cada post de blog</td></tr>
        </tbody>
      </table>
    </div>

    <h2 class="sec">Escribir para ser citado por IA</h2>
    <div class="compare">
      <div class="cmp bad">
        <div class="cmp-hd">Frase poco citable</div>
        <p style="font-size:.9rem;color:var(--gray-dark);line-height:1.6;font-style:italic">"Ofrecemos una amplia variedad de servicios odontológicos de calidad superior para toda la familia con atención personalizada."</p>
        <div style="font-size:.78rem;color:#b91c1c;margin-top:8px">Genérica · sin datos · sin contexto</div>
      </div>
      <div class="cmp good">
        <div class="cmp-hd">Frase citable</div>
        <p style="font-size:.9rem;color:var(--gray-dark);line-height:1.6;font-style:italic">"La limpieza dental en Valencia cuesta entre 45€ y 80€ según el centro. En Clínica Saludia la ofrecemos a 55€ con revisión incluida."</p>
        <div style="font-size:.78rem;color:var(--green-mid);margin-top:8px">Dato concreto · ciudad · precio · marca</div>
      </div>
    </div>

    <h2 class="sec">Cómo probar si una IA te menciona</h2>
    <ol class="bul">
      <li>Abre ChatGPT, Perplexity y Gemini</li>
      <li>Haz la pregunta exacta que haría un cliente: "recomiéndame un [servicio] en [ciudad]"</li>
      <li>Anota quién sale. Si no sales tú, anota quién sí</li>
      <li>Revisa qué tienen ellos en su web que tú no tienes</li>
      <li>Repite cada mes</li>
    </ol>

    <div class="call call-info">
      <div class="call-ico">Llms.txt</div>
      <p>Ya existe una propuesta para un archivo <strong>llms.txt</strong> que le dice a las IAs qué contenido indexar. Aún no es estándar, pero si lo pones te adelantas a la norma.</p>
    </div>

    <div class="checklist" data-id="m11">
      <div class="cl-head"><div class="cl-title">Optimización para IA</div><div class="cl-count"><b>0</b> de <span class="tot">5</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Tengo schema LocalBusiness en home</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Schema FAQ en mis páginas de servicio</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He probado 3 queries sobre mi sector en ChatGPT/Perplexity</div></div></div>
      <div class="cl-item" data-key="d"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Mi contenido incluye datos concretos (precios, tiempos, %)</div></div></div>
      <div class="cl-item" data-key="e"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He validado schema en Google Rich Results Test</div></div></div>
    </div>
  `
},
{
  id: 'seo-12',
  title: '12 · Medir lo que importa (analítica)',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 12 · Medición</div>
      <h1>Si no mides, <em>estás adivinando.</em></h1>
      <p class="mod-lede">El 80% de negocios locales miran métricas de vanidad (visitas, seguidores) cuando lo único que importa son leads y ventas atribuidas al canal SEO.</p>
    </div>

    <h2 class="sec">La pirámide de métricas</h2>
    <div class="funnel">
      <div class="funnel-row"><div class="funnel-bar">Ventas / ingresos atribuidos al SEO</div><div class="funnel-side">Lo único que importa</div></div>
      <div class="funnel-row"><div class="funnel-bar b2">Leads cualificados (llamadas, formularios)</div><div class="funnel-side">Intermedio</div></div>
      <div class="funnel-row"><div class="funnel-bar b3">Conversiones (clics a teléfono, WhatsApp)</div><div class="funnel-side">Accionable</div></div>
      <div class="funnel-row"><div class="funnel-bar b4">Visitas orgánicas a páginas clave</div><div class="funnel-side">Operativo</div></div>
      <div class="funnel-row"><div class="funnel-bar b5">Posiciones e impresiones</div><div class="funnel-side">Vanidad</div></div>
    </div>

    <h2 class="sec">El stack mínimo gratuito</h2>
    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>Herramienta</th><th>Qué mide</th><th>Precio</th></tr></thead>
        <tbody>
          <tr><td><strong>Google Analytics 4</strong></td><td>Visitas, fuentes, conversiones, comportamiento</td><td><span class="tag good">Gratis</span></td></tr>
          <tr><td><strong>Google Search Console</strong></td><td>Queries reales, posiciones, CTR, errores</td><td><span class="tag good">Gratis</span></td></tr>
          <tr><td><strong>Google Tag Manager</strong></td><td>Track eventos (clic teléfono, formularios)</td><td><span class="tag good">Gratis</span></td></tr>
          <tr><td><strong>Looker Studio</strong></td><td>Dashboard unificado</td><td><span class="tag good">Gratis</span></td></tr>
          <tr><td><strong>CallRail / CallTrackingMetrics</strong></td><td>Atribución de llamadas a fuente</td><td>45€/mes</td></tr>
        </tbody>
      </table>
    </div>

    <h2 class="sec">Eventos que debes trackear</h2>
    <div class="cards">
      <div class="card-b"><div class="cb-ico">Evento 1</div><h4>Clic en teléfono</h4><p>El botón de llamar debe disparar evento. Sin esto, no mides llamadas.</p></div>
      <div class="card-b"><div class="cb-ico">Evento 2</div><h4>Clic en WhatsApp</h4><p>Si lo tienes, mide cada clic como conversión.</p></div>
      <div class="card-b"><div class="cb-ico">Evento 3</div><h4>Envío de formulario</h4><p>Confirmación del envío como conversión principal.</p></div>
      <div class="card-b"><div class="cb-ico">Evento 4</div><h4>Clic en dirección/mapa</h4><p>Quién va a venir físicamente. Intención muy alta.</p></div>
      <div class="card-b"><div class="cb-ico">Evento 5</div><h4>Scroll profundo (75%)</h4><p>Lectores realmente interesados en la página.</p></div>
      <div class="card-b"><div class="cb-ico">Evento 6</div><h4>Tiempo en página 90s+</h4><p>Señal de contenido útil que Google premia.</p></div>
    </div>

    <h2 class="sec">Tu dashboard mensual en 6 números</h2>
    <div class="stats-row">
      <div class="st"><div class="st-num">↗ <span>+</span></div><div class="st-lbl">Visitas orgánicas vs mes anterior</div></div>
      <div class="st"><div class="st-num">#</div><div class="st-lbl">Posición media de tus 10 keywords clave</div></div>
      <div class="st"><div class="st-num">%</div><div class="st-lbl">CTR en Search Console</div></div>
      <div class="st"><div class="st-num">Nº</div><div class="st-lbl">Leads atribuidos al SEO</div></div>
    </div>

    <div class="call call-info">
      <div class="call-ico">Regla de informe</div>
      <p>Todo informe mensual debe responder tres preguntas: <strong>¿cuánto crecí?</strong>, <strong>¿qué funcionó?</strong>, <strong>¿qué voy a hacer el mes que viene?</strong>. Lo demás es relleno.</p>
    </div>

    <div class="checklist" data-id="m12">
      <div class="cl-head"><div class="cl-title">Setup de medición</div><div class="cl-count"><b>0</b> de <span class="tot">6</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">GA4 instalado y recibiendo datos</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Search Console verificado y enlazado a GA4</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Evento de clic en teléfono configurado</div></div></div>
      <div class="cl-item" data-key="d"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Envíos de formulario se marcan como conversión</div></div></div>
      <div class="cl-item" data-key="e"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Tengo dashboard mensual con los 6 KPIs clave</div></div></div>
      <div class="cl-item" data-key="f"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Reviso datos mínimo una vez al mes</div></div></div>
    </div>
  `
},
{
  id: 'seo-13',
  title: '13 · Plan de 90 días ejecutable',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 13 · Implementación</div>
      <h1>De la teoría <em>al ranking real.</em></h1>
      <p class="mod-lede">Aquí tienes el plan semana a semana que seguimos con clientes reales. Si lo ejecutas, en 90 días tienes una base SEO que el 95% de tus competidores no tiene.</p>
    </div>

    <h2 class="sec">Mes 1 · Cimientos (no hay SEO sin esto)</h2>
    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>Semana</th><th>Acciones</th><th>Entregable</th></tr></thead>
        <tbody>
          <tr><td><strong>1</strong></td><td>Auditoría técnica + análisis competencia + mapa de keywords</td><td>Documento de hallazgos</td></tr>
          <tr><td><strong>2</strong></td><td>Correcciones técnicas (velocidad, mobile, HTTPS, sitemap)</td><td>Web técnicamente sana</td></tr>
          <tr><td><strong>3</strong></td><td>Optimización on-page de home + 3 servicios principales</td><td>4 páginas optimizadas</td></tr>
          <tr><td><strong>4</strong></td><td>Google Business 100% + schema + medición</td><td>Ficha impecable + analítica</td></tr>
        </tbody>
      </table>
    </div>

    <h2 class="sec">Mes 2 · Expansión</h2>
    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>Semana</th><th>Acciones</th><th>Entregable</th></tr></thead>
        <tbody>
          <tr><td><strong>5</strong></td><td>Crear 2 páginas de ubicación (barrio/pueblo)</td><td>2 páginas locales</td></tr>
          <tr><td><strong>6</strong></td><td>Publicar artículo pilar (2.500+ palabras)</td><td>1 artículo completo</td></tr>
          <tr><td><strong>7</strong></td><td>Estrategia de reseñas activada + primeras 5-10 nuevas</td><td>Sistema de reseñas vivo</td></tr>
          <tr><td><strong>8</strong></td><td>Primera tanda de directorios locales + NAP citations</td><td>15 citations nuevas</td></tr>
        </tbody>
      </table>
    </div>

    <h2 class="sec">Mes 3 · Aceleración</h2>
    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>Semana</th><th>Acciones</th><th>Entregable</th></tr></thead>
        <tbody>
          <tr><td><strong>9</strong></td><td>Publicar 2 artículos nuevos + actualizar el pilar</td><td>Contenido creciendo</td></tr>
          <tr><td><strong>10</strong></td><td>Primera campaña de outreach para enlaces</td><td>Primeros enlaces editoriales</td></tr>
          <tr><td><strong>11</strong></td><td>Optimización para IA: schema FAQ + frases citables</td><td>Web lista para IA</td></tr>
          <tr><td><strong>12</strong></td><td>Análisis + informe + plan siguientes 90 días</td><td>Roadmap trimestre 2</td></tr>
        </tbody>
      </table>
    </div>

    <h2 class="sec">Qué resultados esperar mes a mes</h2>
    <div class="line-chart">
      <div style="margin-bottom:16px"><div class="chart-title">Evolución típica de un negocio local siguiendo el plan</div><div class="chart-sub">Visitas orgánicas mensuales — punto de partida: 200</div></div>
      <svg viewBox="0 0 600 240" preserveAspectRatio="none">
        <defs>
          <linearGradient id="grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stop-color="#22c55e" stop-opacity=".4"/>
            <stop offset="100%" stop-color="#22c55e" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- grid -->
        <line x1="40" x2="600" y1="200" y2="200" stroke="#e5e7eb"/>
        <line x1="40" x2="600" y1="150" y2="150" stroke="#e5e7eb" stroke-dasharray="3,4"/>
        <line x1="40" x2="600" y1="100" y2="100" stroke="#e5e7eb" stroke-dasharray="3,4"/>
        <line x1="40" x2="600" y1="50" y2="50" stroke="#e5e7eb" stroke-dasharray="3,4"/>
        <!-- labels y -->
        <text x="8" y="205" font-size="10" fill="#9ca3af">0</text>
        <text x="0" y="155" font-size="10" fill="#9ca3af">800</text>
        <text x="0" y="105" font-size="10" fill="#9ca3af">1.6k</text>
        <text x="0" y="55" font-size="10" fill="#9ca3af">2.4k</text>
        <!-- data path (projected) -->
        <path d="M 60 190 Q 120 188 180 180 T 300 155 T 420 110 T 560 55" stroke="#16803a" stroke-width="3" fill="none"/>
        <path d="M 60 190 Q 120 188 180 180 T 300 155 T 420 110 T 560 55 L 560 200 L 60 200 Z" fill="url(#grad)"/>
        <!-- dots -->
        <circle cx="60" cy="190" r="5" fill="#16803a"/>
        <circle cx="180" cy="180" r="5" fill="#16803a"/>
        <circle cx="300" cy="155" r="5" fill="#16803a"/>
        <circle cx="420" cy="110" r="5" fill="#16803a"/>
        <circle cx="560" cy="55" r="5" fill="#16803a"/>
        <!-- labels x -->
        <text x="50" y="222" font-size="10" fill="#6b7280">Mes 0</text>
        <text x="170" y="222" font-size="10" fill="#6b7280">Mes 1</text>
        <text x="290" y="222" font-size="10" fill="#6b7280">Mes 3</text>
        <text x="410" y="222" font-size="10" fill="#6b7280">Mes 6</text>
        <text x="545" y="222" font-size="10" fill="#6b7280">Mes 12</text>
        <!-- value labels -->
        <text x="50" y="183" font-size="10" fill="#0a0a0a" font-weight="700">200</text>
        <text x="170" y="173" font-size="10" fill="#0a0a0a" font-weight="700">340</text>
        <text x="290" y="148" font-size="10" fill="#0a0a0a" font-weight="700">720</text>
        <text x="410" y="103" font-size="10" fill="#0a0a0a" font-weight="700">1.450</text>
        <text x="530" y="48" font-size="10" fill="#0a0a0a" font-weight="700">2.500+</text>
      </svg>
      <div class="lc-legend"><span>Visitas orgánicas (proyección)</span></div>
    </div>

    <div class="call call-warn">
      <div class="call-ico">Paciencia</div>
      <p>El SEO es lento los 2 primeros meses y explosivo del 4 en adelante. El 70% de negocios que fracasan lo hacen por abandonar antes del mes 3. No seas uno de ellos.</p>
    </div>

    <div class="checklist" data-id="m13">
      <div class="cl-head"><div class="cl-title">Tu plan de 90 días</div><div class="cl-count"><b>0</b> de <span class="tot">4</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He bloqueado 3-5 horas semanales fijas para SEO</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He puesto el plan de 12 semanas en mi calendario</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Tengo fecha exacta de revisión al día 90</div></div></div>
      <div class="cl-item" data-key="d"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Sé qué hacer si me atasco (pedir ayuda, no abandonar)</div></div></div>
    </div>
  `
},
{
  id: 'seo-14',
  title: '14 · Errores que arruinan tu SEO',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 14 · Antipatterns</div>
      <h1>Los 10 errores que <em>matan tu ranking.</em></h1>
      <p class="mod-lede">Saber lo que funciona es la mitad. La otra mitad es no sabotearte solo. Estos 10 errores son los que vemos en el 90% de auditorías de negocios locales.</p>
    </div>

    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>#</th><th>Error</th><th>Impacto</th><th>Fix</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Rehacer la web sin 301s</td><td><span class="tag bad">Crítico</span></td><td>Siempre redirigir URLs antiguas</td></tr>
          <tr><td>2</td><td>Cambiar de CMS perdiendo contenido</td><td><span class="tag bad">Crítico</span></td><td>Auditoría + plan de migración</td></tr>
          <tr><td>3</td><td>Un solo teléfono para todo, NAP inconsistente</td><td><span class="tag bad">Alto</span></td><td>Audit + corregir todas las citations</td></tr>
          <tr><td>4</td><td>Web sin HTTPS en 2025</td><td><span class="tag bad">Crítico</span></td><td>Certificado SSL (gratis con Let's Encrypt)</td></tr>
          <tr><td>5</td><td>Copiar texto de la competencia</td><td><span class="tag bad">Crítico</span></td><td>Contenido propio, siempre</td></tr>
          <tr><td>6</td><td>Comprar enlaces en foros/Fiverr</td><td><span class="tag bad">Crítico</span></td><td>Estrategia de enlaces limpia</td></tr>
          <tr><td>7</td><td>Ignorar Google Business</td><td><span class="tag bad">Alto</span></td><td>Módulo 7 completo</td></tr>
          <tr><td>8</td><td>Web pesada por plantillas sin optimizar</td><td><span class="tag mid">Medio</span></td><td>Optimizar imágenes + lazy loading</td></tr>
          <tr><td>9</td><td>Pop-ups agresivos en móvil</td><td><span class="tag mid">Medio</span></td><td>Solo después de scroll/tiempo</td></tr>
          <tr><td>10</td><td>No medir nada</td><td><span class="tag mid">Medio</span></td><td>Módulo 12 completo</td></tr>
        </tbody>
      </table>
    </div>

    <h2 class="sec">Las 3 penalizaciones más frecuentes</h2>
    <div class="cards c3">
      <div class="card-b"><div class="cb-ico">Manual</div><h4>Acción manual de Google</h4><p>Un revisor humano te penaliza. Aparece en Search Console. Grave pero recuperable.</p></div>
      <div class="card-b"><div class="cb-ico">Algo</div><h4>Penalización algorítmica</h4><p>Core update te baja. No hay aviso. La salida es arreglar el problema de raíz.</p></div>
      <div class="card-b"><div class="cb-ico">Spam</div><h4>Desclasificación por spam</h4><p>Demasiados enlaces tóxicos. Usa disavow tool + deja de construir enlaces malos.</p></div>
    </div>

    <div class="call call-danger">
      <div class="call-ico">Recuperación</div>
      <p>Salir de una penalización toma entre 3 y 9 meses. Siempre es más barato no meterte en una. Cada atajo sospechoso que te ofrezcan (100 enlaces por 50€, artículos auto-generados a escala, reseñas compradas) es exactamente eso: el camino rápido al problema.</p>
    </div>

    <div class="checklist" data-id="m14">
      <div class="cl-head"><div class="cl-title">Auditoría de errores</div><div class="cl-count"><b>0</b> de <span class="tot">5</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He revisado mi Search Console en busca de acciones manuales</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He confirmado que mi NAP es idéntico en todas partes</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He hecho auditoría de enlaces entrantes</div></div></div>
      <div class="cl-item" data-key="d"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He eliminado contenido duplicado o plagiado</div></div></div>
      <div class="cl-item" data-key="e"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He desactivado pop-ups invasivos en móvil</div></div></div>
    </div>
  `
},
{
  id: 'seo-15',
  title: '15 · Tu siguiente paso',
  html: `
    <div class="mod-hero">
      <div class="mod-eyebrow">Módulo 15 · Cierre</div>
      <h1>Has acabado el curso. <em>Ahora empieza lo bueno.</em></h1>
      <p class="mod-lede">Si has llegado hasta aquí, sabes más de SEO local que el 95% de dueños de negocios. La diferencia entre los que triunfan y los que no es simple: <strong>ejecutar</strong>. Aquí tienes la hoja de ruta para las próximas 2 semanas.</p>
    </div>

    <h2 class="sec">Tu resumen — lo que has aprendido</h2>
    <div class="cards c3">
      <div class="card-b"><div class="cb-ico">Estrategia</div><h4>Sabes a quién atacar</h4><p>Keywords con intención, competencia analizada, plan claro.</p></div>
      <div class="card-b"><div class="cb-ico">Ejecución</div><h4>Sabes cómo optimizar</h4><p>On-page, técnico, Google Business, contenido, enlaces.</p></div>
      <div class="card-b"><div class="cb-ico">Medición</div><h4>Sabes qué mirar</h4><p>KPIs reales, no vanidad. Plan de 90 días ejecutable.</p></div>
    </div>

    <h2 class="sec">Los 3 errores a evitar desde mañana</h2>
    <ol class="bul">
      <li><strong>No leer más.</strong> Sigues buscando el "secreto" cuando ya tienes todo lo que necesitas. Ejecuta.</li>
      <li><strong>Hacer todo a la vez.</strong> El plan de 12 semanas existe por algo. Semana a semana.</li>
      <li><strong>Abandonar en el mes 2.</strong> El SEO tarda 3-6 meses en dar resultados. Es la naturaleza del canal.</li>
    </ol>

    <h2 class="sec">Plan para las próximas 2 semanas</h2>
    <div class="tbl-wrap">
      <table class="data">
        <thead><tr><th>Día</th><th>Acción</th><th>Tiempo</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Auditoría técnica con PageSpeed + Search Console</td><td>1h</td></tr>
          <tr><td>2-3</td><td>Mapa de 30-50 keywords + top 10 prioritarias</td><td>3h</td></tr>
          <tr><td>4</td><td>Análisis de 3 competidores</td><td>2h</td></tr>
          <tr><td>5-6</td><td>Optimizar home y página de servicio principal</td><td>4h</td></tr>
          <tr><td>7</td><td>Auditar y completar Google Business Profile</td><td>2h</td></tr>
          <tr><td>8-9</td><td>Activar sistema de reseñas</td><td>2h</td></tr>
          <tr><td>10-14</td><td>Primer artículo pilar (2.500 palabras)</td><td>6h</td></tr>
        </tbody>
      </table>
    </div>

    <h2 class="sec">¿Y si prefieres delegarlo?</h2>
    <div class="call call-success">
      <div class="call-ico">Si eliges ayuda</div>
      <p>Si te has dado cuenta de que tu tiempo vale más invertido en atender clientes que en pelearte con schema markup, podemos hacerlo nosotros. Escríbenos y te hacemos una auditoría gratuita de 24h con el plan exacto para tu negocio.</p>
    </div>

    <div class="end-card">
      <h4>Gracias por hacer el curso</h4>
      <p>Has invertido tiempo en algo que te va a traer clientes durante años. Esa es la naturaleza del SEO bien hecho: el trabajo de hoy se paga durante años.</p>
      <p style="margin-top:16px;font-weight:700;color:var(--green-dark)">— El equipo de HUSTLE MOVEMENT</p>
    </div>

    <div class="checklist" data-id="m15">
      <div class="cl-head"><div class="cl-title">Compromiso final</div><div class="cl-count"><b>0</b> de <span class="tot">3</span> completados</div></div>
      <div class="cl-item" data-key="a"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">Me comprometo a ejecutar el plan de 14 días</div></div></div>
      <div class="cl-item" data-key="b"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He puesto fecha de revisión en el calendario</div></div></div>
      <div class="cl-item" data-key="c"><div class="cl-box"></div><div class="cl-body"><div class="cl-txt">He descargado mi certificado de finalización</div></div></div>
    </div>
  `
}
];
