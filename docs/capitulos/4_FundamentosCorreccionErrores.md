# Fundamentos de la Corrección de Errores Cuánticos

## Reconstrucción Didáctica de la Tesis Doctoral de Daniel Gottesman (1997)

### Capítulo 4: Circuitos de Codificación y Recuperación (*Encoding and Recovery Circuits*)

> **Resumen:** En este cuarto capítulo damos el salto de las matrices algebraicas abstractas (Capítulos 2 y 3) a la **implementación física mediante circuitos cuánticos**. Hasta ahora sabemos qué operadores definen un código estabilizador $\llbracket n, k, d \rrbracket$ y qué vector corresponde a $\vert{}\overline{0}\rangle$, pero un procesador cuántico no ejecuta ecuaciones en papel: ejecuta secuencias de compuertas lógicas elementales (como Hadamard $H$, Fase $S$ y $\text{CNOT}$) y mediciones proyectivas. A lo largo de este capítulo aprenderemos cómo evolucionan los operadores estabilizadores bajo compuertas unitarias mediante conjugación ($U M U^\dagger$), cómo sintetizar sistemáticamente un **circuito de codificación** (*encoding circuit*) a partir de la forma estándar de la matriz de paridad, cómo construir **circuitos de extracción de síndromes** (*syndrome measurement circuits*) empleando qubits auxiliares (*ancilla qubits*) sin destruir la superposición lógica, y cómo analizar paso a paso la **propagación de errores** (*error propagation*) a través de compuertas de dos qubits.

## 1. Evolución de Operadores bajo Compuertas Cuánticas: El Imagen de Heisenberg

Cuando aplicamos una compuerta unitaria $U$ sobre un estado cuántico $\vert{}\psi\rangle$, el nuevo estado es:

$$
\vert{}\psi'\rangle = U\vert{}\psi\rangle.
$$

Supongamos que el estado original $\vert{}\psi\rangle$ era estabilizado por un operador de Pauli $M \in \mathcal{S}$, es decir, $M\vert{}\psi\rangle = \vert{}\psi\rangle$. ¿Qué operador estabiliza ahora al nuevo estado $\vert{}\psi'\rangle = U\vert{}\psi\rangle$?

Para averiguarlo, insertamos la identidad $I = U^\dagger U$ (recordando que toda compuerta cuántica es unitaria, por lo que $U^\dagger U = I$ y $U^{-1} = U^\dagger$):

$$
\vert{}\psi'\rangle = U\vert{}\psi\rangle = U (M\vert{}\psi\rangle) = U M (U^\dagger U)\vert{}\psi\rangle = (U M U^\dagger) (U\vert{}\psi\rangle) = (U M U^\dagger)\vert{}\psi'\rangle.
$$

¡Observa este resultado fundamental de la Sección 4.1 de Gottesman \[1\]!

> **Regla de Oro de la Evolución Estabilizadora:** Si un estado $\vert{}\psi\rangle$ es estabilizado por el operador $M$, entonces después de aplicar una compuerta unitaria $U$, el estado transformado $U\vert{}\psi\rangle$ es estabilizado por el operador conjugado:
> 
> $$
> M' = U M U^\dagger.
> $$

De manera idéntica, si ocurre un error de Pauli $E$ **antes** de la compuerta $U$, el estado resultante es $U E \vert{}\psi\rangle = (U E U^\dagger)(U\vert{}\psi\rangle)$. Esto significa que un error $E$ que ocurre antes de la compuerta $U$ equivale exactamente a aplicar la compuerta ideal $U$ seguida de un error propagado $E' = U E U^\dagger$.

### 1.1 El Grupo de Clifford (*Clifford Group*)

No todas las compuertas unitarias $U$ transforman operadores de Pauli en otros operadores de Pauli. Al subconjunto especial de compuertas unitarias que mapean el grupo de Pauli $\mathcal{P}_n$ en sí mismo bajo conjugación se le denomina el **normalizador de** $\mathcal{P}_n$, conocido universalmente como el **Grupo de Clifford** (*Clifford group*) $\mathcal{C}_n$:

$$
\mathcal{C}_n = \left\{ U \in U(2^n) \;\middle\vert{}\; U P U^\dagger \in \mathcal{P}_n \quad \forall P \in \mathcal{P}_n \right\}.
$$

El grupo de Clifford está generado por apenas tres compuertas elementales:

1. **La compuerta Hadamard (**$H$**):**
   

   $$
   H = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}.
   $$

   
   Calculemos a mano su conjugación sobre $X$ y $Z$:
   * $H X H^\dagger = X_{\text{nuevo}} = Z$ *(convierte errores* $X$ *en errores* $Z$*).*
   * $H Z H^\dagger = X$ *(convierte errores* $Z$ *en errores* $X$*).*
   * $H Y H^\dagger = -Y$.

2. **La compuerta de Fase (**$S$**, también escrita** $P$**):**
   

   $$
   S = \begin{pmatrix} 1 & 0 \\ 0 & i \end{pmatrix}.
   $$

   
   Bajo conjugación:
   * $S X S^\dagger = Y$.
   * $S Z S^\dagger = Z$.
   * $S Y S^\dagger = -X$.

3. **La compuerta Controlled-NOT (**$\text{CNOT}_{c \to t}$**):**
   Actúa sobre dos qubits: un qubit de **control** ($c$) y un qubit **objetivo** (*target*, $t$), realizando la operación $\vert{}a, b\rangle \mapsto \vert{}a, a \oplus b\rangle$.

### 1.2 Reglas de Conjugación de la Compuerta $\text{CNOT}$ (¡Crucial para Circuitos!)

Esta tabla de cuatro reglas es probablemente la herramienta operativa más utilizada en toda la tesis de Gottesman \[1\] y en la simulación de circuitos estabilizadores (el teorema de Gottesman-Knill \[2\]). Si el primer qubit es el **control** y el segundo es el **target** ($\text{CNOT}_{1 \to 2}$):

| Operador antes de $\text{CNOT}_{1 \to 2}$ | Operador después ($\text{CNOT} \cdot P \cdot \text{CNOT}^\dagger$) | Interpretación Física | 
| ----- | ----- | ----- | 
| $X \otimes I$ ($X$ en control) | $X \otimes X$ | **Un error** $X$ **en el control se propaga hacia el target.** | 
| $I \otimes X$ ($X$ en target) | $I \otimes X$ | Un error $X$ en el target no afecta al control. | 
| $Z \otimes I$ ($Z$ en control) | $Z \otimes I$ | Un error $Z$ en el control no afecta al target. | 
| $I \otimes Z$ ($Z$ en target) | $Z \otimes Z$ | **Un error** $Z$ **en el target retrocede (*phase kickback*) hacia el control.** | 

> **Advertencia de estudio:** Observa cuidadosamente las direcciones de propagación en la tabla anterior:
> * Los errores tipo **$X$ (bit-flips)** viajan **hacia adelante** (del control hacia el target).
> * Los errores tipo **$Z$ (phase-flips)** viajan **hacia atrás** (del target hacia el control).
> Esta asimetría es la causa directa de los llamados *hook errors* en los circuitos de extracción de síndromes.

#### Demostración rápida a mano de la regla $X \otimes I \mapsto X \otimes X$

Veamos cómo actúa $\text{CNOT}_{1 \to 2} (X \otimes I)$ sobre un estado base arbitrario $\vert{}a, b\rangle$ (con $a, b \in \{0, 1\}$):

1. Primero actúa $X \otimes I$: convierte $\vert{}a, b\rangle$ en $\vert{}a \oplus 1, b\rangle$.

2. Luego actúa $\text{CNOT}_{1 \to 2}$: suma el nuevo primer qubit ($a \oplus 1$) al segundo qubit ($b$), dando:
   

   $$
   \vert{}a \oplus 1, \; b \oplus a \oplus 1\rangle.
   $$

