1. VARIABLES BÁSICAS:
1. ¿Qué diferencia hay entre let, var y const? estas tres definen variables, en var cuando declaramos  dentro de una funcion  solo se ve y se accede a ella dentro de la funcion, fuera de ella no existe la variable, y var tambine es permisiva, mientras que let y const cuando se declaran la variable solo existe y se accede a ella dentro de {} donde la definimos como en if o bucles, la diferencia entre let y const, es que en let cuando se declara el valor puede cambiar despues, no se puede redeclarar lo msmo en el mismo alcance, y const declaramos variables donde el valor no puede ser redeclarado, se inicializa al momento de declararse, estos dos let y const evitan fugas de variables fuera de su contexto inmediato, lo que reduce errores
2. ¿Qué tipo de dato es edad? number
3. ¿Qué es una variable? es un contenedor con una etiqueta única un identificador donde se guarda un dato para usarlo después
2. FUNCIÓN CON EL NOMBRE QUE DESEE
1. ¿Qué es una función? es la que recibe en la entrada los parámetros, procesa esa emtrada y da la salida
2. ¿Qué es un return? devuelve el resultado, envía un valor devuelta al código que llamo a la función
3. ¿Qué pasa si una función no tiene return? devuelve undefind
1. ¿Qué son parámetros?
Son variables que recibe la función al definirse.

2. ¿Qué son argumentos?
Son los valores reales que se envían al llamar la función.

Diferencia:
Parámetros = definición.
Argumentos = valores enviados.
1. ¿Qué es un objeto?
Es una estructura que guarda datos en propiedades.

2. ¿Qué es una propiedad?
Es una característica del objeto (clave y valor).

3. ¿Cómo se accede?
Con punto: objeto.propiedad.
1. ¿Cómo se agrega?
objeto.nuevaPropiedad = valor;

2. ¿Se puede modificar un objeto con const?
Sí, se pueden cambiar sus propiedades, pero no reasignar el objeto completo.
1. ¿Cómo se agrega?
objeto.nuevaPropiedad = valor;

2. ¿Se puede modificar un objeto con const?
Sí, se pueden cambiar sus propiedades, pero no reasignar el objeto completo.
1. ¿Cómo se accede a una propiedad dentro de otro objeto?
Con doble punto: objeto.propiedad.subpropiedad.
1. ¿Qué ocurre si la propiedad no existe?
Devuelve undefined.

2. ¿Por qué validar datos?
Para evitar errores en el programa.
1. ¿Cómo se modifica?
objeto.propiedad = nuevoValor;

2. Modificar vs copiar:

Modificar cambia el original.

Copiar crea uno nuevo independiente (ej. usando Object.assign()).
1. Si el nombre no coincide:
Será undefined.

2. ¿Es obligatorio usar el mismo nombre?
No, se puede renombrar.
1. ¿Por qué llaves dentro de llaves?
Porque el objeto tiene otro objeto dentro.

2. ¿Qué significa anidamiento?
Que un objeto está dentro de otro.
1. ¿Qué significa?
Extraer propiedades directamente en el paráámetro.

2. Ventaja:
Evita usar punto dentro de la función.
1. ¿Por qué no usar punto?
Porque ya extraímos las propiedades.

2. ¿Si no existe la propiedad?
Será undefined.
1. ¿Qué es?
Cambiar el nombre al desestructurar.

2. ¿Cuándo es útil?
Cuando hay nombres repetidos o poco claros.
1. ¿Qué hace ...?
Copia las propiedades de un objeto.

2. ¿La copia es profunda o superficial?
Es superficial.
1. ¿Por qué copiar también el interno?
Porque si no, ambos compartirán la misma referencia.

2. ¿Qué pasa si no lo haces?
Se modifica también el objeto original.
1. ¿Es recomendable muy larga?
No siempre, puede dificultar la lectura.

2. ¿Cuándo dividirla?
Cuando el objeto es muy grande o complejo.

3. Errores comunes:
Nombres mal escritos.
Propiedades que no existen.
Confundir niveles de anidamiento.