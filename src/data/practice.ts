export interface Question { id: string; module: string; q: string; options: string[]; answer: number; why: string }
export const questions: Question[] = [
 { id:"q1", module:"Fundamentos", q:"¿Qué describe mejor yin y yang?", options:["Bien y mal", "Dos polos complementarios de un mismo proceso", "Dos sustancias separadas", "Solo frío y calor"], answer:1, why:"Son polos relativos y complementarios, no valores morales." },
 { id:"q2", module:"Fundamentos", q:"¿Qué tipo de qi circula por la superficie y defiende?", options:["Ying qi", "Yuan qi", "Wei qi", "Zong qi"], answer:2, why:"El wei qi es el defensivo, de superficie." },
 { id:"q3", module:"Fundamentos", q:"En el ciclo de generación, ¿qué alimenta la Madera?", options:["Agua", "Tierra", "Metal", "Fuego"], answer:3, why:"Madera alimenta al Fuego en el ciclo sheng." },
 { id:"q4", module:"Fundamentos", q:"¿Qué órgano se asocia al Metal?", options:["Hígado", "Pulmón", "Bazo", "Riñón"], answer:1, why:"Pulmón-Metal, otoño, tristeza." },
 { id:"q5", module:"Fundamentos", q:"«Deficiencia de Riñón» en MTC significa…", options:["Enfermedad renal diagnosticada", "Un patrón del sistema funcional Riñón", "Falta de un riñón", "Infección urinaria"], answer:1, why:"Zang-fu son sistemas funcionales del modelo, no equivalencias anatómicas." },
 { id:"q6", module:"Clásicos", q:"El Huangdi Neijing se compone de…", options:["Shanghan Lun y Jin Gui", "Suwen y Lingshu", "Nan Jing y Ben Cao", "Solo el Lingshu"], answer:1, why:"Suwen (teoría) y Lingshu (canales y agujas)." },
 { id:"q7", module:"Clásicos", q:"¿Quién unió patrón y fórmula en el Shanghan Lun?", options:["Li Shizhen", "Huangfu Mi", "Zhang Zhongjing", "Paul Nogier"], answer:2, why:"Zhang Zhongjing, hacia el año 200." },
 { id:"q8", module:"Clásicos", q:"El Ben Cao Gang Mu es obra de…", options:["Li Shizhen", "Zhang Zhongjing", "Huangfu Mi", "Sun Simiao"], answer:0, why:"Li Shizhen, 1596, gran materia médica." },
 { id:"q9", module:"Meridianos", q:"¿Cuántos canales tienen puntos propios en la nomenclatura habitual?", options:["12", "14", "8", "20"], answer:1, why:"12 regulares + Ren y Du." },
 { id:"q10", module:"Meridianos", q:"Los canales yin de la mano van…", options:["De la mano al pecho", "Del pecho a la mano", "Del pie al tronco", "De la cabeza al pie"], answer:1, why:"Pulmón, Corazón y Pericardio descienden del pecho a la mano." },
 { id:"q11", module:"Meridianos", q:"P11 está en…", options:["El tórax", "El codo", "La punta del pulgar", "La muñeca"], answer:2, why:"La numeración crece en el sentido del flujo: P1 tórax → P11 pulgar." },
 { id:"q12", module:"Meridianos", q:"¿Qué franja corresponde al Pulmón en el reloj de órganos?", options:["01–03 h", "03–05 h", "05–07 h", "11–13 h"], answer:1, why:"Pulmón 03–05; Intestino Grueso 05–07." },
 { id:"q13", module:"Meridianos", q:"La medida proporcional clásica se llama…", options:["Cun", "Li", "Fen", "Chi"], answer:0, why:"El cun se adapta al cuerpo de cada persona." },
 { id:"q14", module:"Diagnóstico", q:"Saburra amarilla y gruesa sugiere en el modelo…", options:["Frío y deficiencia", "Calor con acumulación", "Salud plena", "Daño de yin sin saburra"], answer:1, why:"Amarilla = calor; gruesa = acumulación." },
 { id:"q15", module:"Diagnóstico", q:"Lengua pálida con marcas dentales apunta clásicamente a…", options:["Fuego de Corazón", "Deficiencia de qi de Bazo con humedad", "Exceso de yang", "Calor en la sangre"], answer:1, why:"Pálida e hinchada con marcas: Bazo débil y humedad." },
 { id:"q16", module:"Diagnóstico", q:"Pulso flotante indica en ocho principios…", options:["Interior", "Exterior", "Deficiencia de yin", "Frío profundo"], answer:1, why:"Flotante/profundo = exterior/interior." },
 { id:"q17", module:"Diagnóstico", q:"Pulso rápido se asocia a…", options:["Frío", "Calor", "Deficiencia de qi", "Estancamiento"], answer:1, why:"Lento/rápido = frío/calor." },
 { id:"q18", module:"Diagnóstico", q:"Las tres posiciones del pulso radial son…", options:["Cun, guan, chi", "Jing, ying, shu", "Yuan, luo, xi", "Mu, shu, hui"], answer:0, why:"Cun (distal), guan (media), chi (proximal)." },
 { id:"q19", module:"Patrones", q:"Distensión costal, suspiros e irritabilidad que fluctúa con emociones: patrón típico de…", options:["Deficiencia de yang de Riñón", "Estancamiento de qi de Hígado", "Fuego de Estómago", "Deficiencia de qi de Pulmón"], answer:1, why:"El Hígado asegura el libre flujo; su estancamiento fluctúa con la emoción." },
 { id:"q20", module:"Patrones", q:"Calor vespertino, sudor nocturno y lengua roja sin saburra:…", options:["Deficiencia de yang de Bazo", "Deficiencia de yin de Riñón", "Viento-frío en Pulmón", "Humedad en Bazo"], answer:1, why:"Signos clásicos de deficiencia de yin." },
 { id:"q21", module:"Patrones", q:"Cansancio, heces blandas y distensión tras comer:…", options:["Deficiencia de qi de Bazo", "Fuego de Hígado", "Estancamiento de sangre", "Deficiencia de yin de Pulmón"], answer:0, why:"El centro débil no transforma." },
 { id:"q22", module:"Patrones", q:"Tos seca y garganta seca con calor vespertino:…", options:["Deficiencia de yin de Pulmón", "Deficiencia de yang de Riñón", "Flema en Corazón", "Qi rebelde de Estómago"], answer:0, why:"Sequedad + calor de deficiencia en Pulmón." },
 { id:"q23", module:"Dietética", q:"El sabor picante, en el modelo, tiende a…", options:["Astringir", "Dispersar", "Tonificar y armonizar", "Drenar y secar"], answer:1, why:"Picante dispersa; dulce tonifica; ácido astringe; amargo drena." },
 { id:"q24", module:"Dietética", q:"La sandía se clasifica clásicamente como…", options:["Caliente y picante", "Fría y dulce", "Neutra y salada", "Tibia y ácida"], answer:1, why:"Fría y dulce: refresca en verano según la tradición." },
 { id:"q25", module:"Hierbas", q:"En una fórmula, el «emperador» es…", options:["El mensajero", "El ingrediente principal contra el patrón", "El que modera la toxicidad", "El de mayor dosis siempre"], answer:1, why:"Jerarquía: emperador, ministros, asistentes, mensajero." },
 { id:"q26", module:"Hierbas", q:"Si Jun Zi Tang es la fórmula clásica para…", options:["Deficiencia de yin de Riñón", "Deficiencia de qi de Bazo", "Fuego de Corazón", "Viento-frío con sudor"], answer:1, why:"Cuatro caballeros para el qi del centro." },
 { id:"q27", module:"Hierbas", q:"¿Qué afirmación es correcta sobre las hierbas?", options:["Son inocuas por naturales", "Pueden interactuar con fármacos y tener contraindicaciones", "No necesitan control de calidad", "Sustituyen a la medicación"], answer:1, why:"Tienen principios activos: interacciones, embarazo y toxicidad importan." },
 { id:"q28", module:"Terapias", q:"La moxibustión aporta…", options:["Frío", "Calor de artemisa quemada", "Succión", "Raspado"], answer:1, why:"Moxa = calor; ventosas = succión; gua sha = raspado." },
 { id:"q29", module:"Terapias", q:"IG4 y B6 se consideran tradicionalmente…", options:["Ideales en embarazo", "Contraindicados en embarazo", "Sin ninguna cautela", "Solo para niños"], answer:1, why:"La tradición los evita en embarazo." },
 { id:"q30", module:"Bienestar", q:"Ba Duan Jin es…", options:["Una fórmula de hierbas", "Ocho piezas de brocado, qigong", "Un punto de acupuntura", "Un clásico médico"], answer:1, why:"Serie clásica de qigong en ocho movimientos." },
 { id:"q31", module:"Puntos", q:"E36 Zusanli es punto…", options:["Yuan del Bazo", "He-mar del Estómago", "Mu del Pulmón", "Jing-pozo"], answer:1, why:"He-mar del Estómago, tonifica qi y sangre en la tradición." },
 { id:"q32", module:"Puntos", q:"PC6 Neiguan se usa tradicionalmente para…", options:["Náuseas y opresión torácica", "Dolor de rodilla", "Acúfenos", "Estreñimiento"], answer:0, why:"Regula pecho y Estómago; clásico en náuseas." },
 { id:"q33", module:"Puntos", q:"El punto de influencia de los tendones es…", options:["VB34", "E36", "P9", "Ren17"], answer:0, why:"VB34 Yanglingquan." },
 { id:"q34", module:"Puntos", q:"Ren8 Shenque (ombligo)…", options:["Se punciona profundo", "No se punciona; moxa indirecta en la tradición", "Es el yuan del Corazón", "Está en la espalda"], answer:1, why:"En el ombligo: no puncionar." },
 { id:"q35", module:"Microsistemas", q:"La auriculoterapia moderna fue sistematizada por…", options:["Zhang Zhongjing", "Paul Nogier", "Li Shizhen", "Huangfu Mi"], answer:1, why:"Nogier, en Francia, años 50." },
 { id:"q36", module:"Diagnóstico", q:"Dolor que rechaza la presión y pulso lleno sugiere…", options:["Deficiencia", "Exceso", "Frío de deficiencia", "Yin agotado"], answer:1, why:"Exceso: rechaza presión, pulso lleno." },
]