3. Ahora comparemos aplicando $(X \otimes X) \text{CNOT}_{1 \to 2}$ sobre el mismo estado $\vert{}a, b\rangle$:
   * Primero $\text{CNOT}_{1 \to 2}$ da $\vert{}a, a \oplus b\rangle$.
   * Luego $X \otimes X$ voltea ambos bits, dando $\vert{}a \oplus 1, \; a \oplus b \oplus 1\rangle$.

Como ambos resultados son idénticos para todo $\vert{}a, b\rangle$, concluimos que $\text{CNOT}_{1 \to 2} (X \otimes I) = (X \otimes X) \text{CNOT}_{1 \to 2}$, y multiplicando a la derecha por $\text{CNOT}_{1 \to 2}^\dagger$ obtenemos:

$$
\text{CNOT}_{1 \to 2} (X \otimes I) \text{CNOT}_{1 \to 2}^\dagger = X \otimes X.
$$

## 2. Circuitos de Codificación (*Encoding Circuits*)

En el Capítulo 3 vimos cómo escribir matemáticamente $\vert{}\overline{0}\rangle$ y $\vert{}\overline{1}\rangle$ como sumas de kets. Ahora bien, en un laboratorio, nuestro sistema comienza con:

* $k$ qubits que contienen el estado de datos desconocido $\vert{}\psi\rangle = \alpha\vert{}0\rangle + \beta\vert{}1\rangle$ (supongamos $k = 1$), y

* $n - k$ qubits auxiliares inicializados todos en el estado base $\vert{}0\rangle$.

El estado inicial completo del registro de $n$ qubits es:

$$
\vert{}\Psi_{\text{inicial}}\rangle = \vert{}0\rangle^{\otimes (n-k)} \otimes \vert{}\psi\rangle.
$$

Un **circuito de codificación** (*encoding circuit*) es una secuencia de compuertas de Clifford $U_{\text{enc}}$ que transforma este estado inicial separable en el estado lógico codificado $\vert{}\overline{\psi}\rangle = \alpha\vert{}\overline{0}\rangle + \beta\vert{}\overline{1}\rangle \in V_{\mathcal{S}}$.

### 2.1 El Algoritmo de Gottesman en la Matriz Simpléctica

¿Cuál es el estabilizador del estado inicial $\vert{}0\rangle^{\otimes (n-k)} \otimes \vert{}\psi\rangle$?
Como los primeros $n - k$ qubits están fijados en $\vert{}0\rangle$, cada uno de ellos es estabilizado por su respectiva matriz $Z_i$ (puesto que $Z\vert{}0\rangle = +\vert{}0\rangle$). Por lo tanto, el estabilizador inicial es trivial:

$$
\mathcal{S}_{\text{inicial}} = \langle Z_1, Z_2, \dots, Z_{n-k} \rangle,
$$

cuya matriz de comprobación simpléctica $H_{\text{inicial}} = (H_X \mid H_Z)$ tiene una estructura sumamente limpia:

$$
H_{\text{inicial}} = \left(\begin{array}{cc\|cc} 0 & 0 & I_{n-k} & 0 \end{array}\right),
$$

mientras que los operadores lógicos iniciales sobre el último qubit son simplemente $\overline{X}_{\text{inicial}} = X_n$ y $\overline{Z}_{\text{inicial}} = Z_n$.

La estrategia de Gottesman \[1, 3\] consiste en invertir el problema: **empezamos con la matriz de paridad** $H = (H_X \mid H_Z)$ **de nuestro código objetivo y aplicamos compuertas de Clifford (**$H, S, \text{CNOT}$**) para reducirla mediante eliminación gaussiana hasta llegar a** $H_{\text{inicial}}$**. Una vez que tenemos esa secuencia de compuertas que decodifica $H \to H_{\text{inicial}}$, basta con ejecutar exactamente esas mismas compuertas en orden inverso ($U_{\text{enc}} = U_{\text{dec}}^\dagger$) para codificar $\vert{}0\rangle^{\otimes(n-k)}\vert{}\psi\rangle \to \vert{}\overline{\psi}\rangle$!**

Veamos cómo actúan las compuertas elementales como operaciones de columna sobre la matriz simpléctica $H = (H_X \mid H_Z)$ de tamaño $(n - k) \times 2n$:

1. **Compuerta Hadamard** $H_j$ **en el qubit** $j$**:** Intercambia la columna $j$ de $H_X$ con la columna $j$ de $H_Z$ (porque intercambia $X_j \leftrightarrow Z_j$).

2. **Compuerta de Fase** $S_j$ **en el qubit** $j$**:** Suma módulo 2 la columna $j$ de $H_X$ a la columna $j$ de $H_Z$ (porque $X_j \mapsto Y_j = i X_j Z_j$ y $Z_j \mapsto Z_j$).

3. **Compuerta** $\text{CNOT}_{c \to t}$ **(control** $c$**, target** $t$**):**
   * En la mitad $H_X$: suma módulo 2 la columna $c$ a la columna $t$ ($X_c \mapsto X_c X_t$).
   * En la mitad $H_Z$: suma módulo 2 la columna $t$ a la columna $c$ ($Z_t \mapsto Z_c Z_t$).

4. **Operaciones de fila sobre** $H$**:** Sumar una fila $i$ a otra fila $l$ módulo 2 equivale a multiplicar los generadores $g_l \leftarrow g_i g_l$, lo cual **no requiere ninguna compuerta física**, pues solo cambia la base de generadores del mismo grupo $\mathcal{S}$.

### 2.2 Ejemplo Paso a Paso: Codificación del Código de Repetición de 3 Qubits

Construyamos el circuito que transforma $\vert{}00\rangle \otimes (\alpha\vert{}0\rangle + \beta\vert{}1\rangle)$ en $\alpha\vert{}000\rangle + \beta\vert{}111\rangle$:

* Estado inicial: $\vert{}0\rangle_1 \otimes \vert{}0\rangle_2 \otimes (\alpha\vert{}0\rangle_3 + \beta\vert{}1\rangle_3) = \alpha\vert{}000\rangle + \beta\vert{}001\rangle$.

* Estabilizador inicial: $\mathcal{S}_0 = \langle Z_1, Z_2 \rangle$, con $\overline{X}_0 = X_3$ y $\overline{Z}_0 = Z_3$.

1. **Paso 1: Aplicamos** $\text{CNOT}_{3 \to 1}$ **(control en qubit 3, target en qubit 1):**
   * Sobre el estado: $\alpha\vert{}000\rangle + \beta\vert{}101\rangle$.
   * Sobre los operadores:
     * $Z_1$ (target) retrocede hacia el control 3: $Z_1 \mapsto Z_1 Z_3$.
     * $Z_2$ no participa: $Z_2 \mapsto Z_2$.
     * $\overline{X}_0 = X_3$ (control) avanza hacia el target 1: $X_3 \mapsto X_1 X_3$.

2. **Paso 2: Aplicamos** $\text{CNOT}_{3 \to 2}$ **(control en qubit 3, target en qubit 2):**
   * Sobre el estado: $\alpha\vert{}000\rangle + \beta\vert{}111\rangle = \vert{}\overline{\psi}\rangle$.
   * Sobre los operadores:
     * $Z_1 Z_3 \mapsto Z_1 Z_3$ (y multiplicándolo por el segundo generador obtenemos $Z_1 Z_2$).
     * $Z_2$ (target) retrocede hacia el control 3: $Z_2 \mapsto Z_2 Z_3$.
     * $\overline{X}_1 = X_1 X_3$ (control en 3) avanza hacia el target 2: $X_1 X_3 \mapsto X_1 X_2 X_3 = \overline{X}$.

Hemos sintetizado exactamente el estabilizador $\mathcal{S} = \langle Z_1 Z_2, Z_2 Z_3 \rangle$ y el operador lógico $\overline{X} = X_1 X_2 X_3$ usando solo dos compuertas $\text{CNOT}$.

## 3. Circuitos de Extracción de Síndromes (*Syndrome Extraction Circuits*)

Una vez que la información lógica vive protegida dentro de $V_{\mathcal{S}}$, necesitamos vigilar periódicamente si ha ocurrido algún error midiendo los $n - k$ generadores del estabilizador $g_1, g_2, \dots, g_{n-k}$.

