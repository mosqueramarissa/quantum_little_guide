# Fundamentos de la Corrección de Errores Cuánticos

## Reconstrucción Didáctica de la Tesis Doctoral de Daniel Gottesman (1997)

### Capítulo 5: Computación Cuántica Tolerante a Fallas (*Fault-Tolerant Quantum Computation*)

> **Resumen:** En este quinto y último capítulo culminamos la reconstrucción de los fundamentos de la tesis doctoral de Daniel Gottesman abordando la pregunta definitiva de la ingeniería cuántica: *¿cómo podemos realizar cálculos arbitrarios sobre información codificada cuando las propias compuertas lógicas, las preparaciones de estado y las mediciones de síndrome son ruidosas y cometen errores?* A lo largo del texto se define con rigor el criterio de **tolerancia a fallas** (*fault tolerance*), se demuestra por qué los circuitos convencionales de extracción de síndromes fallan ante errores propagados (*hook errors*), se introduce el concepto de **compuertas transversales** (*transversal gates*) aplicándolo paso a paso al código de Steane $\llbracket 7, 1, 3 \rrbracket$ y al código de cinco qubits $\llbracket 5, 1, 3 \rrbracket$, y se explica cómo superar el límite impuesto por el **Teorema de Eastin-Knill** mediante la inyección de estados auxiliares (*magic state injection* y *gate teleportation*) para implementar compuertas no-Clifford (como $T$ y $\text{Toffoli}$). Finalmente, se presenta la intuición matemática del **Teorema del Umbral** (*Threshold Theorem*) y su relación directa con la arquitectura física de los procesadores cuánticos modernos.

## De la Memoria Cuántica al Cómputo Tolerante a Fallas

En los Capítulos 2, 3 y 4 asumimos implícitamente un escenario idealizado: codificábamos un estado $|\overline{\psi}\rangle \in V_{\mathcal{S}}$, esperábamos a que ocurriera un error de canal $E$, y luego ejecutábamos un circuito de extracción de síndromes y corrección **libre de errores** para restaurar el estado.

Sin embargo, en un procesador cuántico real, **los circuitos de corrección de errores y las compuertas que procesan los datos están construidos exactamente con los mismos qubits y compuertas físicas ruidosas**. Si el propio circuito encargado de detectar y corregir errores introduce más fallas de las que elimina, o si al aplicar una compuerta lógica $\overline{U}$ sobre los qubits codificados un solo error físico se multiplica en varios errores simultáneos, el código colapsa por completo.

### El Principio Fundamental de la Tolerancia a Fallas

Daniel Gottesman (1997), y en su artículo fundacional sobre computación tolerante a fallas (1998), establece una definición operativa precisa de lo que significa que un procedimiento sea **tolerante a fallas** (*fault-tolerant*):

> **Definición (Procedimiento Tolerante a Fallas para Distancia** $d = 3$**):** Un circuito o gadget que implementa una operación lógica (como una compuerta, una preparación de estado o una extracción de síndrome) sobre bloques de código de distancia $d = 3$ ($t = 1$) es *tolerante a fallas* si **la ocurrencia de una falla física en una única ubicación** (*single-location fault*, ya sea en una compuerta, un paso de inactividad, una preparación o una medición) **produce como máximo un único error de qubit dentro de cada bloque de código al finalizar el procedimiento**.

Observa la potencia de esta regla:

* Si entra un bloque limpio ($0$ errores) y ocurre $1$ falla interna durante la compuerta lógica, el bloque sale con a lo sumo $1$ error, el cual será limpiado sin problemas en el siguiente ciclo de corrección de errores.

* Si entra un bloque que ya traía $1$ error previo y la compuerta lógica funciona sin fallas ($0$ fallas internas), la compuerta **no debe multiplicar** ese error preexistente en $2$ o más errores dentro del mismo bloque.

## Compuertas Transversales (*Transversal Gates*): La Barrera contra la Propagación

¿Cómo podemos diseñar una compuerta lógica $\overline{U}$ sobre $n$ qubits físicos de modo que sea físicamente imposible que un error en el qubit $j$ se propague al qubit $l$ ($l \neq j$) dentro del mismo bloque?