export interface CaseStudy { id: string; title: string; story: string; steps: { prompt: string; options: string[]; answer: number; why: string }[]; conclusion: string }
export const cases: CaseStudy[] = [
 { id:'caso1', title:'Distensión que va y viene', story:'Persona ficticia de 38 años: en semanas de trabajo intenso nota distensión en ambos costados, suspira mucho, está irritable y la digestión se le desordena; en vacaciones mejora. Lengua con bordes algo rojos, pulso en cuerda.', steps:[
   {prompt:'¿Qué sistema encabeza la sospecha en el modelo?',options:['Riñón','Hígado','Pulmón','Vejiga'],answer:1,why:'Fluctuación con emociones, costados y pulso en cuerda apuntan al Hígado.'},
   {prompt:'¿Qué patrón encaja mejor?',options:['Deficiencia de yang de Riñón','Estancamiento de qi de Hígado','Fuego de Estómago','Deficiencia de yin de Pulmón'],answer:1,why:'Distensión, suspiros e irritabilidad fluctuante: estancamiento de qi de Hígado.'},
   {prompt:'Si además hay heces blandas y cansancio, la tradición hablaría de…',options:['Hígado invadiendo al Bazo','Corazón invadiendo al Pulmón','Riñón invadiendo a la Vejiga','Metal controlando a la Madera'],answer:0,why:'Madera que invade a la Tierra: el clásico Hígado-Bazo.'}],
  conclusion:'Caso de estudio: estancamiento de qi de Hígado con afectación del Bazo. No es un diagnóstico real.' },
 { id:'caso2', title:'Calor de noche', story:'Persona ficticia de 55 años: calor vespertino en palmas y plantas, sudor nocturno, boca seca de noche, acúfenos y lumbar débil. Lengua roja sin saburra, pulso fino y rápido.', steps:[
   {prompt:'En ocho principios, el cuadro es de…',options:['Frío y exceso','Calor por deficiencia','Exterior y frío','Exceso de yang'],answer:1,why:'Calor con signos de vacío: calor por deficiencia de yin.'},
   {prompt:'¿Qué órgano encabeza el patrón?',options:['Estómago','Riñón','Intestino Grueso','Vesícula Biliar'],answer:1,why:'Lumbar, acúfenos y calor nocturno: deficiencia de yin de Riñón.'},
   {prompt:'¿Qué lengua lo acompaña típicamente?',options:['Pálida e hinchada','Roja sin saburra','Púrpura con saburra gruesa','Pálida con saburra blanca gruesa'],answer:1,why:'Roja y pelada: yin y fluidos dañados.'}],
  conclusion:'Caso de estudio: deficiencia de yin de Riñón con calor por deficiencia.' },
 { id:'caso3', title:'Cansancio tras comer', story:'Persona ficticia de 44 años: cansancio, sueño tras las comidas, apetito pobre, distensión y heces blandas. Lengua pálida con marcas dentales, saburra blanca, pulso vacío.', steps:[
   {prompt:'El sistema afectado es…',options:['Bazo','Corazón','Hígado','Pulmón'],answer:0,why:'Digestión y energía tras comer cuentan la historia del centro.'},
   {prompt:'El patrón principal es…',options:['Fuego de Bazo','Deficiencia de qi de Bazo','Estancamiento de sangre','Viento-calor'],answer:1,why:'Cansancio, heces blandas y lengua pálida dentada.'},
   {prompt:'Las marcas dentales sugieren además…',options:['Calor en la sangre','Humedad','Sequedad','Viento interno'],answer:1,why:'Lengua hinchada que se marca con los dientes: humedad.'}],
  conclusion:'Caso de estudio: deficiencia de qi de Bazo con humedad.' },
 { id:'caso4', title:'Resfriado con escalofríos', story:'Persona ficticia de 29 años: desde ayer, aversión al frío, escalofríos, nariz tapada con moco claro, sin sed, ligera rigidez de nuca. Lengua con saburra blanca fina, pulso flotante y tenso.', steps:[
   {prompt:'En ocho principios es un cuadro…',options:['Interior y calor','Exterior y frío','Deficiencia de yin','Interior y deficiencia'],answer:1,why:'Agudo, de superficie, con aversión al frío y pulso flotante.'},
   {prompt:'El factor descrito es…',options:['Viento-calor','Viento-frío','Humedad-calor','Sequedad'],answer:1,why:'Moco claro, sin sed y escalofríos: viento-frío.'},
   {prompt:'¿Qué punto se cita clásicamente para liberar el exterior y la nuca?',options:['P7 Lieque','E36 Zusanli','R3 Taixi','B10 Xuehai'],answer:0,why:'P7 es luo del Pulmón y clásico en resfriado y rigidez cervical.'}],
  conclusion:'Caso de estudio: viento-frío invadiendo el exterior/Pulmón.' },
 { id:'caso5', title:'Insomnio y palpitaciones', story:'Persona ficticia de 47 años: insomnio con sueños, palpitaciones al acostarse, memoria floja, tez pálida y menstruación escasa. Lengua pálida, pulso fino.', steps:[
   {prompt:'El shen se alberga en…',options:['Hígado','Corazón','Riñón','Bazo'],answer:1,why:'El Corazón alberga el shen; su trastorno altera el sueño.'},
   {prompt:'El patrón que mejor encaja es…',options:['Fuego de Corazón','Deficiencia de sangre de Corazón','Flema que nubla el Corazón','Estancamiento de qi de Hígado'],answer:1,why:'Palidez, menstruación escasa, insomnio y pulso fino: sangre insuficiente.'},
   {prompt:'Un punto clásico para calmar el shen es…',options:['C7 Shenmen','V40 Weizhong','IG11 Quchi','VB30 Huantiao'],answer:0,why:'C7, yuan del Corazón, «Puerta del Espíritu».'}],
  conclusion:'Caso de estudio: deficiencia de sangre de Corazón.' },
 { id:'caso6', title:'Pesadez y saburra gruesa', story:'Persona ficticia de 51 años: pesadez de cabeza y cuerpo, boca pastosa, secreciones turbias, distensión y heces pegajosas. Saburra gruesa y grasienta, pulso resbaladizo.', steps:[
   {prompt:'El factor predominante es…',options:['Viento','Humedad','Sequedad','Frío de deficiencia'],answer:1,why:'Pesadez, turbidez y saburra grasienta: humedad.'},
   {prompt:'El pulso resbaladizo se asocia clásicamente a…',options:['Humedad y flema','Deficiencia de yin','Frío exterior','Estancamiento de sangre'],answer:0,why:'Resbaladizo: humedad, flema (y embarazo en el contexto clásico).'},
   {prompt:'Un punto citado para transformar flema es…',options:['E40 Fenglong','P11 Shaoshang','Du26 Shuigou','C3 Shaohai'],answer:0,why:'E40 es el clásico punto para la flema.'}],
  conclusion:'Caso de estudio: humedad/flema con Bazo afectado.' },
]