### 3.1 El Circuito Universal de Medición Controlada por Ancilla

¿Cómo medimos un operador de Pauli hermítico $M \in \mathcal{S}$ (cuyos eigenvalues son $+1$ y $-1$) sobre un registro de datos $\vert{}\psi\rangle$ sin colapsar la superposición lógica?

Gottesman \[1, 4\] utiliza el circuito de interferometría de fase con **un qubit ancilla**:

1. **Preparación:** Inicializamos el qubit ancilla en el estado $\vert{}0\rangle_{\text{anc}}$ y le aplicamos una compuerta Hadamard $H$ para llevarlo al estado de superposición $\vert{}+\rangle_{\text{anc}} = \frac{1}{\sqrt{2}}(\vert{}0\rangle + \vert{}1\rangle)$:
   

   $$
   \vert{}\Psi_1\rangle = \frac{1}{\sqrt{2}}(\vert{}0\rangle_{\text{anc}} + \vert{}1\rangle_{\text{anc}}) \otimes \vert{}\psi\rangle_{\text{datos}}.
   $$

2. **Interacción Controlada-**$M$ **(**$\text{C-}M$**):** Aplicamos el operador $M$ sobre los qubits de datos **condicionado** a que el ancilla esté en $\vert{}1\rangle$ (esto se descompone en compuertas individuales $\text{CNOT}$ para cada matriz $X$ en $M$, compuertas $\text{CZ}$ para cada matriz $Z$ en $M$, y compuertas $\text{CY}$ para cada matriz $Y$ en $M$, todas controladas por el ancilla):
   

   $$
   \vert{}\Psi_2\rangle = \frac{1}{\sqrt{2}} \left( \vert{}0\rangle_{\text{anc}} \otimes \vert{}\psi\rangle_{\text{datos}} + \vert{}1\rangle_{\text{anc}} \otimes (M\vert{}\psi\rangle_{\text{datos}}) \right).
   $$

3. **Interferencia (Segunda Hadamard en el ancilla):** Aplicamos nuevamente $H$ al ancilla (recordando que $H\vert{}0\rangle = \frac{\vert{}0\rangle + \vert{}1\rangle}{\sqrt{2}}$ y $H\vert{}1\rangle = \frac{\vert{}0\rangle - \vert{}1\rangle}{\sqrt{2}}$):
   

   $$
   \begin{aligned} \vert{}\Psi_3\rangle &= \frac{1}{2}(\vert{}0\rangle_{\text{anc}} + \vert{}1\rangle_{\text{anc}}) \otimes \vert{}\psi\rangle + \frac{1}{2}(\vert{}0\rangle_{\text{anc}} - \vert{}1\rangle_{\text{anc}}) \otimes M\vert{}\psi\rangle \\ &= \vert{}0\rangle_{\text{anc}} \otimes \left( \frac{I + M}{2} \vert{}\psi\rangle \right) + \vert{}1\rangle_{\text{anc}} \otimes \left( \frac{I - M}{2} \vert{}\psi\rangle \right). \end{aligned}
   $$

4. **Medición del Ancilla en la Base Computacional:**
   * **Si no hubo error (o el error** $E$ **conmuta con** $M$**):** Entonces $M\vert{}\psi\rangle = +\vert{}\psi\rangle$. Al sustituir en la ecuación anterior:
     * El coeficiente de $\vert{}0\rangle_{\text{anc}}$ es $\frac{I + I}{2}\vert{}\psi\rangle = \vert{}\psi\rangle$.
     * El coeficiente de $\vert{}1\rangle_{\text{anc}}$ es $\frac{I - I}{2}\vert{}\psi\rangle = 0$.
     * Medimos el ancilla y obtenemos **0 con probabilidad 100%**, dejando intacto $\vert{}\psi\rangle$.
   * **Si ocurrió un error** $E$ **que anticonmuta con** $M$**:** Entonces $M(E\vert{}\psi\rangle) = -(E\vert{}\psi\rangle)$. Al sustituir:
     * El coeficiente de $\vert{}0\rangle_{\text{anc}}$ se anula: $\frac{1 - 1}{2}(E\vert{}\psi\rangle) = 0$.
     * El coeficiente de $\vert{}1\rangle_{\text{anc}}$ vale $E\vert{}\psi\rangle$.
     * Medimos el ancilla y obtenemos **1 con probabilidad 100%**, sin haber revelado jamás las amplitudes lógicas $\alpha$ y $\beta$ dentro de $\vert{}\psi\rangle$!

