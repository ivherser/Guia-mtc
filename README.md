# Guía MTC

Aplicación web de **estudio** de Medicina Tradicional China, en español y pensada para el móvil: biblioteca de módulos con lecciones, diagnóstico (métodos y herramientas de estudio), reloj de los órganos en vivo, atlas 2D con fichas de puntos, exámenes y casos clínicos ficticios.

Versión visible en la interfaz: **v1.1**.

## Aviso educativo

Contenido educativo y de estudio histórico-teórico. **No es diagnóstico ni tratamiento** y no sustituye la valoración de un profesional sanitario. Ante síntomas, acude a tu centro de salud. El «Diferencial» ordena patrones teóricos según signos marcados como ejercicio de estudio. Hierbas, fórmulas y dietética se presentan como materia clásica general, con sus cautelas (interacciones, embarazo, toxicidad): su uso terapéutico requiere profesional cualificado y producto regulado. La punción es una técnica sanitaria que requiere formación y titulación según la normativa aplicable.

## Qué incluye la fase 1

- **Biblioteca:** módulos por secciones (fundamentos, clásicos, meridianos, diagnóstico, patrones, dietética, hierbas, terapias externas, bienestar, microsistemas) con lecciones de texto, guardables y con recientes.
- **Hoy:** canal que «fluye ahora» según el reloj de los órganos y la hora local, con minutos restantes, continuar lección y accesos rápidos.
- **Diagnóstico:** métodos (cuatro métodos, lengua, pulso, ocho principios), patrones por órgano y herramientas: diferencial de estudio, comparar síndromes, atlas de lengua descriptivo y reloj de los órganos completo.
- **Atlas 2D:** silueta propia frente/espalda con puntos clave tocables, selector de meridiano con sus puntos en orden y fichas buscables por código, nombre o síntoma, con filtro por meridiano. Incluye los 11 puntos de Pulmón completos.
- **Ponte a prueba:** exámenes tipo test por módulo con explicación y casos clínicos ficticios paso a paso.
- **Perfil:** XP, racha, lecciones leídas y guardados.

## Limitaciones de esta fase

- Sin cuenta ni servidor: progreso, guardados y racha se guardan solo en el navegador de este dispositivo (`localStorage`).
- Atlas 2D esquemático, no 3D, y con puntos clave (no los 362 puntos clásicos).
- Sin fotos de lengua ni de localización de puntos; descripciones de estudio.
- Sin Supabase ni variables de entorno.

## Desarrollo

```bash
npm install
npm run dev
npm run build
```

Stack: Vite + React + TypeScript.

## Despliegue en Vercel

1. Crea el repositorio en GitHub (por ejemplo `guia-mtc`) y sube este código (o acepta la PR que te prepare Muse).
2. En Vercel, **Add New → Project** e importa el repositorio. Framework: Vite (se detecta solo). Sin variables de entorno en esta fase.
3. Despliega y comprueba que la portada muestra «Guía MTC v1.1».
4. Si Vercel protege el despliegue con login (Deployment Protection), desactívalo para que se pueda abrir desde el móvil sin cuenta.