export interface Pattern { id: string; name: string; organ: string; signs: string[]; summary: string }
export const patterns: Pattern[] = [
 {id:'p-hig-est',name:'Estancamiento de qi de Hígado',organ:'Hígado',signs:['Distensión en costados','Irritabilidad','Suspiros frecuentes','Síntomas que fluctúan con emociones','Pulso en cuerda','Tensión premenstrual'],summary:'El libre flujo se atasca: distensión y fluctuación emocional.'},
 {id:'p-hig-fuego',name:'Fuego de Hígado',organ:'Hígado',signs:['Cara y ojos rojos','Sabor amargo','Cefalea temporal','Ira fácil','Lengua roja con saburra amarilla','Pulso rápido y en cuerda'],summary:'El estancamiento genera calor que asciende.'},
 {id:'p-bazo-qi',name:'Deficiencia de qi de Bazo',organ:'Bazo',signs:['Cansancio','Heces blandas','Distensión tras comer','Apetito pobre','Lengua pálida con marcas dentales','Pulso vacío'],summary:'El centro no transforma: poca energía y digestión débil.'},
 {id:'p-bazo-hum',name:'Humedad que obstruye el Bazo',organ:'Bazo',signs:['Pesadez corporal','Cabeza pesada','Saburra gruesa y grasienta','Boca pastosa','Heces pegajosas','Pulso resbaladizo'],summary:'Humedad acumulada: pesadez y turbidez.'},
 {id:'p-rinon-yin',name:'Deficiencia de yin de Riñón',organ:'Riñón',signs:['Calor vespertino','Sudor nocturno','Boca seca de noche','Acúfenos','Lumbar débil','Lengua roja sin saburra'],summary:'Yin insuficiente: calor por deficiencia.'},
 {id:'p-rinon-yang',name:'Deficiencia de yang de Riñón',organ:'Riñón',signs:['Frío y extremidades frías','Lumbar y rodillas débiles y frías','Orina clara y abundante','Edema','Lengua pálida e hinchada','Pulso profundo y lento'],summary:'Yang insuficiente: frío y falta de impulso.'},
 {id:'p-corazon-sangre',name:'Deficiencia de sangre de Corazón',organ:'Corazón',signs:['Insomnio con sueños','Palpitaciones','Memoria pobre','Tez pálida','Ansiedad leve','Pulso fino'],summary:'La sangre no ancla el shen: sueño y ánimo inestables.'},
 {id:'p-corazon-fuego',name:'Fuego de Corazón',organ:'Corazón',signs:['Insomnio con inquietud','Úlceras en la lengua','Orina oscura','Sed','Lengua roja, punta más roja','Pulso rápido'],summary:'Calor en el Corazón que agita el shen.'},
 {id:'p-pulmon-qi',name:'Deficiencia de qi de Pulmón',organ:'Pulmón',signs:['Voz débil','Sudor espontáneo','Resfriados frecuentes','Tos débil','Cansancio','Pulso vacío'],summary:'Wei qi débil: poca defensa y voz sin fuerza.'},
 {id:'p-pulmon-yin',name:'Deficiencia de yin de Pulmón',organ:'Pulmón',signs:['Tos seca','Garganta seca','Calor vespertino','Sudor nocturno','Lengua roja sin saburra','Pulso fino y rápido'],summary:'Sequedad y calor por deficiencia en el Pulmón.'},
 {id:'p-estomago-fuego',name:'Fuego de Estómago',organ:'Estómago',signs:['Hambre constante','Sed','Encías sangrantes','Mal aliento','Acidez','Saburra amarilla gruesa'],summary:'Calor en el Estómago: hambre, sed y encías.'},
 {id:'p-viento-frio',name:'Viento-frío en el exterior',organ:'Pulmón / exterior',signs:['Aversión al frío','Escalofríos','Moco claro','Sin sed','Rigidez de nuca','Pulso flotante y tenso'],summary:'El resfriado clásico de tipo frío.'},
 {id:'p-viento-calor',name:'Viento-calor en el exterior',organ:'Pulmón / exterior',signs:['Fiebre','Dolor de garganta','Moco amarillo','Sed','Aversión leve al viento','Pulso flotante y rápido'],summary:'El resfriado clásico de tipo calor.'},
 {id:'p-sangre-est',name:'Estancamiento de sangre',organ:'Sangre',signs:['Dolor fijo y punzante','Peor de noche','Lengua púrpura','Masas palpables','Menstruación con coágulos','Pulso áspero'],summary:'Dolor fijo que no se mueve: la sangre no circula.'},
]