### 3.2 Simplificación en Códigos CSS (Sin Hadamards en los Ancillas para Medir $Z$)

En los códigos CSS (Capítulo 3), los generadores son puramente tipo $Z$ o puramente tipo $X$, lo que simplifica aún más los circuitos físicos \[3\]:

* **Para medir un generador tipo** $Z$ **(ej.** $Z_1 Z_2$**):**
  En lugar de preparar el ancilla en $\vert{}+\rangle$ y usar compuertas $\text{CZ}$, basta con preparar el ancilla en $\vert{}0\rangle_{\text{anc}}$ y aplicar compuertas $\text{CNOT}$ donde **los qubits de datos son el control y el ancilla es el target**. Cada bit $1$ en los datos suma $1$ módulo 2 al ancilla: si la paridad de los datos es par ($+1$), el ancilla queda en $\vert{}0\rangle$; si es impar ($-1$), el ancilla queda en $\vert{}1\rangle$.

* **Para medir un generador tipo** $X$ **(ej.** $X_1 X_2 X_3 X_4$**):**
  Preparamos el ancilla en $\vert{}+\rangle_{\text{anc}}$ (aplicando $H$ a $\vert{}0\rangle$), aplicamos compuertas $\text{CNOT}$ donde **el ancilla es el control y los qubits de datos son el target**, aplicamos otra compuerta $H$ al ancilla y finalmente lo medimos.

## 4. Propagación de Errores y El Peligro de los *Hook Errors*

En la Sección 4.3 de Gottesman \[1\], se analiza qué sucede cuando los circuitos de codificación y extracción de síndromes **no son ideales**, es decir, cuando las propias compuertas $\text{CNOT}$ fallan durante la medición del síndrome. Este análisis es la transición directa hacia la computación tolerante a fallas (*fault-tolerant quantum computation*) y explica por qué el diseño físico de circuitos es tan delicado.

### 4.1 Cómo una Falla Única se Multiplica (*Error Propagation*)

Supongamos que estamos midiendo el estabilizador de peso 4 del código de Steane $g_1 = X_1 X_3 X_5 X_7$ usando un solo qubit ancilla preparado en $\vert{}+\rangle$, seguido de cuatro compuertas $\text{CNOT}$ secuenciales controladas por el ancilla:

$$
\text{CNOT}_{\text{anc} \to 1}, \quad \text{CNOT}_{\text{anc} \to 3}, \quad \text{CNOT}_{\text{anc} \to 5}, \quad \text{CNOT}_{\text{anc} \to 7}.
$$

Observa qué ocurre si, a mitad de la secuencia (justo después de la segunda $\text{CNOT}_{\text{anc} \to 3}$), ocurre un **único error** $X$ **en el qubit ancilla**:

1. Como el ancilla es el **control** de las compuertas restantes, nuestra regla de propagación ($\text{CNOT}_{c \to t}: X_c \mapsto X_c X_t$) dicta que ese error $X_{\text{anc}}$ se copiará al qubit de datos $5$ durante $\text{CNOT}_{\text{anc} \to 5}$, y luego también se copiará al qubit de datos $7$ durante $\text{CNOT}_{\text{anc} \to 7}$!

2. Al terminar el circuito, **una sola falla física de un qubit en el ancilla ha contaminado simultáneamente dos qubits de datos** ($X_5 X_7$), creando un error de **peso 2** en el bloque de código.

