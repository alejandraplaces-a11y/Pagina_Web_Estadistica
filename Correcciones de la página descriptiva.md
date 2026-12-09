# Correcciones de la página descriptiva 

## Resumen 

Se revisaron Inicio, Introducción y Estadística descriptiva, con sus tablas y los informes de RPubs: hay 12 correcciones. Todas están en el archivo `Correcciones_descriptiva.zip` , con las mismas rutas del repositorio. 

La más importante viene del ingeniero: en las variables cualitativas no van gráficas acumulativas. Los 4 informes ordinales de RPubs tenían una. 

## Frecuencias acumuladas en las variables cualitativas 

En las variables cualitativas no se acumulan frecuencias, ni en tablas ni en gráficas: las categorías describen cualidades. En los 4 informes ordinales se quitaron tres cosas: 

- La «Gráfica N°4 — Frecuencia porcentual acumulada (ojiva)». Quedan barras de frecuencia absoluta, barras de porcentaje y gráfico circular. 

- Las columnas Ni y Hi% de la tabla de frecuencias. La tabla queda con la categoría, ni y hi%, en el orden lógico de la variable. 

- La mediana categórica, que se calculaba acumulando frecuencias. Como en las nominales, el único indicador es la moda. 

|Variable|Archivo|
|---|---|
|Clase de crudo por API|`analysis/r/clase_api.Rmd`|
|Nivel de actividad en el mes|`analysis/r/actividad.Rmd`|
|Nivel de producción de óleo|`analysis/r/nivel_produccion.Rmd`|
|Clase de profundidad|`analysis/r/clase_profundidad.Rmd`|



Los textos de cada informe se ajustaron a esos cambios: la tabla, las gráficas, los indicadores y la conclusión. En la tabla de indicadores de la página, las 4 ordinales muestran ahora «—» en la mediana. Las 9 variables nominales no tenían nada acumulado. 

## Página de estadística descriptiva 

Archivo: `pages/estadistica/estadistica.html` . 

1 / 4 

|Error|Corrección|
|---|---|
|La numeración repetía «4.1.3» tres veces y<br>saltaba a 4.1.6 antes de las tarjetas|Sigue el temario: 4.1.3 Variables, 4.1.4 – 4.1.5<br>TDF y GDF por variable (tarjetas), 4.1.6<br>Indicadores, que ahora va después de las<br>tarjetas|
|El índice lateral tenía un enlace roto, «Tablas<br>de variables e indicadores» (<br>`#tablas-`<br>`documentacion`)|Se quitó y el índice usa la nueva numeración|
|La consola mostraba 4 errores: la página<br>seguía cargando el código de las secciones<br>de gráficas que ya no existen|Se quitaron<br>`plotly.min.js`,<br>`frecuencias.js`e<br>`indicadores.js`|
|El texto de la muestra remitía a «(ver 4.2.11)»,<br>que ya no existe en la página inferencial|Se quitó la referencia|
|La sección Indicadores decía que todos se<br>calculan con n = 5.308|Explica que cada uno usa los datos válidos<br>de su variable (en «Pozos por campo» la<br>unidad es el campo, n = 221) y que el C.V. no<br>se calcula en escala de intervalo|
|El aviso para navegadores sin JavaScript<br>hablaba de tablas y gráficas que ya no están<br>en la página|Ahora remite a las tablas de variables e<br>indicadores y a los informes de RPubs|



## Tablas de indicadores y de variables 

|Archivo|Error|Corrección|
|---|---|---|
|`indicadores-tabla1.html`|Incluía variables que no se|Se borra; el botón abre|
|(la que abría el botón)|analizan (petróleo total, gas<br>para regalías, corte de<br>agua), calculaba el C.V. del<br>grado API y le faltaban 10 de<br>las 27 variables|`indicadores-tabla.html`|
|`indicadores-tabla.html`|Tenía solo 17 variables y<br>mezclaba formatos de<br>número (24.0026 junto a<br>1.102,83)|Ahora tiene las 27 variables<br>de las tarjetas, coma decimal<br>en todas y el enlace a cada<br>informe de RPubs|



2 / 4 

|Archivo|Error|Corrección|
|---|---|---|
|`variables-tabla.html`|Faltaban Produce óleo,<br>Produce gas total y Pozos<br>por campo, que sí tienen<br>tarjeta|Se añadieron como filas 43,<br>44 y 45|
|`variables-tabla.html`|Clase de profundidad decía<br>«somero < 1.000 m», pero los<br>conteos (3.306 / 1.380 / 120)<br>solo salen con «≤ 1.000 m»,<br>porque 4 pozos miden<br>exactamente 1.000 m|Dice «somero ≤ 1.000 m,<br>intermedio > 1.000 y ≤ 3.000<br>m, profundo > 3.000 m»|



Las tres tablas están en `pages/estadistica/` . 

## Introducción e Inicio 

Los objetivos hablaban de «ambiente» y de comparar «tierra, mar y pre-sal», pero el estudio solo usa pozos terrestres de enero de 2023. Se cambiaron en 

`pages/general/introduccion.html` y en `analysis/data/contexto.json` , que es de donde la página los carga: 

- **General:** Analizar estadísticamente la producción de petróleo, gas natural y agua de los pozos terrestres de Brasil en enero de 2023, a partir de los datos abiertos de la ANP. 

- **Específico 1:** Describir la producción por pozo según estado, cuenca, campo y operador mediante tablas de frecuencias, gráficas e indicadores. 

- **Específico 2:** Ajustar modelos de probabilidad a las variables de producción y evaluar su bondad de ajuste. 

- **Específico 3:** Construir modelos de regresión y machine learning que expliquen y predigan la producción de óleo. 

En `index.html` , la Visión terminaba en «energéticos..», con doble punto; ahora termina en «energéticos.». 

## Pasos para aplicar y pendientes 

1. Copiar el contenido de `Correcciones_descriptiva.zip` sobre la raíz del repositorio, reemplazando los archivos que ya existen. 

2. Borrar `pages/estadistica/indicadores-tabla1.html` . 

3 / 4 

3. Abrir en RStudio los 4 archivos ordinales, pulsar Knit y luego Republish en RPubs, para que los enlaces de las tarjetas muestren la versión sin la gráfica acumulada. 

Pendientes: 

- Decidir si se añade la sección 4.1.7 Resumen descriptivo (tabla), que pide el temario y hoy no está en la página. 

- Decidir si Indicadores (4.1.6) queda después de las tarjetas, como pide el temario, o si la página debe terminar en las tarjetas. 

4 / 4 