export const comparePairs = [
 {a:'Deficiencia de yin de Riñón',b:'Deficiencia de yang de Riñón',clue:'Calor nocturno y lengua roja pelada frente a frío, orina clara y lengua pálida hinchada.'},
 {a:'Viento-frío',b:'Viento-calor',clue:'Escalofríos y moco claro sin sed frente a fiebre, garganta dolorida y moco amarillo con sed.'},
 {a:'Estancamiento de qi',b:'Estancamiento de sangre',clue:'Dolor que se mueve y fluctúa frente a dolor fijo y punzante, peor de noche.'},
 {a:'Deficiencia de qi de Bazo',b:'Humedad en Bazo',clue:'Cansancio y heces blandas con lengua pálida frente a pesadez y saburra gruesa grasienta.'},
 {a:'Fuego de Hígado',b:'Yang de Hígado ascendente',clue:'Signos de calor pleno (ojos rojos, sabor amargo) frente a calor arriba con frío abajo y mareo por deficiencia de base.'},
 {a:'Deficiencia de sangre de Corazón',b:'Fuego de Corazón',clue:'Palidez e insomnio con sueños frente a inquietud, úlceras linguales y orina oscura.'},
]

export const tongueGuide = [
 {title:'Cuerpo pálido',body:'En el modelo: deficiencia de qi o de sangre, o frío. Si además está hinchado y con marcas dentales, se lee como Bazo débil con humedad.',tone:'#e8c9c4'},
 {title:'Cuerpo rojo',body:'Calor. Punta más roja: calor en Corazón/Pulmón según el mapa clásico. Rojo oscuro: calor intenso o daño de yin.',tone:'#c0392b'},
 {title:'Cuerpo púrpura',body:'Estancamiento de sangre en la lectura tradicional, sobre todo con manchas o venas sublinguales marcadas.',tone:'#7d3c5e'},
 {title:'Saburra blanca fina',body:'Lo esperable en salud dentro del modelo. Gruesa y blanca: frío con acumulación de humedad o alimentos.',tone:'#f2ede4'},
 {title:'Saburra amarilla',body:'Calor. Cuanto más gruesa y seca, más acumulación y calor en la lectura clásica.',tone:'#e6c34a'},
 {title:'Sin saburra (pelada)',body:'Daño de yin y fluidos: típica de deficiencias de yin de Estómago o Riñón en los manuales.',tone:'#d96a5a'},
 {title:'Saburra grasienta',body:'Humedad o flema: saburra que parece pegada y no se desprende al raspar en la descripción clásica.',tone:'#d8cf9e'},
 {title:'Grietas',body:'Grieta central: se asocia a deficiencia de yin de Estómago en la tradición. Grietas múltiples con lengua roja: yin dañado.',tone:'#b85450'},
]
