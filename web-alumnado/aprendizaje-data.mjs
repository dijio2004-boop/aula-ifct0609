export const lessons = [
  {
    "id": "pseudocodigo",
    "title": "Del problema al algoritmo",
    "intro": "Antes de programar, explica qué necesitas y cómo comprobarás el resultado. Un algoritmo es una secuencia finita y ordenada de pasos. El pseudocódigo permite expresarla sin depender de un lenguaje.",
    "steps": [
      "Identifica las entradas: precio y cantidad.",
      "Calcula el importe multiplicando los dos valores.",
      "Muestra la salida y comprueba un caso conocido: 25 × 4 = 100."
    ],
    "code": "LEER precio\nLEER cantidad\nimporte ← precio * cantidad\nMOSTRAR importe",
    "note": "La flecha ← asigna. En nuestra notación, = compara. LEER y MOSTRAR son instrucciones."
  },
  {
    "id": "operadores",
    "title": "Guardar, calcular y comparar",
    "intro": "Un operador indica una operación sobre datos. Asignar cambia un valor; comparar produce verdadero o falso.",
    "steps": [
      "Calcula primero los paréntesis y después multiplicaciones y divisiones.",
      "Escribe las comparaciones completas: (edad >= 18) Y (permiso = VERDADERO).",
      "Prueba el límite: importe >= 100 incluye exactamente 100."
    ],
    "code": "importe ← 150\ndescuento ← importe * 0.10\ntotal ← importe - descuento\nMOSTRAR total  // 135",
    "note": "MOD obtiene el resto, no un porcentaje. En C, ^ es XOR bit a bit; en Python la potencia se escribe **."
  },
  {
    "id": "control",
    "title": "Decisiones y repeticiones",
    "intro": "SI elige un camino. MIENTRAS comprueba antes de entrar. REPETIR comprueba después y se ejecuta al menos una vez. PARA resulta útil cuando conoces el recorrido.",
    "steps": [
      "Decide si necesitas elegir o repetir.",
      "Define el valor inicial, la condición y la actualización.",
      "Sigue los valores en papel y comprueba cómo termina."
    ],
    "code": "PARA i ← 1 HASTA 5 CON PASO 1\n    MOSTRAR i\nFIN PARA\n// Salida: 1, 2, 3, 4, 5",
    "note": "REPETIR … HASTA QUE válido se traduce en C como do { … } while (!valido); la condición se invierte."
  },
  {
    "id": "c",
    "title": "Tu primer programa en C",
    "intro": "C requiere declarar los tipos y compilar el código antes de ejecutarlo. Guarda este programa como saludo.c.",
    "steps": [
      "Incluye stdio.h para utilizar printf.",
      "Lee int main(void): devuelve un entero y no recibe parámetros.",
      "Compila en Linux/WSL: gcc -std=c11 -Wall -Wextra -pedantic saludo.c -o saludo. Ejecuta ./saludo."
    ],
    "code": "#include <stdio.h>\n\nint main(void)\n{\n    char nombre[] = \"Ana\";\n    int archivos = 5;\n    printf(\"Hola, %s. Archivos: %d\\n\", nombre, archivos);\n    return 0;\n}",
    "note": "int indica el tipo devuelto por main; dentro puedes trabajar con texto y decimales. printf muestra datos; return devuelve un resultado."
  },
  {
    "id": "python",
    "title": "El mismo razonamiento en Python",
    "intro": "Python permite ejecutar un archivo con el intérprete. La sangría determina qué instrucciones forman un bloque.",
    "steps": [
      "Guarda el ejemplo en saludo.py.",
      "En Linux utiliza python3 saludo.py; en Windows puedes utilizar py saludo.py si está instalado.",
      "Predice el resultado y cambia una sola variable."
    ],
    "code": "nombre = \"Ana\"\narchivos = 5\nprint(f\"Hola, {nombre}. Archivos: {archivos}\")\n\nfor i in range(1, 6):\n    print(i)",
    "note": "range(1, 6) recorre 1, 2, 3, 4 y 5. El límite final queda excluido. Usa cuatro espacios de sangría."
  },
  {
    "id": "funciones",
    "title": "Funciones: entradas y resultado",
    "intro": "Una función agrupa una tarea con nombre. Los parámetros reciben datos y return devuelve el resultado a quien la llama.",
    "steps": [
      "Define sumar con dos parámetros enteros.",
      "Desde main, llama a sumar(4, 6).",
      "Guarda el retorno y muéstralo: la salida será 10."
    ],
    "code": "#include <stdio.h>\n\nint sumar(int a, int b)\n{\n    return a + b;\n}\n\nint main(void)\n{\n    int total = sumar(4, 6);\n    printf(\"%d\\n\", total);\n    return 0;\n}",
    "note": "Los parámetros, las variables internas y el valor devuelto tienen papeles distintos. No se utiliza int main(int a, int b) para sumar dos números."
  }
];
export const exercises = [
  {
    "title": "Variables y compra sin descuento",
    "task": "Define precio = 25 y cantidad = 4. Escribe entradas, proceso y salida; tradúcelo a C o Python.",
    "hint": "Salida esperada: 100. Cambia cantidad a 1 y espera 25."
  },
  {
    "title": "Prioridad de operaciones",
    "task": "Calcula 7 + 3 * 2 y (7 + 3) * 2 antes de programar.",
    "hint": "Resultados: 13 y 20. Explica el efecto de los paréntesis."
  },
  {
    "title": "Seguir asignaciones",
    "task": "Traza a ← 5; b ← a; a ← 8. Muestra a y b.",
    "hint": "Al terminar: a = 8, b = 5."
  },
  {
    "title": "Par o impar",
    "task": "Lee un entero no negativo y comprueba si su resto al dividir entre 2 es cero.",
    "hint": "Prueba 0, 7 y 8. Resultados: par, impar, par."
  },
  {
    "title": "Condiciones completas",
    "task": "Comprueba si edad está entre 18 y 65, ambos incluidos.",
    "hint": "Prueba 17, 18, 65 y 66."
  },
  {
    "title": "Compra con descuento",
    "task": "Aplica el 10 % cuando el importe sea igual o superior a 100. Rechaza precio o cantidad no positivos.",
    "hint": "Con importe 99, 100 y 101, los totales son 99, 90 y 90.90. Usa double como aproximación didáctica."
  },
  {
    "title": "Contar con MIENTRAS",
    "task": "Muestra los números del 1 al 5 utilizando un contador.",
    "hint": "Debe terminar y mostrar exactamente cinco números."
  },
  {
    "title": "Validar con REPETIR",
    "task": "Solicita una nota hasta que esté entre 0 y 10. Diseña primero el pseudocódigo.",
    "hint": "Prueba -1, 11 y 7. En C, comprueba la lectura y termina si el formato no es numérico."
  },
  {
    "title": "Tabla de multiplicar",
    "task": "Muestra la tabla del 7 desde 1 hasta 10 con PARA.",
    "hint": "Primera salida 7 × 1 = 7; última 7 × 10 = 70."
  },
  {
    "title": "Media y aprobados",
    "task": "Con las notas 4, 5, 7 y 8, calcula la media y cuántas son >= 5.",
    "hint": "Media 6; tres aprobados. Utiliza acumulador y contador."
  },
  {
    "title": "Espacio libre",
    "task": "Calcula el porcentaje de espacio libre con capacidad 200 y libres 20. Avisa si es menor que 15 %.",
    "hint": "Resultado: 10 %, AVISO. Con libres = 30 debe mostrar 15 %, OK. Rechaza capacidad <= 0."
  },
  {
    "title": "Reto: inventario de carpeta",
    "task": "Define una herramienta que cuente archivos y subcarpetas. Decide cómo informar de una carpeta sin permiso de lectura.",
    "hint": "Trabaja en una carpeta de laboratorio. Anota errores y no los presentes como carpetas vacías. Consulta la guía del contador."
  }
];
export const quiz = [
  {
    "question": "¿Qué describe un algoritmo?",
    "options": [
      "Una secuencia finita de pasos",
      "Un dispositivo",
      "Un error de compilación",
      "Un tipo de memoria"
    ],
    "correct": 0,
    "feedback": "Un algoritmo organiza los pasos para resolver una tarea."
  },
  {
    "question": "¿Qué hace x ← 5?",
    "options": [
      "Compara x con 5",
      "Asigna 5 a x",
      "Muestra x",
      "Borra x"
    ],
    "correct": 1,
    "feedback": "La flecha representa asignación en este aula."
  },
  {
    "question": "¿Cuánto vale 7 + 3 * 2?",
    "options": [
      "20",
      "17",
      "13",
      "10"
    ],
    "correct": 2,
    "feedback": "La multiplicación se realiza antes que la suma."
  },
  {
    "question": "¿Cuánto vale 17 MOD 5?",
    "options": [
      "3",
      "5",
      "1",
      "2"
    ],
    "correct": 3,
    "feedback": "17 = 3 × 5 + 2."
  },
  {
    "question": "¿Qué condición incluye el valor 100?",
    "options": [
      "importe >= 100",
      "importe > 100",
      "importe < 100",
      "importe <> 100"
    ],
    "correct": 0,
    "feedback": "Mayor o igual incluye la igualdad."
  },
  {
    "question": "¿Cuándo es verdadera A Y B?",
    "options": [
      "Siempre",
      "Cuando ambas son verdaderas",
      "Solo si A es falsa",
      "Si ambas son falsas"
    ],
    "correct": 1,
    "feedback": "La conjunción requiere las dos condiciones."
  },
  {
    "question": "¿Qué hace NO?",
    "options": [
      "Suma",
      "Asigna",
      "Niega una condición",
      "Repite un bloque"
    ],
    "correct": 2,
    "feedback": "NO invierte verdadero y falso."
  },
  {
    "question": "¿Qué estructura puede ejecutarse cero veces?",
    "options": [
      "Una asignación",
      "MOSTRAR",
      "REPETIR",
      "MIENTRAS"
    ],
    "correct": 3,
    "feedback": "MIENTRAS comprueba antes de entrar."
  },
  {
    "question": "¿Qué estructura ejecuta su cuerpo al menos una vez?",
    "options": [
      "REPETIR",
      "MIENTRAS",
      "SI",
      "Una declaración"
    ],
    "correct": 0,
    "feedback": "La comprobación se hace al final."
  },
  {
    "question": "¿Qué evita un bucle infinito de contador?",
    "options": [
      "Un nombre corto",
      "Actualizar el contador hacia la salida",
      "Mostrar texto",
      "Eliminar la condición"
    ],
    "correct": 1,
    "feedback": "El estado debe avanzar hasta que la condición deje de cumplirse."
  },
  {
    "question": "¿Qué representa int en int main(void)?",
    "options": [
      "Tipo de todas las variables",
      "Número de parámetros",
      "Tipo del valor devuelto",
      "Cantidad de instrucciones"
    ],
    "correct": 2,
    "feedback": "No limita los tipos que puedes declarar dentro."
  },
  {
    "question": "¿Qué significa (void) en main(void)?",
    "options": [
      "No puede mostrar texto",
      "No tiene variables",
      "Devuelve cero",
      "No recibe parámetros"
    ],
    "correct": 3,
    "feedback": "La función no recibe parámetros; sí puede leer del teclado."
  },
  {
    "question": "¿Qué expresa return 0 en main?",
    "options": [
      "Finalización correcta",
      "Una cadena vacía",
      "Un error obligatorio",
      "Una lectura"
    ],
    "correct": 0,
    "feedback": "Cero indica éxito al entorno de ejecución."
  },
  {
    "question": "¿Qué función de C muestra texto?",
    "options": [
      "scanf",
      "printf",
      "return",
      "main"
    ],
    "correct": 1,
    "feedback": "printf escribe en la salida estándar."
  },
  {
    "question": "¿Qué cabecera declara printf?",
    "options": [
      "math.h",
      "string.h",
      "stdio.h",
      "stdlib.h"
    ],
    "correct": 2,
    "feedback": "stdio.h declara funciones de entrada y salida."
  },
  {
    "question": "¿Cómo se compara la igualdad en C?",
    "options": [
      "=",
      "<-",
      "===",
      "=="
    ],
    "correct": 3,
    "feedback": "= asigna; == compara."
  },
  {
    "question": "¿Qué produce 9 / 2 en C si ambos operandos son int?",
    "options": [
      "4",
      "4.5",
      "5",
      "Un texto"
    ],
    "correct": 0,
    "feedback": "Es división entera, con truncamiento hacia cero."
  },
  {
    "question": "¿Cómo obtienes 4.5 en esa división de C?",
    "options": [
      "9 % 2",
      "9.0 / 2",
      "9 ^ 2",
      "9 DIV 2"
    ],
    "correct": 1,
    "feedback": "Un operando real permite división de punto flotante."
  },
  {
    "question": "¿Qué operador de C obtiene un resto entero?",
    "options": [
      "/",
      "**",
      "%",
      "^"
    ],
    "correct": 2,
    "feedback": "El operador % obtiene el resto."
  },
  {
    "question": "¿Qué representa ^ en C?",
    "options": [
      "Potencia",
      "División",
      "Asignación",
      "XOR bit a bit"
    ],
    "correct": 3,
    "feedback": "No debe traducirse la potencia del pseudocódigo como ^ en C."
  },
  {
    "question": "¿Qué hace un compilador?",
    "options": [
      "Traduce código fuente",
      "Diseña el algoritmo por ti",
      "Sustituye las pruebas",
      "Corrige todos los fallos lógicos"
    ],
    "correct": 0,
    "feedback": "Compilar no garantiza que el comportamiento sea el esperado."
  },
  {
    "question": "¿Qué debes comprobar al usar scanf?",
    "options": [
      "El color del editor",
      "Cuántas conversiones se completaron",
      "Solo el nombre de la variable",
      "La hora"
    ],
    "correct": 1,
    "feedback": "No debes utilizar un dato cuya lectura haya fallado."
  },
  {
    "question": "¿Qué delimita un bloque en Python?",
    "options": [
      "Punto y coma obligatorio",
      "Llaves obligatorias",
      "La sangría",
      "El nombre del archivo"
    ],
    "correct": 2,
    "feedback": "La sangría coherente forma parte de la sintaxis."
  },
  {
    "question": "¿Qué recorre range(1, 6)?",
    "options": [
      "0 a 6",
      "1 a 6",
      "0 a 5",
      "1 a 5"
    ],
    "correct": 3,
    "feedback": "El límite final está excluido."
  },
  {
    "question": "¿Cuál es un texto en Python?",
    "options": [
      "\"Ana\"",
      "25",
      "True",
      "3.5"
    ],
    "correct": 0,
    "feedback": "Las comillas delimitan una cadena."
  },
  {
    "question": "¿Qué diferencia hay entre mostrar y devolver?",
    "options": [
      "Son siempre lo mismo",
      "Mostrar escribe una salida; devolver entrega un resultado a quien llama",
      "Devolver siempre imprime",
      "Mostrar termina siempre el programa"
    ],
    "correct": 1,
    "feedback": "print/printf y return tienen funciones distintas."
  },
  {
    "question": "¿Para qué sirve una prueba de frontera?",
    "options": [
      "Para borrar datos",
      "Para ocultar errores",
      "Para comprobar valores junto a un límite",
      "Para cambiar de lenguaje"
    ],
    "correct": 2,
    "feedback": "99, 100 y 101 comprueban un umbral de 100."
  },
  {
    "question": "Antes de reiniciar un servicio, ¿qué conviene documentar?",
    "options": [
      "Solo su nombre",
      "Solo la marca del equipo",
      "Solo la contraseña",
      "Dependencias, autorización y recuperación"
    ],
    "correct": 3,
    "feedback": "El reinicio puede afectar a otros servicios y usuarios."
  },
  {
    "question": "¿Qué aporta una interfaz de componente?",
    "options": [
      "Un contrato de entradas y salidas",
      "Una garantía de ausencia de errores",
      "Un nuevo teclado",
      "La eliminación de las pruebas"
    ],
    "correct": 0,
    "feedback": "Permite utilizar e integrar el componente con responsabilidades claras."
  },
  {
    "question": "¿Qué comprueba la verificación tras un despliegue?",
    "options": [
      "Solo que existe un archivo",
      "Que el componente funciona según los criterios previstos",
      "Solo el tamaño del icono",
      "Que nunca habrá incidencias"
    ],
    "correct": 1,
    "feedback": "Instalar no basta: hay que comprobar el funcionamiento."
  }
];