La respuesta es la **transversalidad** (*transversality*) (Gottesman, 1997, 1998).

### Definición Formal de Operación Transversal

Una compuerta lógica $\overline{U}$ se denomina **transversal** si puede ejecutarse aplicando compuertas físicas independientes qubit por qubit:

1. **Para compuertas de un solo qubit lógico:** Se aplica un producto tensorial de compuertas locales de un solo qubit sobre cada uno de los $n$ qubits físicos del bloque:

   $$
   \overline{U} = U_1 \otimes U_2 \otimes \dots \otimes U_n.
   $$

   Como no hay ninguna compuerta de dos qubits conectando distintos qubits dentro del bloque, **la propagación de errores entre qubits del mismo bloque es estrictamente cero**.

2. **Para compuertas entre dos qubits lógicos (Bloque A y Bloque B):** Se aplican $n$ compuertas de dos qubits en paralelo, conectando exclusivamente el $j$-ésimo qubit físico del Bloque A con el $j$-ésimo qubit físico del Bloque B para cada $j \in \{1, \dots, n\}$:

   $$
   \overline{U}_{AB} = \bigotimes_{j=1}^{n} U_{(A_j, B_j)}.
   $$

   Si ocurre una falla en la compuerta que une el qubit $3$ del Bloque A con el qubit $3$ del Bloque B, ambos bloques reciben a lo sumo **un único error** (en su posición $3$). El error jamás salta hacia las posiciones $1, 2, 4, \dots, n$.

### Verificación Algebraica: ¿Cuándo una Compuerta Transversal Preserva el Código?

Para que un operador transversal $U_{\text{trans}}$ implemente una operación lógica válida sobre nuestro código estabilizador $\mathcal{S}$, debe cumplir dos requisitos algebraicos (Capítulo 4):

1. **Preservar el espacio del código (**$V_{\mathcal{S}}$**):** Debe mapear el grupo estabilizador en sí mismo bajo conjugación:

   $$
   U_{\text{trans}} \, \mathcal{S} \, U_{\text{trans}}^\dagger = \mathcal{S}.
   $$

   *(Es decir, para cada generador* $g_i \in \mathcal{S}$*, el operador transformado* $U_{\text{trans}} g_i U_{\text{trans}}^\dagger$ *debe seguir perteneciendo a* $\mathcal{S}$*)*.

2. **Inducir la transformación lógica deseada sobre** $\overline{\sigma}_x$ **y** $\overline{\sigma}_z$**:** Por ejemplo, para implementar una compuerta Hadamard lógica $\overline{H}$, debe intercambiar $\overline{\sigma}_x \leftrightarrow \overline{\sigma}_z$ (módulo elementos de $\mathcal{S}$).

### Ejemplo 1: Transversalidad en el Código de Steane $\llbracket 7, 1, 3 \rrbracket$

El código CSS de Steane $\llbracket 7, 1, 3 \rrbracket$ (estudiado en el Capítulo 3) posee una simetría extraordinaria porque sus generadores tipo $\sigma_x$ y tipo $\sigma_z$ tienen exactamente el mismo soporte (las filas de la matriz de Hamming $[7, 4, 3]$):

$$
\begin{align*}
g_1 &= \sigma_{x1} \sigma_{x3} \sigma_{x5} \sigma_{x7}, & g_4 &= \sigma_{z1} \sigma_{z3} \sigma_{z5} \sigma_{z7}, \\
g_2 &= \sigma_{x2} \sigma_{x3} \sigma_{x6} \sigma_{x7}, & g_5 &= \sigma_{z2} \sigma_{z3} \sigma_{z6} \sigma_{z7}, \\
g_3 &= \sigma_{x4} \sigma_{x5} \sigma_{x6} \sigma_{x7}, & g_6 &= \sigma_{z4} \sigma_{z5} \sigma_{z6} \sigma_{z7}.
\end{align*}
$$

Comprobemos qué ocurre cuando aplicamos una compuerta Hadamard a cada uno de los 7 qubits: $H^{\otimes 7} = H_1 \otimes H_2 \otimes H_3 \otimes H_4 \otimes H_5 \otimes H_6 \otimes H_7$:

* Recordando que $H \sigma_x H^\dagger = \sigma_z$ y $H \sigma_z H^\dagger = \sigma_x$, al conjugar el primer generador obtenemos:

  $$
  H^{\otimes 7} g_1 (H^{\otimes 7})^\dagger = H^{\otimes 7} (\sigma_{x1} \sigma_{x3} \sigma_{x5} \sigma_{x7}) (H^{\otimes 7})^\dagger = \sigma_{z1} \sigma_{z3} \sigma_{z5} \sigma_{z7} = g_4 \in \mathcal{S}.
  $$

* Del mismo modo, $g_2 \leftrightarrow g_5$ y $g_3 \leftrightarrow g_6$. El conjunto completo de generadores permanece invariante.

* Sobre los operadores lógicos $\overline{\sigma}_x = \sigma_x^{\otimes 7}$ y $\overline{\sigma}_z = \sigma_z^{\otimes 7}$:

  $$
  \begin{align*}
  H^{\otimes 7} \overline{\sigma}_x (H^{\otimes 7})^\dagger &= \sigma_z^{\otimes 7} = \overline{\sigma}_z, \\
  H^{\otimes 7} \overline{\sigma}_z (H^{\otimes 7})^\dagger &= \sigma_x^{\otimes 7} = \overline{\sigma}_x.
  \end{align*}
  $$

  ¡Por lo tanto, $\overline{H} = H^{\otimes 7}$ es **exactamente transversal** en el código de Steane!

De forma análoga, en el código de Steane son transversales **todas las compuertas del Grupo de Clifford**:

* $\overline{\sigma}_x = \sigma_x^{\otimes 7}$ y $\overline{\sigma}_z = \sigma_z^{\otimes 7}$

* $\overline{H} = H^{\otimes 7}$

* $\overline{S} = (S^\dagger)^{\otimes 7}$ *(porque cada generador tiene peso* $4$*, y* $(S^\dagger \sigma_x S)^{\otimes 4} = (-\sigma_y)^{\otimes 4} = (-1)^4 \sigma_y^{\otimes 4} = +\sigma_y^{\otimes 4}$*, manteniendo el signo positivo)*

* $\overline{\text{CNOT}}_{A \to B} = \bigotimes_{j=1}^{7} \text{CNOT}_{A_j \to B_j}$ *(válido en todo código CSS porque las filas de* $H_X$ *y* $H_Z$ *se suman módulo 2 sobre cada bloque sin mezclar* $\sigma_x$ *con* $\sigma_z$*)*.

### Ejemplo 2: El Código de Cinco Qubits $\llbracket 5, 1, 3 \rrbracket$

En el código $\llbracket 5, 1, 3 \rrbracket$, los generadores mezclan $\sigma_x$ y $\sigma_z$ (por ejemplo, $M_1 = \sigma_{x1} \sigma_{z2} \sigma_{z3} \sigma_{x4}$). Si aplicamos $H^{\otimes 5}$, $M_1$ se transforma en $\sigma_{z1} \sigma_{x2} \sigma_{x3} \sigma_{z4}$, que **no pertenece** a $\mathcal{S}$. Por ello, $H^{\otimes 5}$ no es transversal por sí sola.

Sin embargo, Gottesman (1997) demuestra que si definimos la rotación cíclica de Pauli $K = S H = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ i & -i \end{pmatrix}$ (que permuta cíclicamente $\sigma_x \mapsto \sigma_y \mapsto \sigma_z \mapsto \sigma_x$), entonces el operador transversal $K^{\otimes 5}$ sí preserva el estabilizador de 5 qubits e implementa una compuerta lógica de Clifford de orden 3. Además, cualquier código estabilizador admite la compuerta $\overline{\text{CNOT}}$ transversal entre tres bloques auxiliares preparables (usando la identidad de circuito de Gottesman para códigos no-CSS).

## El Muro de la Universalidad y el Teorema de Eastin-Knill