3. Este mecanismo se conoce en la literatura como un **error tipo gancho (*hook error*)** \[5\]. Si nuestro código tiene distancia $d = 3$ (como el código de Steane $\llbracket 7, 1, 3 \rrbracket$ o el código de 5 qubits $\llbracket 5, 1, 3 \rrbracket$), solo puede corregir errores de peso $t = \lfloor (3-1)/2 \rfloor = 1$. Un error de peso $2$ engañará al decodificador, provocando que aplique una corrección errónea que introduce un operador lógico $\overline{X}$ y corrompe el dato de forma irreversible.

### 4.2 Implicaciones para la Arquitectura y el Enrutamiento (*Hardware-Aware Design*)

El fenómeno de propagación de errores que Gottesman formaliza en el Capítulo 4 revela tres lecciones fundamentales para cualquier arquitectura de corrección de errores (y especialmente para códigos qLDPC modernos):

1. **Los circuitos no tolerantes a fallas pueden destruir la distancia del código:** Un código con distancia matemática $d$ puede comportarse en la práctica como si tuviera distancia efectiva $d_{\text{eff}} < d$ si un solo qubit ancilla interactúa secuencialmente con muchos qubits de datos sin protección adicional (como ancillas verificados tipo *Shor ancillas* \[6\] o *flag qubits* \[7\]).

2. **El orden y la dirección de las compuertas importan:** Cambiar el orden en que se ejecutan las compuertas $\text{CNOT}$ cambia exactamente qué pares de qubits de datos reciben errores correlacionados de peso 2. En códigos topológicos y qLDPC, elegir un ordenamiento (*scheduling*) perpendicular a las cadenas lógicas evita que un *hook error* se alinee con un operador lógico de peso mínimo.

3. **El costo oculto del enrutamiento mediante compuertas $\text{SWAP}$:** En un chip cuántico real donde dos qubits conectados en el Grafo de Tanner no son vecinos físicos, debemos insertar compuertas $\text{SWAP}$ (cada $\text{SWAP}$ equivale a $3$ compuertas $\text{CNOT}$ encadenadas). Esto no solo aumenta la profundidad del circuito (*circuit depth*) y expone a los qubits inactivos a decoherencia (*idle errors*), sino que multiplica los puntos de falla donde un solo error de compuerta puede propagarse a múltiples qubits de datos.

En el próximo y último capítulo de esta serie (**Capítulo 5: Computación Cuántica Tolerante a Fallas**), veremos cómo Gottesman resuelve este problema diseñando procedimientos transversales y protocolos de extracción de síndromes que garantizan que un error en una sola ubicación jamás pueda propagarse a más de un qubit dentro del mismo bloque de código.

## Referencias Bibliográficas

1. **D. Gottesman**, *Stabilizer Codes and Quantum Error Correction*, Tesis doctoral, California Institute of Technology (Caltech), 1997, Capítulo 4 ("Encoding and Recovery Circuits"). Disponible en: <https://arxiv.org/abs/quant-ph/9705052>.

2. **S. Aaronson y D. Gottesman**, "Improved simulation of stabilizer circuits", *Physical Review A*, vol. 70, núm. 5, 052328, 2004.

3. **M. A. Nielsen e I. L. Chuang**, *Quantum Computation and Quantum Information* (10th Anniversary Edition), Cambridge University Press, 2010, Sección 10.5.7 ("Constructing encoding, decoding, and correction circuits").

4. **D. Gottesman**, "An introduction to quantum error correction and fault-tolerant quantum computation", en *Quantum Information Science and Its Contributions to Mathematics*, Proceedings of Symposia in Applied Mathematics, vol. 68, pp. 13–58, 2010, Sección 3.

5. **E. Dennis, A. Kitaev, A. Landahl y J. Preskill**, "Topological quantum memory", *Journal of Mathematical Physics*, vol. 43, núm. 9, pp. 4452–4505, 2002.

6. **P. W. Shor**, "Fault-tolerant quantum computation", en *Proceedings of the 37th Annual Symposium on Foundations of Computer Science (FOCS)*, IEEE, pp. 56–65, 1996.

7. **C. Chamberland, G. Zhu, T. J. Yoder, J. B. Hertzberg y A. W. Cross**, "Topological and subsystem codes on low-degree graphs with flag qubits", *Physical Review X*, vol. 10, núm. 1, 011022, 2020.