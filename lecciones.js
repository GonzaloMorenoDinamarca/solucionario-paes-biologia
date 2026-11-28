/* Mini-clases de contenido: enseñan el tema desde cero para comprender el contexto de cada pregunta. */
(() => {
"use strict";
const L = {};

L.organelos = { t: "La célula y sus organelos", h: `
<p>Todos los seres vivos están formados por células. Hay dos grandes tipos:</p>
<ul>
<li><b>Procariontes</b> (bacterias): pequeñas (1-10 µm), <b>sin núcleo</b>. Su ADN es circular y está libre en el citoplasma, y suelen tener <b>plásmidos</b> (pequeños ADN extra). Su pared celular es de <b>peptidoglicano</b> y no tienen organelos con membrana.</li>
<li><b>Eucariontes</b> (animales, plantas, hongos, protistas): más grandes (10-100 µm), con <b>núcleo</b> y organelos rodeados de membrana.</li>
</ul>
<h4>Organelos y su función principal</h4>
<ul>
<li><b>Núcleo:</b> guarda el ADN. Dentro está el <b>nucléolo</b>, donde se fabrican las subunidades de los <b>ribosomas</b> (ARN ribosomal + proteínas).</li>
<li><b>Ribosomas:</b> fabrican proteínas. No tienen membrana.</li>
<li><b>Retículo endoplasmático rugoso</b> (con ribosomas): sintetiza proteínas de secreción y de membrana. <b>Liso</b>: lípidos y detoxificación.</li>
<li><b>Aparato de Golgi:</b> modifica, empaca y envía las proteínas en vesículas.</li>
<li><b>Lisosomas:</b> digieren material con enzimas. <b>Peroxisomas:</b> degradan el H₂O₂ con la enzima catalasa (abundan en el hígado).</li>
<li><b>Mitocondria:</b> respiración celular, produce ATP usando O₂. Está en animales <i>y</i> en plantas.</li>
<li><b>Cloroplasto</b> (solo en vegetales y algas): fotosíntesis, fija el CO₂ del aire.</li>
<li><b>Vacuola central</b> (vegetales): gran depósito de agua, iones y pigmentos; mantiene la turgencia.</li>
<li><b>Citoesqueleto:</b> da forma y permite el movimiento (actina) y el transporte interno (microtúbulos).</li>
</ul>
<h4>Comparar tipos de células</h4>
<ul>
<li><b>Solo animal:</b> centriolos y colesterol en la membrana.</li>
<li><b>Solo vegetal:</b> pared de celulosa, cloroplastos y vacuola central grande.</li>
<li><b>Solo bacteria:</b> pared de peptidoglicano y plásmidos.</li>
<li><b>Común a TODAS:</b> membrana plasmática (bicapa de fosfolípidos), citoplasma, ribosomas y ADN.</li>
</ul>
<p><b>Membranas:</b> el núcleo, la mitocondria y el cloroplasto tienen <b>doble</b> membrana. La mitocondria y el cloroplasto tienen además ADN propio, porque provienen de bacterias que fueron «adoptadas» por otra célula (<b>teoría endosimbiótica</b>, de Lynn Margulis).</p>
<div class="key"><b>Para la PAES:</b> asocia cada organelo con UNA función clave y piensa qué pasaría si fallara.</div>` };

L.endomembranas = { t: "Sistema de endomembranas y citoesqueleto", h: `
<h4>La «fábrica» de proteínas de exportación (vía secretora)</h4>
<p>Las proteínas que la célula secreta (hormonas, enzimas digestivas, anticuerpos) recorren este camino:</p>
<ul>
<li>1) Se sintetizan en los ribosomas del <b>retículo endoplasmático rugoso (RER)</b>.</li>
<li>2) Viajan en vesículas al <b>aparato de Golgi</b>, donde se modifican y se empaquetan.</li>
<li>3) Salen en <b>vesículas de secreción</b> que se fusionan con la <b>membrana plasmática</b> y liberan su contenido (exocitosis).</li>
</ul>
<p>Los científicos estudian esta ruta marcando las proteínas recién hechas (por ejemplo, con aminoácidos radiactivos) y siguiendo dónde aparece la marca con el tiempo. Si una droga bloquea un paso, la marca se acumula en el compartimento anterior.</p>
<h4>Citoesqueleto: el «esqueleto» y las «carreteras» de la célula</h4>
<ul>
<li><b>Filamentos de actina:</b> movimiento celular (por ejemplo, los macrófagos se desplazan con seudópodos), contracción muscular y división del citoplasma (citocinesis).</li>
<li><b>Microtúbulos:</b> son los rieles por los que las proteínas motoras transportan vesículas. Además forman el <b>huso mitótico</b> que separa los cromosomas, y los cilios y flagelos.</li>
<li><b>Filamentos intermedios:</b> resistencia mecánica.</li>
</ul>
<div class="key"><b>Para la PAES:</b> si un fármaco altera los microtúbulos, se afecta el transporte de vesículas y la división celular. Si altera la actina, se afecta el movimiento de la célula.</div>` };

L.ciclo = { t: "Ciclo celular, mitosis y puntos de control", h: `
<p>Una célula que se divide pasa por un <b>ciclo</b> con dos grandes etapas:</p>
<ul>
<li><b>Interfase</b> (la mayor parte del tiempo):
  <ul>
  <li><b>G1:</b> la célula crece y trabaja.</li>
  <li><b>S:</b> se <b>duplica el ADN</b>; cada cromosoma queda con dos cromátidas hermanas.</li>
  <li><b>G2:</b> se prepara para dividirse.</li>
  </ul></li>
<li><b>Fase M:</b> la mitosis (el reparto del núcleo) y la citocinesis (el reparto del citoplasma).</li>
</ul>
<h4>Etapas de la mitosis</h4>
<ul>
<li><b>Profase:</b> la cromatina se condensa y los cromosomas se hacen visibles.</li>
<li><b>Metafase:</b> los cromosomas se alinean en el <b>plano ecuatorial</b>, unidos al huso por sus cinetocoros.</li>
<li><b>Anafase:</b> se separan las <b>cromátidas hermanas</b> hacia los polos.</li>
<li><b>Telofase:</b> se forman dos núcleos (la envoltura nuclear o carioteca se reorganiza). Después ocurre la citocinesis.</li>
</ul>
<p><b>Cantidad de ADN:</b> se duplica en S (2c → 4c) y vuelve a 2c recién al separarse las células hijas. La cromatina está <b>laxa</b> en la interfase, para poder leer y copiar el ADN, y se compacta al máximo en la mitosis.</p>
<h4>Puntos de control: los «semáforos» del ciclo</h4>
<ul>
<li><b>G1/S:</b> ¿tamaño adecuado, nutrientes y señales de crecimiento? ¿ADN sin daño? Si el daño es irreparable, la célula se detiene o muere por apoptosis.</li>
<li><b>G2/M:</b> ¿se replicó todo el ADN correctamente?</li>
<li><b>Metafase (punto del huso):</b> ¿todos los cromosomas están unidos al huso y alineados? Si no, no se pasa a la anafase.</li>
</ul>
<p><b>Apoptosis</b> es la muerte celular programada: elimina células dañadas. Si los controles o la apoptosis fallan, las células se dividen sin control: es la base del <b>cáncer</b>.</p>
<div class="key"><b>Para la PAES:</b> ubica el problema en el tiempo. Un control solo detecta lo que ya ocurrió antes de él.</div>` };

L.meiosis = { t: "Meiosis, variabilidad y errores cromosómicos", h: `
<p>La <b>meiosis</b> produce los gametos (óvulos y espermatozoides). A partir de una célula <b>diploide (2n)</b> forma células <b>haploides (n)</b>, con la mitad de los cromosomas. Así, al unirse dos gametos en la fecundación (n + n), se recupera el número normal (2n).</p>
<p>Los <b>cromosomas homólogos</b> son el par que tiene los mismos genes: uno viene de la madre y otro del padre.</p>
<h4>Dos divisiones seguidas</h4>
<ul>
<li><b>Meiosis I</b> (reduccional):
  <ul>
  <li><b>Profase I:</b> los homólogos se aparean (sinapsis, con el complejo sinaptonémico) e intercambian trozos: es el <b>entrecruzamiento</b>, visible como <b>quiasmas</b>.</li>
  <li><b>Anafase I:</b> se separan los <b>homólogos</b>, y cada uno conserva sus dos cromátidas.</li>
  </ul></li>
<li><b>Meiosis II</b> (como una mitosis): en la <b>anafase II</b> se separan las <b>cromátidas hermanas</b>.</li>
</ul>
<h4>¿Por qué los hijos son distintos? (variabilidad)</h4>
<ul>
<li><b>Entrecruzamiento:</b> mezcla genes entre homólogos.</li>
<li><b>Permutación cromosómica:</b> cada par de homólogos se orienta al azar en la metafase I.</li>
<li><b>Fecundación:</b> combina gametos al azar.</li>
</ul>
<p>La reproducción por mitosis (como la apomixis) produce <b>clones</b>, sin variabilidad.</p>
<h4>Errores: la no disyunción</h4>
<p>Si un par de homólogos o de cromátidas no se separa bien, se forman gametos <b>n + 1</b> o <b>n − 1</b>. Al fecundarse con un gameto normal, se forma un cigoto <b>2n + 1</b> (trisomía, como el síndrome de Down) o <b>2n − 1</b> (monosomía). A esto se le llama <b>aneuploidía</b>. Los quiasmas ayudan a mantener unidos a los homólogos hasta que se separan: si hay pocos, aumentan los errores.</p>
<div class="key"><b>Clave:</b> anafase I → homólogos; anafase II → cromátidas hermanas.</div>` };

L.reproduccion = { t: "Ciclo ovárico, ciclo uterino y hormonas", h: `
<p>El ciclo sexual femenino dura en promedio 28 días (puede variar, por ejemplo, entre 21 y 35) y tiene dos ciclos coordinados por hormonas.</p>
<h4>Ciclo ovárico (en el ovario)</h4>
<ul>
<li><b>Fase folicular:</b> por acción de la FSH crece un folículo, que produce <b>estrógenos</b>. Su duración es la que más varía entre personas.</li>
<li><b>Ovulación:</b> un aumento brusco de LH hace que el folículo maduro se <b>rompa</b> (colapse) y libere el ovocito.</li>
<li><b>Fase lútea:</b> el folículo vacío se transforma en <b>cuerpo lúteo</b>, que produce <b>progesterona</b>. Dura casi siempre unos <b>14 días</b>.</li>
</ul>
<p><b>Cálculo útil:</b> día de la ovulación ≈ duración del ciclo − 14. En un ciclo de 28 días es el día 14; en uno de 32, el día 18.</p>
<h4>Ciclo uterino (en el endometrio, la capa interna del útero)</h4>
<ul>
<li><b>Menstrual</b> (días 1-5): el endometrio se desintegra y se elimina cuando cae la progesterona.</li>
<li><b>Proliferativa:</b> los estrógenos hacen crecer de nuevo el endometrio.</li>
<li><b>Secretora:</b> la progesterona lo prepara: se vuelve más grueso, con glándulas y muy <b>vascularizado</b>, para recibir al embrión.</li>
</ul>
<p><b>Implantación:</b> unos 6-7 días después de la fecundación, el blastocisto se adhiere a ese endometrio. Si el endometrio está dañado o poco irrigado, la implantación se dificulta.</p>
<h4>Pubertad</h4>
<p>La <b>menarquia</b> (primera menstruación) es un hito de la pubertad, junto con los <b>caracteres sexuales secundarios</b> (mamas, vello, cambios corporales). Los caracteres <b>primarios</b> son los órganos sexuales, presentes desde el nacimiento.</p>
<div class="key"><b>Para la PAES:</b> distingue lo que ocurre en el ovario (folicular, ovulación, lútea) de lo que ocurre en el útero (menstrual, proliferativa, secretora).</div>` };

L.fecundacion = { t: "Gametos, fecundación, anticoncepción y reproducción asistida", h: `
<h4>El espermatozoide</h4>
<ul>
<li><b>Cabeza:</b> el <b>núcleo</b>, con el ADN (n), y el <b>acrosoma</b>, una vesícula llena de enzimas (hialuronidasa, acrosina).</li>
<li><b>Pieza intermedia:</b> llena de <b>mitocondrias</b>, que producen el ATP para moverse.</li>
<li><b>Flagelo:</b> lo impulsa.</li>
</ul>
<p>Recorrido: testículo (túbulos seminíferos, donde se producen) → epidídimo (maduran) → conducto deferente → uretra, mezclados con los fluidos que forman el semen.</p>
<h4>Fecundación (en la trompa uterina u oviducto)</h4>
<ul>
<li>Los espermatozoides se orientan hacia el ovocito, en parte por <b>quimiotaxis</b>: sustancias que los atraen.</li>
<li>En la <b>reacción acrosómica</b>, las enzimas digieren la corona radiada y la zona pelúcida que rodean al ovocito.</li>
<li>Las membranas se reconocen y se fusionan, y el núcleo del espermatozoide entra. Se forma el <b>cigoto (2n)</b>.</li>
</ul>
<p>En el siglo XVIII, Spallanzani mostró con huevos de rana que se necesita contacto o cercanía del esperma con el huevo.</p>
<h4>Anticoncepción</h4>
<ul>
<li><b>De barrera:</b> el condón (además previene ITS).</li>
<li><b>Hormonales:</b> pastillas, anillo, inyección. Distintas vías dejan distintas concentraciones del fármaco en la sangre a lo largo del tiempo.</li>
<li><b>Quirúrgicos:</b> la <b>vasectomía</b> corta los conductos deferentes. No cambia las hormonas ni la producción de espermatozoides, pero impide que salgan; por eso se comprueba buscando espermatozoides en el semen.</li>
</ul>
<p>La <b>eficacia</b> de un método se mide por los embarazos que previene, comparándolo con otro método o con un grupo control.</p>
<h4>Reproducción asistida</h4>
<p>La <b>ICSI</b> inyecta un espermatozoide dentro del ovocito. Resuelve problemas «mecánicos»: pocos espermatozoides, enzimas del acrosoma que no funcionan o falla de reconocimiento entre gametos. NO corrige errores del material genético, como una meiosis anómala.</p>` };

L.its = { t: "Infecciones de transmisión sexual (ITS)", h: `
<p>Las ITS se transmiten principalmente por contacto sexual. Algunas también pasan de la madre al bebé (en el embarazo o el parto) o por sangre, como el VIH y la hepatitis B. Para entenderlas, lo clave es saber <b>qué tipo de agente</b> las causa, porque de eso depende el tratamiento:</p>
<ul>
<li><b>Virus</b> (se tratan con antivirales; los antibióticos NO sirven): VIH, virus del papiloma humano (VPH, que puede causar verrugas y cáncer cervicouterino), herpes genital (VHS) y hepatitis B.</li>
<li><b>Bacterias</b> (se tratan con antibióticos): gonorrea, sífilis y clamidia.</li>
<li><b>Hongos</b> (antifúngicos): candidiasis. <b>Parásitos:</b> tricomoniasis.</li>
</ul>
<h4>Diagnóstico: sensibilidad y especificidad</h4>
<ul>
<li>Un test es <b>sensible</b> si detecta a quienes tienen la infección.</li>
<li>Es <b>específico</b> si NO reacciona con otros agentes (no da falsos positivos). Un test específico para un virus solo debe dar «+» con ese virus.</li>
</ul>
<h4>Epidemiología</h4>
<p>La <b>incidencia</b> es el número de casos nuevos en un período. Para comparar grupos hay que leer cuidadosamente los datos de cada grupo, sin generalizar más allá de lo que muestran.</p>
<p><b>Prevención:</b> el condón, las vacunas (VPH, hepatitis B), los controles y el diagnóstico oportuno.</p>` };

L.evolucion = { t: "Evolución: selección natural y evidencias", h: `
<h4>La selección natural (Darwin y Wallace)</h4>
<p>Funciona cuando se cumplen tres condiciones:</p>
<ul>
<li>1) <b>Variación:</b> los individuos de una población son distintos (por ejemplo, en el color).</li>
<li>2) <b>Herencia:</b> esas diferencias se heredan.</li>
<li>3) <b>Éxito diferencial:</b> algunas variantes sobreviven y se reproducen más en ese ambiente (por ejemplo, porque se camuflan y las depredan menos).</li>
</ul>
<p>Resultado: generación tras generación aumenta la <b>frecuencia</b> de la variante favorecida. Un rasgo es una <b>adaptación</b> si aumenta la supervivencia y la reproducción.</p>
<h4>Errores frecuentes</h4>
<ul>
<li>«El individuo se adapta cambiando durante su vida» es FALSO (idea lamarckiana). La población cambia porque ciertas variantes que ya existían dejan más descendientes.</li>
<li>«El ambiente <i>crea</i> la variación» es FALSO. La variación surge al azar (por mutaciones, recombinación y transferencia de genes) y el ambiente <i>selecciona</i> entre ella.</li>
</ul>
<p><b>Ejemplos:</b> bacterias resistentes a antibióticos (el antibiótico elimina a las sensibles), poblaciones humanas tolerantes al arsénico, insectos resistentes a insecticidas.</p>
<h4>Fuentes de variabilidad</h4>
<p>Mutaciones, meiosis y fecundación y, en bacterias, la <b>transferencia horizontal de genes</b> (recibir genes de otro organismo que no es su progenitor, incluso a través de virus).</p>
<h4>Evidencias de la evolución y del parentesco</h4>
<ul>
<li><b>Moleculares:</b> comparar secuencias de ADN o de aminoácidos de una proteína común. A más similitud, ancestro común más reciente. Es la evidencia más directa.</li>
<li><b>Fósiles:</b> muestran cambios en el tiempo, como extinciones o cambios de vegetación.</li>
<li><b>Anatómicas y embriológicas.</b></li>
</ul>` };

L.genetica = { t: "ADN, genes y biotecnología", h: `
<h4>Del gen a la característica</h4>
<p>Un <b>gen</b> es un trozo de ADN con la información para fabricar una proteína: ADN → (transcripción) → ARN → (traducción, en los ribosomas) → <b>proteína</b>. Las proteínas determinan las características (el fenotipo). Por eso el <b>núcleo</b>, que guarda el ADN, dirige la forma y el funcionamiento de la célula: en algas unicelulares, al intercambiar núcleos, la forma sigue al núcleo.</p>
<p>«Expresar» un gen significa que se use para fabricar su proteína. Si se suprime su expresión, la proteína no se produce.</p>
<h4>Herencia de una modificación genética</h4>
<p>Cada hijo recibe un alelo de cada progenitor. Para que la descendencia herede una modificación, esta debe estar en la <b>línea germinal</b> (los gametos o las células que los forman) de ambos progenitores, si basta una copia funcional para expresar el rasgo.</p>
<h4>Ingeniería genética (ADN recombinante)</h4>
<ul>
<li>1) Se <b>aísla el gen</b> de interés, por ejemplo el gen Bt de <i>Bacillus thuringiensis</i>, que produce una proteína insecticida.</li>
<li>2) Se corta un <b>vector</b> (un plásmido) con <b>enzimas de restricción</b>.</li>
<li>3) Se une el gen al vector con <b>ligasa</b>: así se forma el ADN recombinante.</li>
<li>4) Se introduce en el organismo: en bacterias, que lo copian y producen la proteína (por ejemplo, la insulina humana); en plantas, mediante <i>Agrobacterium tumefaciens</i>.</li>
</ul>
<p><b>Finalidades:</b> producir proteínas útiles (medicamentos, anticoagulantes), obtener cultivos más productivos o resistentes a plagas (transgénicos) o mejorar su valor nutricional.</p>
<p>No confundir con la <b>clonación reproductiva</b>, que produce organismos completos idénticos (como la oveja Dolly).</p>` };

L.fotosintesis = { t: "Fotosíntesis y respiración celular", h: `
<p><b>Fotosíntesis</b> (en los cloroplastos): 6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ (glucosa) + 6 O₂.</p>
<h4>Dos etapas en dos lugares</h4>
<ul>
<li><b>Fase dependiente de la luz</b> (en los <b>tilacoides</b>): la clorofila capta la luz y se rompe el agua (<b>fotólisis</b>), lo que libera el <b>O₂</b>. Se producen ATP y NADPH. Sin luz no hay fotólisis.</li>
<li><b>Ciclo de Calvin</b> (en el <b>estroma</b>): la enzima <b>RuBisCO</b> fija el CO₂ y, usando el ATP y el NADPH, forma azúcares. Aquí se «captura» el carbono.</li>
</ul>
<h4>Factores que regulan la fotosíntesis</h4>
<p>La intensidad de luz, la concentración de CO₂, la temperatura y el agua. El que escasea es el <b>factor limitante</b> y marca la velocidad. Por ejemplo, en el agua el CO₂ difunde lento: si se agrega CO₂, la fotosíntesis aumenta mucho. Cada especie tiene una <b>temperatura óptima</b>, en la que su tasa es máxima, porque depende de enzimas. Mucho O₂ en el estroma reduce el rendimiento: la RuBisCO une O₂ en vez de CO₂ (<b>fotorrespiración</b>).</p>
<h4>Respiración celular</h4>
<p>C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ATP (en las mitocondrias). La hacen <b>todas</b> las células eucariontes, incluidas las de las plantas, día y noche. Sus productos (CO₂ y agua) son los reactantes de la fotosíntesis.</p>
<h4>Punto de compensación lumínica (Ic)</h4>
<p>Es la intensidad de luz en que la fotosíntesis es igual a la respiración: el O₂ producido es igual al consumido y no hay ganancia neta. Con menos luz, la planta gasta más de lo que produce; con más luz, crece.</p>
<p>La fotosíntesis puede medirse por el O₂ liberado, el CO₂ fijado o la glucosa (biomasa) producida.</p>` };

L.ecologia = { t: "Tramas tróficas y flujo de energía", h: `
<p>Una <b>cadena trófica</b> muestra quién se alimenta de quién; varias cadenas conectadas forman una <b>trama</b>.</p>
<ul>
<li><b>Productores</b> (plantas, algas): fabrican materia orgánica por fotosíntesis.</li>
<li><b>Consumidores primarios</b> (herbívoros), <b>secundarios</b> (comen herbívoros) y <b>terciarios</b> (comen consumidores secundarios).</li>
<li><b>Descomponedores:</b> reciclan la materia.</li>
</ul>
<p>La <b>energía</b> fluye en un solo sentido y en cada nivel se pierde gran parte como calor (pasa cerca de un 10 % al siguiente nivel). La <b>materia</b>, en cambio, se recicla.</p>
<p>La <b>biomasa</b> es la masa de materia viva de cada nivel. Una relación depredador-presa típica: si aumenta el depredador, la presa tiende a disminuir.</p>
<div class="key"><b>Para leer tablas:</b> describe cada fila con una palabra (aumenta, disminuye, se mantiene) antes de mirar las opciones, y no afirmes nada sobre variables que no se midieron, como la energía.</div>` };

L.metodo = { t: "Habilidades científicas: cómo se construye una investigación", h: `
<p>La PAES evalúa mucho el <b>razonamiento científico</b>. Estos son los conceptos que debes dominar:</p>
<h4>Componentes de una investigación</h4>
<ul>
<li><b>Observación:</b> lo que se percibe. <b>Problema o pregunta:</b> lo que se quiere averiguar; debe poder responderse con los datos.</li>
<li><b>Hipótesis:</b> una explicación tentativa que se pone a prueba; relaciona las variables del estudio, sin inventar otras.</li>
<li><b>Predicción:</b> lo que se espera si la hipótesis es cierta («si…, entonces…»).</li>
<li><b>Procedimiento:</b> los pasos que se siguen. <b>Resultado:</b> los datos obtenidos, sin interpretar.</li>
<li><b>Inferencia:</b> una interpretación que va más allá de los datos («esto sugiere que…»). <b>Conclusión:</b> la respuesta final al problema.</li>
<li><b>Teoría:</b> una explicación amplia, respaldada por mucha evidencia. <b>Modelo:</b> una representación de un fenómeno.</li>
</ul>
<h4>Variables</h4>
<ul>
<li><b>Independiente:</b> la que el investigador cambia o manipula.</li>
<li><b>Dependiente:</b> la que se mide (la respuesta).</li>
<li><b>Controladas:</b> las que se mantienen iguales para que no influyan. Pistas: «la misma», «igual», «constante».</li>
<li><b>Grupo control:</b> igual a los demás pero sin el tratamiento. Sin él no se puede afirmar que algo «aumenta» o «disminuye».</li>
</ul>
<h4>Evaluar una investigación</h4>
<ul>
<li><b>Validez:</b> ¿el diseño responde realmente al objetivo? Por ejemplo, para comparar A con B hay que medir A y B.</li>
<li><b>Confiabilidad:</b> ¿las mediciones son precisas y consistentes? Depende de los instrumentos.</li>
<li><b>Reproducibilidad:</b> ¿otro grupo obtendría lo mismo? Cambiar algo que no afecta el resultado, como la masa al medir la densidad, no la altera.</li>
<li>Para analizar el efecto de una variable, compara ensayos que difieran <b>solo</b> en esa variable.</li>
</ul>
<h4>Comunicar</h4>
<p>En un gráfico, la variable independiente va en el eje X y la dependiente en el eje Y. Elige la representación que contenga exactamente las variables medidas.</p>
<div class="key"><b>Estrategia:</b> antes de leer las opciones, escribe con tus palabras qué se cambió, qué se midió y qué se mantuvo igual.</div>` };

L.ondas = { t: "Ondas, luz y óptica", h: `
<h4>El espectro electromagnético</h4>
<p>Ordenado de menor a mayor frecuencia y energía: ondas de radio → microondas → infrarrojo → <b>luz visible</b> (rojo … violeta) → ultravioleta → rayos X → rayos gamma. A mayor frecuencia, menor longitud de onda.</p>
<p>La atmósfera absorbe parte de la radiación solar: el ozono absorbe UV, y el vapor de agua y el CO₂ absorben algunas bandas del infrarrojo.</p>
<h4>Comportamiento de la luz</h4>
<ul>
<li><b>Reflexión:</b> rebota. En un <b>espejo cóncavo</b>, si la fuente está en el foco, los rayos reflejados salen paralelos (así funcionan faros y linternas). Una irregularidad en el espejo los desvía.</li>
<li><b>Refracción:</b> la luz cambia de dirección al pasar a otro medio. Depende del índice de refracción, que cambia con el material y con su temperatura.</li>
<li><b>Lentes convergentes</b> (biconvexas) juntan los rayos; <b>divergentes</b> (bicóncavas) los separan. Combinadas pueden ensanchar un haz.</li>
<li><b>Reversibilidad:</b> el camino de la luz se puede recorrer al revés; objeto e imagen son intercambiables.</li>
<li><b>Difracción e interferencia:</b> cuando la luz pasa por rendijas muy estrechas (comparables a su longitud de onda), se forman franjas claras y oscuras (experimento de Young).</li>
</ul>
<h4>Color</h4>
<ul>
<li><b>Mezcla aditiva de luces:</b> rojo + verde = amarillo; rojo + azul = magenta; verde + azul = cian; las tres = blanco.</li>
<li>Un filtro o material translúcido de color <b>transmite</b> su color y absorbe los demás.</li>
<li>Una sombra es un lugar donde no llega cierta luz.</li>
</ul>` };

L.mecanica = { t: "Fuerzas y leyes de Newton", h: `
<p>Una <b>fuerza</b> es una interacción que puede cambiar el movimiento o deformar un cuerpo. Es un vector, con módulo, <b>dirección</b> (la línea: vertical u horizontal) y <b>sentido</b> (hacia dónde apunta). Se mide en newtons (N) con un <b>dinamómetro</b>.</p>
<h4>Fuerzas frecuentes</h4>
<ul>
<li><b>Peso</b> (P = m·g): la atracción de la Tierra, hacia abajo.</li>
<li><b>Normal</b> (N): la fuerza de la superficie sobre el cuerpo, perpendicular a ella.</li>
<li><b>Roce</b>: se opone al deslizamiento y depende de los materiales en contacto (coeficiente μ) y de la normal. El <b>roce estático</b> se ajusta para impedir el movimiento, hasta un máximo μₑ·N.</li>
<li><b>Tensión:</b> la que ejerce una cuerda. <b>Elástica:</b> la de un resorte.</li>
</ul>
<h4>Leyes de Newton</h4>
<ul>
<li><b>1.ª (inercia):</b> si la fuerza neta es cero, el cuerpo sigue en reposo o con velocidad constante.</li>
<li><b>2.ª:</b> F neta = m · a. Con la misma fuerza, más masa significa menos aceleración.</li>
<li><b>3.ª (acción y reacción):</b> las fuerzas aparecen en pares iguales y opuestos que actúan sobre <b>cuerpos distintos</b>. Por eso peso y normal NO son un par de acción y reacción: actúan sobre el mismo cuerpo.</li>
</ul>
<h4>Ley de Hooke</h4>
<p>F = k · x: el estiramiento de un resorte es proporcional a la fuerza (dentro del límite elástico). En el gráfico es una recta que pasa por el origen.</p>
<p>La gravedad también comprime los discos de la columna. En microgravedad la columna se descomprime y los astronautas se «alargan» algunos centímetros.</p>` };

L.tierra = { t: "Dinámica terrestre: tectónica, sismos y volcanes", h: `
<p>La capa externa rígida de la Tierra (la litósfera) está dividida en <b>placas tectónicas</b> que se mueven unos centímetros por año sobre el manto.</p>
<h4>Tipos de límites entre placas</h4>
<ul>
<li><b>Divergente:</b> las placas se separan, el magma asciende y se forma nueva corteza: las <b>dorsales oceánicas</b>, como la mesoatlántica, sobre la que está Islandia.</li>
<li><b>Convergente:</b> las placas chocan. Una puede hundirse bajo la otra (<b>subducción</b>), lo que genera sismos, volcanes y cordilleras, como en Chile (placa de Nazca bajo la Sudamericana).</li>
<li><b>Transformante:</b> las placas se deslizan lateralmente y se forman fallas.</li>
</ul>
<p>Las <b>fallas</b> son fracturas donde las rocas se desplazan; la de San Ramón, en Santiago, es un ejemplo. La magnitud de un sismo se relaciona con el tamaño de la ruptura, y comparar con fallas similares ayuda a estimar su potencial.</p>
<p>Los <b>volcanes</b> expulsan lava y <b>material piroclástico</b>. Los fragmentos grandes y pesados caen más cerca del cráter; los finos, como la ceniza, viajan más lejos.</p>
<h4>Deriva continental (Wegener) y sus evidencias</h4>
<ul>
<li>El encaje de los bordes de los continentes.</li>
<li>Fósiles iguales en continentes separados, o de climas distintos al actual (por ejemplo, bosques fósiles en la Antártica).</li>
<li>Rocas y cordilleras de igual edad y composición.</li>
<li><b>Paleomagnetismo:</b> algunos minerales registran la dirección del norte magnético al solidificarse. Si después aparecen girados, la placa se movió o rotó.</li>
</ul>` };

L.electricidad = { t: "Circuitos eléctricos", h: `
<ul>
<li><b>Corriente (I):</b> el flujo de carga, en amperes (A); se mide con un amperímetro.</li>
<li><b>Voltaje (V):</b> la «presión» que impulsa la carga, en volts (V); se mide con un voltímetro.</li>
<li><b>Resistencia (R):</b> la oposición al paso de la corriente, en ohm (Ω); se mide con un óhmetro.</li>
</ul>
<p><b>Ley de Ohm:</b> V = I · R. La resistencia de un conductor depende del material, de su longitud (más largo, más resistencia) y del área de su sección (más grueso, menos resistencia): R = ρ·L/A. Analogía: la corriente es como el caudal de agua por un tubo; un tubo más ancho deja pasar más agua.</p>
<h4>Serie y paralelo</h4>
<ul>
<li><b>Serie:</b> un solo camino. La <b>corriente es la misma</b> en todas las resistencias, los voltajes se suman y R_eq = R₁ + R₂ + … (mayor que cada una).</li>
<li><b>Paralelo:</b> varios caminos. El <b>voltaje es el mismo</b> en cada rama, las corrientes se suman y R_eq es menor que la menor de las resistencias (1/R_eq = 1/R₁ + 1/R₂ + …).</li>
</ul>
<h4>Potencia eléctrica</h4>
<p>P = V · I = V²/R = I²·R, en watts (W). Con el mismo voltaje, igual potencia implica igual resistencia equivalente.</p>
<div class="key"><b>Truco:</b> mira qué magnitud se repite en todas las resistencias. Si es la corriente, están en serie; si es el voltaje, en paralelo.</div>` };

L.atomo = { t: "Modelos atómicos y partículas subatómicas", h: `
<h4>Evolución de los modelos atómicos</h4>
<ul>
<li><b>Dalton:</b> el átomo es una esfera indivisible.</li>
<li><b>Thomson:</b> una esfera positiva con electrones incrustados (el «budín de pasas»).</li>
<li><b>Rutherford:</b> un <b>núcleo</b> pequeño y denso, positivo, que concentra casi toda la masa, y electrones girando alrededor. El átomo es casi todo vacío. Como el núcleo tiene la masa, el electrón es mucho más liviano que el protón (unas 1836 veces).</li>
<li><b>Bohr:</b> los electrones están en <b>órbitas</b> con energía definida. Cuanto más lejos del núcleo, menos energía se necesita para arrancarlos.</li>
</ul>
<h4>Partículas</h4>
<ul>
<li><b>Protones (p⁺):</b> en el núcleo. Su número es el número atómico Z y define el elemento.</li>
<li><b>Neutrones (n⁰):</b> en el núcleo; no tienen carga. Los isótopos difieren en el número de neutrones.</li>
<li><b>Electrones (e⁻):</b> alrededor del núcleo.</li>
</ul>
<p><b>Carga de una especie</b> = protones − electrones. Si es 0, es un átomo neutro; si es positiva, un <b>catión</b> (perdió electrones); si es negativa, un <b>anión</b> (ganó electrones).</p>` };

L.materia = { t: "Materia: mezclas, propiedades y separación", h: `
<ul>
<li><b>Sustancia pura:</b> composición fija; no se separa por métodos físicos (por ejemplo, agua o cobre).</li>
<li><b>Mezcla:</b> dos o más sustancias que conservan sus propiedades y se pueden separar por métodos físicos. Es homogénea si tiene una sola fase (como el agua salada) y heterogénea si tiene varias.</li>
</ul>
<h4>Propiedades</h4>
<ul>
<li><b>Extensivas:</b> dependen de la cantidad (masa, volumen).</li>
<li><b>Intensivas:</b> no dependen de la cantidad (densidad, punto de fusión, punto de ebullición, color). Sirven para identificar sustancias. La <b>densidad</b> es d = m/V y cambia con la temperatura.</li>
<li>Ejemplo: el galio funde a unos 30 °C, así que se derrite con el calor de la mano.</li>
</ul>
<h4>Métodos de separación (cada uno aprovecha una propiedad)</h4>
<ul>
<li><b>Tamaño:</b> filtración y tamizado.</li>
<li><b>Densidad o masa:</b> decantación y <b>centrifugación</b>; esta última también separa células de distinto tamaño.</li>
<li><b>Punto de ebullición:</b> destilación. La <b>destilación fraccionada</b> separa muchos componentes, como en el petróleo.</li>
<li><b>Afinidad:</b> cromatografía.</li>
</ul>
<p><b>Miscibilidad:</b> dos líquidos son miscibles si forman una sola fase («lo semejante disuelve a lo semejante»: polar con polar). Si forman dos fases, son inmiscibles.</p>
<p><b>Medir bien:</b> la precisión del instrumento debe ser adecuada al tamaño de lo que se mide. Medir volúmenes muy pequeños en una probeta produce errores grandes.</p>` };

L.organica = { t: "Química orgánica: enlaces, grupos funcionales y nomenclatura", h: `
<p>El <b>carbono</b> forma 4 enlaces y cadenas. En una fórmula de esqueleto, cada vértice es un C y los H no se dibujan: hay que completarlos hasta que cada C tenga 4 enlaces.</p>
<h4>Enlaces σ y π</h4>
<p>Simple = 1 σ; doble = 1 σ + 1 π; triple = 1 σ + 2 π. Todo enlace C–H es σ. El anillo de benceno tiene 6 enlaces σ C–C y 3 π.</p>
<h4>Grupos funcionales con oxígeno</h4>
<ul>
<li><b>Alcohol:</b> R–OH.</li>
<li><b>Éter:</b> R–O–R'.</li>
<li><b>Aldehído:</b> R–CHO (C=O en el extremo, con H). Sufijo «-al».</li>
<li><b>Cetona:</b> R–CO–R' (C=O en el interior). Sufijo «-ona».</li>
<li><b>Ácido carboxílico:</b> R–COOH. Sufijo «ácido …-oico».</li>
<li><b>Éster:</b> R–COO–R'.</li>
</ul>
<h4>Nomenclatura IUPAC (pasos)</h4>
<ul>
<li>1) Identifica el grupo funcional principal.</li>
<li>2) Elige la cadena más larga que lo contenga.</li>
<li>3) Numera para que el grupo funcional tenga el número más bajo (en un aldehído, el C del CHO es el 1).</li>
<li>4) Nombra las ramificaciones con su posición (metil, etil…).</li>
</ul>
<p>Prefijos según el número de carbonos: met- (1), et- (2), prop- (3), but- (4), pent- (5), hex- (6), hept- (7), oct- (8), non- (9).</p>
<h4>Series homólogas</h4>
<p>Compuestos que difieren en un –CH₂–. A más carbonos, más fuerzas intermoleculares y <b>mayor punto de ebullición</b> (por ejemplo, el propano es gas y el octano, líquido).</p>
<p><b>Ensayos:</b> el KMnO₄ oxida tanto alquenos como aldehídos. Para diferenciar dos grupos hay que ensayar ambos.</p>` };

L.esteq = { t: "Mol, estequiometría y leyes ponderales", h: `
<ul>
<li><b>Mol:</b> 6,02·10²³ partículas (número de Avogadro).</li>
<li><b>Masa molar:</b> la masa de 1 mol en gramos; es la suma de las masas atómicas. Por ejemplo, CO₂ = 12 + 2·16 = 44 g/mol.</li>
<li>n (mol) = masa (g) / masa molar (g/mol).</li>
</ul>
<h4>Ecuación química balanceada</h4>
<p>Los coeficientes indican la proporción en <b>moles</b>. En CH₄ + 2 O₂ → CO₂ + 2 H₂O, 1 mol de CH₄ reacciona con 2 mol de O₂ y forma 1 mol de CO₂. La ruta de cálculo es: gramos → moles → proporción de coeficientes → moles → gramos.</p>
<h4>Leyes ponderales</h4>
<ul>
<li><b>Conservación de la masa (Lavoisier):</b> la masa de lo que reacciona es igual a la masa de los productos.</li>
<li><b>Proporciones definidas (Proust):</b> un compuesto siempre se forma con la misma proporción entre sus componentes. En un gráfico es una recta que pasa por el origen.</li>
</ul>
<p><b>Reactivo limitante:</b> el que se agota primero y determina cuánto producto se forma. El otro queda en exceso, sin reaccionar.</p>
<p><b>Composición porcentual:</b> % de un elemento = (masa del elemento en la fórmula / masa molar) × 100.</p>
<p><b>Eficiencia o rendimiento:</b> para comparar procesos, usa razones, por ejemplo producto obtenido por unidad de reactivo, no valores absolutos.</p>
<p><b>Fórmula empírica:</b> la proporción más simple entre átomos. Se obtiene, por ejemplo, quemando una muestra y midiendo el CO₂ y el H₂O que se forman.</p>` };

L.soluciones = { t: "Soluciones y concentración", h: `
<p>Una <b>solución</b> es una mezcla homogénea de <b>soluto</b> (lo que se disuelve) y <b>solvente</b> (normalmente agua).</p>
<h4>Concentración molar (molaridad)</h4>
<p>M = moles de soluto / <b>litros de solución</b> (no de solvente). Por ejemplo, 1 mol en 0,5 L de solución da 2 mol/L.</p>
<h4>Preparar una solución correctamente</h4>
<ul>
<li>1) Calcula y pesa el soluto: masa = M × V(L) × masa molar.</li>
<li>2) Disuélvelo en un poco de agua.</li>
<li>3) Pasa todo a un <b>matraz de aforo</b> y agrega agua <b>hasta la marca</b>, que indica el volumen final exacto.</li>
</ul>
<p>Error frecuente: agregar el volumen de agua <i>sobre</i> el soluto. El volumen final queda mayor que el deseado y la concentración, menor.</p>
<h4>Dilución</h4>
<p>C₁·V₁ = C₂·V₂: al agregar solvente, la cantidad de soluto se mantiene y la concentración baja.</p>
<h4>Material de laboratorio</h4>
<ul>
<li><b>Matraz de aforo:</b> un volumen exacto (para preparar soluciones).</li>
<li><b>Pipeta:</b> volúmenes pequeños y exactos.</li>
<li><b>Probeta:</b> volúmenes aproximados.</li>
<li><b>Vaso de precipitados:</b> contener y mezclar; no sirve para medir con exactitud.</li>
</ul>
<p>La concentración puede afectar propiedades visibles, como la intensidad del color. La solubilidad depende de la temperatura, la agitación y la naturaleza de las sustancias.</p>` };

window.PAES_LECCIONES = L;
window.PAES_LECMAP = {
  r26: { 1: ["organelos"], 2: ["organelos"], 4: ["metodo"], 6: ["fecundacion", "metodo"], 7: ["reproduccion", "metodo"], 8: ["fecundacion", "metodo"], 11: ["ciclo"], 12: ["meiosis"],
    13: ["genetica", "metodo"], 14: ["evolucion", "metodo"], 15: ["evolucion"], 16: ["fotosintesis"], 18: ["ecologia"], 20: ["ondas"], 21: ["ondas", "metodo"], 23: ["ondas"], 24: ["ondas"],
    26: ["mecanica", "metodo"], 27: ["mecanica"], 29: ["mecanica"], 30: ["mecanica", "metodo"], 31: ["tierra", "metodo"], 32: ["tierra"], 33: ["tierra"], 34: ["electricidad", "metodo"],
    35: ["electricidad"], 37: ["materia"], 38: ["materia"], 40: ["atomo"], 41: ["organica", "metodo"], 42: ["organica"], 45: ["esteq"], 46: ["esteq"], 47: ["esteq"], 51: ["metodo"],
    52: ["metodo"], 53: ["soluciones", "metodo"], 55: ["organelos"], 57: ["organelos"], 58: ["organelos", "fotosintesis"], 59: ["organelos"], 62: ["fecundacion"], 64: ["its"],
    66: ["reproduccion"], 67: ["reproduccion"], 68: ["ciclo"], 70: ["ciclo"], 71: ["meiosis"], 72: ["evolucion"], 73: ["evolucion"], 74: ["ciclo"], 75: ["ciclo"], 76: ["genetica"],
    77: ["fotosintesis", "metodo"], 79: ["fotosintesis"], 80: ["fotosintesis"] },
  i27: { 1: ["organelos"], 2: ["endomembranas", "metodo"], 3: ["materia", "metodo"], 4: ["endomembranas"], 5: ["fecundacion"], 6: ["reproduccion"], 7: ["fecundacion", "metodo"],
    8: ["fecundacion"], 9: ["its"], 10: ["ciclo"], 11: ["ciclo"], 12: ["meiosis"], 13: ["genetica", "metodo"], 14: ["evolucion", "metodo"], 15: ["evolucion", "metodo"], 16: ["fotosintesis"],
    17: ["genetica"], 18: ["fotosintesis", "metodo"], 19: ["ondas", "metodo"], 20: ["ondas"], 21: ["ondas", "metodo"], 22: ["ondas"], 23: ["ondas"], 24: ["ondas"], 25: ["mecanica", "metodo"],
    26: ["mecanica", "metodo"], 27: ["mecanica"], 28: ["mecanica", "metodo"], 29: ["mecanica"], 30: ["mecanica"], 31: ["tierra"], 32: ["tierra"], 33: ["tierra", "metodo"], 34: ["electricidad"],
    35: ["electricidad"], 36: ["electricidad", "metodo"], 37: ["materia", "metodo"], 38: ["materia", "metodo"], 39: ["atomo", "metodo"], 40: ["atomo"], 41: ["organica"], 42: ["organica"],
    43: ["materia", "metodo"], 44: ["organica"], 45: ["esteq"], 46: ["esteq"], 47: ["esteq"], 48: ["esteq"], 49: ["soluciones", "metodo"], 50: ["soluciones"], 51: ["soluciones"],
    52: ["esteq", "metodo"], 53: ["materia"], 54: ["soluciones", "metodo"], 55: ["organelos", "metodo"], 56: ["organelos"], 57: ["metodo"], 58: ["endomembranas"], 59: ["metodo"],
    60: ["reproduccion", "metodo"], 61: ["reproduccion"], 62: ["its"], 63: ["reproduccion"], 64: ["fecundacion"], 65: ["fecundacion"], 66: ["reproduccion"], 67: ["genetica"],
    68: ["meiosis"], 69: ["genetica"], 70: ["ciclo"], 71: ["evolucion"], 72: ["meiosis"], 73: ["evolucion"], 74: ["evolucion"], 75: ["genetica"], 76: ["fotosintesis"], 77: ["fotosintesis"],
    78: ["fotosintesis"], 79: ["fotosintesis"], 80: ["fotosintesis"] }
};
})();