Hemos visto que el código de Steane permite ejecutar $\overline{H}$, $\overline{S}$ y $\overline{\text{CNOT}}$ de manera transversal. ¿Significa esto que ya podemos ejecutar cualquier algoritmo cuántico (como el algoritmo de factorización de Shor) usando solo compuertas transversales?

**La respuesta es no.** Por el **Teorema de Gottesman-Knill** (Gottesman, 1999), cualquier circuito compuesto exclusivamente por preparaciones en $|0\rangle$, compuertas del Grupo de Clifford ($H, S, \text{CNOT}$) y mediciones en la base de Pauli puede simularse eficientemente en una computadora clásica en tiempo polinomial. Para alcanzar la **computación cuántica universal**, necesitamos añadir al menos una compuerta fuera del Grupo de Clifford, típicamente la compuerta de fase $\pi/8$ (compuerta $T$) o la compuerta controlada-controlada-NOT ($\text{Toffoli}$):

$$
\begin{align*}
T &= \begin{pmatrix} 1 & 0 \\ 0 & e^{i\pi/4} \end{pmatrix}, \\
\text{Toffoli}|a, b, c\rangle &= |a, b, c \oplus (a \cdot b)\rangle.
\end{align*}
$$

Si intentamos aplicar $T^{\otimes 7}$ sobre el código de Steane, el generador $\sigma_x^{\otimes 4}$ se transforma en $(T \sigma_x T^\dagger)^{\otimes 4} = \left(\frac{\sigma_x + \sigma_y}{\sqrt{2}}\right)^{\otimes 4}$, lo cual saca al estado del espacio del código $V_{\mathcal{S}}$ y destruye la protección.

De hecho, este obstáculo es una ley fundamental de la naturaleza formalizada posteriormente en el **Teorema de Eastin-Knill** (Eastin y Knill, 2009): **ningún código corrector de errores cuánticos capaz de detectar errores locales arbitrarios puede implementar un conjunto universal de compuertas lógicas mediante operaciones puramente transversales**.

## La Solución de Gottesman: Teletransportación de Compuertas (*Gate Teleportation*)

Para sortear esta barrera sin perder la tolerancia a fallas, Gottesman (1997), junto con Chuang (Gottesman y Chuang, 1999), introdujo una de las ideas más brillantes de la computación cuántica: **transferir la complejidad de la compuerta no-Clifford desde los datos hacia un estado auxiliar preparado fuera de línea (*offline*), y luego inyectar esa compuerta usando únicamente operaciones de Clifford transversales y mediciones**.

### Inyección de la Compuerta $T$ mediante Estados Mágicos (*Magic States*)

Veamos paso a paso cómo ejecutar la compuerta lógica $\overline{T}$ sobre un qubit de datos codificado $|\overline{\psi}\rangle = \alpha|\overline{0}\rangle + \beta|\overline{1}\rangle$ utilizando un estado auxiliar conocido como **estado mágico** (*magic state*):

$$
|\overline{A}\rangle = \overline{T}|\overline{+}\rangle = \frac{1}{\sqrt{2}}\left( |\overline{0}\rangle + e^{i\pi/4}|\overline{1}\rangle \right).
$$

Supongamos que ya hemos preparado y verificado tolerante a fallas el bloque auxiliar $|\overline{A}\rangle$ (mediante protocolos de destilación de estados mágicos; Bravyi y Kitaev, 2005). Ejecutamos el siguiente circuito:

1. **Estado inicial de los dos bloques lógicos (Datos $\otimes$ Auxiliar):**

   $$
   |\Psi_0\rangle = \left(\alpha|\overline{0}\rangle_D + \beta|\overline{1}\rangle_D\right) \otimes \frac{1}{\sqrt{2}}\left(|\overline{0}\rangle_A + e^{i\pi/4}|\overline{1}\rangle_A\right).
   $$

   Expandiendo el producto tensorial:

   $$
   |\Psi_0\rangle = \frac{1}{\sqrt{2}}\left( \alpha|\overline{0}\overline{0}\rangle + \alpha e^{i\pi/4}|\overline{0}\overline{1}\rangle + \beta|\overline{1}\overline{0}\rangle + \beta e^{i\pi/4}|\overline{1}\overline{1}\rangle \right).
   $$

2. **Aplicamos una** $\overline{\text{CNOT}}_{D \to A}$ **transversal** (control en Datos $D$, target en Auxiliar $A$):
   La compuerta voltea el segundo registro cuando el primer registro es $|\overline{1}\rangle$:

   $$
   |\Psi_1\rangle = \frac{1}{\sqrt{2}}\left( \alpha|\overline{0}\overline{0}\rangle + \alpha e^{i\pi/4}|\overline{0}\overline{1}\rangle + \beta|\overline{1}\overline{1}\rangle + \beta e^{i\pi/4}|\overline{1}\overline{0}\rangle \right).
   $$

   Reagrupemos los términos factorizando los estados del registro auxiliar $A$:

   $$
   |\Psi_1\rangle = \frac{1}{\sqrt{2}}\left( \alpha|\overline{0}\rangle_D + \beta e^{i\pi/4}|\overline{1}\rangle_D \right) \otimes |\overline{0}\rangle_A + \frac{1}{\sqrt{2}}\left( \alpha e^{i\pi/4}|\overline{0}\rangle_D + \beta|\overline{1}\rangle_D \right) \otimes |\overline{1}\rangle_A.
   $$

3. **Medición transversal del bloque Auxiliar** $A$ **en la base** $\overline{\sigma}_z$**:**
   Medimos individualmente los $n$ qubits físicos del bloque $A$ en la base computacional $\{0, 1\}$, corregimos clásicamente cualquier error individual mediante votación/paridad, y leemos el bit lógico $m \in \{0, 1\}$:

   * **Si** $m = 0$ **(probabilidad 50%):** El registro de datos $D$ colapsa exactamente a:

     $$
     \alpha|\overline{0}\rangle_D + \beta e^{i\pi/4}|\overline{1}\rangle_D = \overline{T}|\overline{\psi}\rangle_D.
     $$

     ¡Hemos aplicado $\overline{T}$ sin tocar jamás los datos con compuertas no-Clifford!

   * **Si** $m = 1$ **(probabilidad 50%):** El registro de datos $D$ colapsa a:

     $$
     \alpha e^{i\pi/4}|\overline{0}\rangle_D + \beta|\overline{1}\rangle_D = e^{i\pi/4}\left( \alpha|\overline{0}\rangle_D + \beta e^{-i\pi/4}|\overline{1}\rangle_D \right) = e^{i\pi/4}\overline{T}^\dagger|\overline{\psi}\rangle_D.
     $$

     Como $\overline{T} = \overline{S} \, \overline{T}^\dagger$ (puesto que $e^{i\pi/2} \cdot e^{-i\pi/4} = e^{i\pi/4}$), basta con aplicar una compuerta de fase $\overline{S}$ **que sí es transversal** para corregir el resultado y obtener $\overline{T}|\overline{\psi}\rangle_D$ (ignorando la fase global $e^{i\pi/4}$).

Gottesman (1997) desarrolla exactamente esta misma técnica para construir la compuerta lógica $\overline{\text{Toffoli}}$ usando un estado auxiliar de tres bloques lógicos $|\overline{\text{Tof}}\rangle = \frac{1}{2}\sum_{a,b \in \{0,1\}} |\overline{a}, \overline{b}, \overline{a \cdot b}\rangle$ y correcciones condicionales exclusivamente de Clifford.

## Extracción de Síndromes Tolerante a Fallas

Como vimos al final del Capítulo 4, el último eslabón para cerrar el ciclo de tolerancia a fallas es asegurar que la propia medición de los estabilizadores $g_1, \dots, g_{n-k}$ no propague errores de peso $\ge 2$ dentro del bloque de datos (*hook errors*).

Gottesman (1997) destaca dos soluciones clásicas para evitar que un error en un qubit ancilla se copie a múltiples qubits de datos:

1. **Ancillas de Shor (*Shor Ancilla States* / Estados Gato Verificados) (Shor, 1996):**
   En lugar de usar $1$ solo qubit ancilla para medir un estabilizador de peso $w$ (por ejemplo, $\sigma_{x1} \sigma_{x3} \sigma_{x5} \sigma_{x7}$, donde $w = 4$), preparamos un estado entrelazado de $w$ qubits ancilla conocido como **estado gato** (*cat state*):

   $$
   |\text{cat}_w\rangle = \frac{1}{\sqrt{2}}\left( |00\dots 0\rangle + |11\dots 1\rangle \right).
   $$

   * Antes de tocar los datos, realizamos una **verificación de paridad** entre los ancillas para descartar cualquier estado gato donde haya ocurrido un error $\sigma_x$ múltiple durante su preparación.

   * Luego, ejecutamos $w$ compuertas $\text{CNOT}$ **transversales** (el $j$-ésimo qubit del estado gato interactúa únicamente con el $j$-ésimo qubit del soporte del estabilizador).

   * Como cada ancilla toca un solo qubit de datos, **un error en cualquier ancilla contamina a lo sumo un único qubit de datos**.

   * Finalmente, medimos los $w$ ancillas individualmente en la base $\sigma_x$ ($\{ |+\rangle, |-\rangle \}$) y multiplicamos sus signos (paridad clásica) para obtener el síndrome sin haber creado nunca un cuello de botella de propagación.

2. **Extracción mediante Teletransportación de Steane y Knill:**
   Para códigos CSS, Andrew Steane (1997) demostró que podemos preparar un bloque auxiliar completo en $|\overline{+}\rangle$ (o $|\overline{0}\rangle$), acoplarlo transversalmente con $\overline{\text{CNOT}}$ al bloque de datos, y medir transversalmente el bloque auxiliar, extrayendo todos los síndromes $\sigma_x$ (o $\sigma_z$) de un solo golpe sin ningún *hook error*.

## El Teorema del Umbral (*Threshold Theorem*) y Conexión con la Arquitectura

Gottesman (1997), en un resultado desarrollado en profundidad por Aharonov y Ben-Or (1997), Kitaev (1997) y Preskill, reúne toda la maquinaria anterior en el resultado más importante de la computación cuántica física: el **Teorema del Umbral** (*Accuracy Threshold Theorem*).

### Concatenación y Supresión Doblemente Exponencial del Error

Supongamos que la probabilidad de que ocurra una falla física por compuerta o paso de tiempo en nuestro hardware es $p$.

* Si ejecutamos un circuito tolerante a fallas sobre un código de distancia $d = 3$ (que corrige $t = 1$ error), la única forma de que ocurra un **error lógico** es que fallen **al menos dos ubicaciones independientes** dentro del mismo bloque extendido.

* Si hay $C$ pares posibles de ubicaciones críticas dentro del gadget tolerante a fallas, la probabilidad de falla lógica tras un ciclo completo es aproximadamente:

  $$
  p_{\text{lógico}}^{(1)} \approx C p^2.
  $$

* Observa la desigualdad crítica: si $C p^2 < p$, es decir, si la tasa de error físico de nuestro hardware está por debajo de un **umbral crítico** (*error threshold*):

  $$
  p < p_{\text{th}} \approx \frac{1}{C},
  $$

  entonces **el qubit lógico codificado es más confiable que un qubit físico sin codificar**.

* Si ahora tomamos cada uno de los $n$ qubits de nuestro código y volvemos a codificarlos usando otro nivel del mismo código (**concatenación de códigos**, *code concatenation*), tras $L$ niveles de concatenación la tasa de error lógico cae de manera **doblemente exponencial**:

  $$
  p_{\text{lógico}}^{(L)} \approx \frac{(C p)^{2^L}}{C}.
  $$

  Esto demuestra matemáticamente que, siempre que $p < p_{\text{th}}$, es posible ejecutar algoritmos cuánticos arbitrariamente largos con una probabilidad de error tan cercana a cero como se desee usando una sobrecarga polilogarítmica de recursos.

### Puente hacia el Diseño de Códigos qLDPC Modernos y Grafos de Hardware

La teoría establecida por Gottesman (1997) sienta las bases directas de los desafíos actuales en arquitectura cuántica:

1. **El costo de los códigos concatenados y de superficie:** Aunque los códigos de superficie tienen un umbral alto ($p_{\text{th}} \approx 1\%$), codifican apenas $k = 1$ qubit lógico por bloque ($k/n \to 0$), exigiendo miles de qubits físicos por cada qubit lógico útil.

2. **La promesa de los códigos qLDPC:** Como estudiaste en la bibliografía de Tillich y Zémor (2014) y Breuckmann y Eberhardt (2021), los códigos cuánticos de comprobación de paridad de baja densidad (*qLDPC*) alcanzan una **tasa de codificación constante** ($k/n = \Theta(1)$) manteniendo el peso de cada estabilizador acotado por una constante.

3. **El compromiso físico del hardware (*Hardware-Aware Trade-off*):** Sin embargo, tal como demostramos en los Capítulos 4 y 5, las propiedades matemáticas de un código ($n, k, d$) no garantizan por sí solas su rendimiento físico. Si las interacciones del Grafo de Tanner de un código qLDPC exigen insertar numerosas compuertas $\text{SWAP}$ en una topología física restringida (como una cuadrícula 2D o *heavy-hex*), tanto la constante combinatoria $C$ de pares de fallas como la profundidad del circuito aumentan, degradando el umbral efectivo $p_{\text{th}}$ y favoreciendo los errores correlacionados. Comprender y optimizar este equilibrio entre conectividad del código, enrutamiento en el hardware y propagación de errores a nivel de circuito es precisamente la frontera actual de la investigación en corrección de errores cuánticos.

## Referencias Bibliográficas

1. **D. Gottesman**, *Stabilizer Codes and Quantum Error Correction*, Tesis doctoral, California Institute of Technology (Caltech), 1997. Disponible en: <https://arxiv.org/abs/quant-ph/9705052>.

2. **P. W. Shor**, "Fault-tolerant quantum computation", en *Proceedings of the 37th Annual Symposium on Foundations of Computer Science (FOCS)*, IEEE, pp. 56–65, 1996.

3. **D. Gottesman**, "Theory of fault-tolerant quantum computation", *Physical Review A*, vol. 57, núm. 1, pp. 127–137, 1998.

4. **D. Gottesman**, "The Heisenberg representation of quantum computers", en *Group22: Proceedings of the XXII International Colloquium on Group Theoretical Methods in Physics*, International Press, pp. 32–43, 1999.

5. **B. Eastin y E. Knill**, "Restrictions on transversal encoded quantum gate sets", *Physical Review Letters*, vol. 102, núm. 11, 110502, 2009.

6. **D. Gottesman e I. L. Chuang**, "Demonstrating the viability of universal quantum computation using teleportation and single-qubit operations", *Nature*, vol. 402, pp. 390–393, 1999.

7. **S. Bravyi y A. Kitaev**, "Universal quantum computation with ideal Clifford gates and noisy ancillas", *Physical Review A*, vol. 71, núm. 2, 022316, 2005.

8. **A. M. Steane**, "Active stabilization, quantum computation, and quantum state synthesis", *Physical Review Letters*, vol. 78, núm. 11, pp. 2252–2255, 1997.

9. **D. Aharonov y M. Ben-Or**, "Fault-tolerant quantum computation with constant error", en *Proceedings of the 29th Annual ACM Symposium on Theory of Computing (STOC)*, pp. 176–188, 1997.

10. **A. Y. Kitaev**, "Quantum computations: algorithms and error correction", *Russian Mathematical Surveys*, vol. 52, núm. 6, pp. 1191–1249, 1997.

11. **J. Preskill**, *Lecture Notes for Ph219: Quantum Computation*, California Institute of Technology (Caltech).

12. **J.-P. Tillich y G. Zémor**, "Quantum LDPC codes with positive rate and minimum distance proportional to the square root of the blocklength", *IEEE Transactions on Information Theory*, vol. 60, núm. 2, pp. 1193–1202, 2014.

13. **N. P. Breuckmann y J. N. Eberhardt**, "Quantum low-density parity-check codes", *PRX Quantum*, vol. 2, núm. 4, 040101, 2021.
