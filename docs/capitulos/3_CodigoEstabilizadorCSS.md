# Fundamentos de la Corrección de Errores Cuánticos

## 1. De los Operadores a los Vectores: ¿Cómo construir $|\overline{0}\rangle$ y $|\overline{1}\rangle$?

En el capítulo anterior aprendimos que un código estabilizador $\llbracket n, k, d \rrbracket$ queda completamente definido por su subgrupo abeliano $\mathcal{S} \subset \mathcal{P}_n$ generado por $r = n - k$ operadores independientes $\{g_1, g_2, \dots, g_{n-k}\}$ (que Gottesman suele denotar como $M_1, M_2, \dots, M_{n-k}$ en su Capítulo 3 \[1\]). Sin embargo, en la práctica de simulación y diseño de circuitos surge una duda inmediata: **si conocemos los generadores $M_1, \dots, M_{n-k}$ y los operadores lógicos $\overline{X}_j, \overline{Z}_j$, ¿cómo escribimos explícitamente los estados base lógicos $|\overline{0}\rangle$ y $|\overline{1}\rangle$ como superposiciones de estados computacionales?**

### 1.1 El Operador Proyector sobre el Espacio del Código

Recordemos que el grupo completo $\mathcal{S}$ tiene exactamente $|\mathcal{S}| = 2^{n-k}$ elementos, formados por todos los productos posibles de los generadores (incluyendo el producto vacío, que es la identidad $I$).

Definamos el operador suma $\Pi_{\mathcal{S}}$ normalizado:

$$
\Pi_{\mathcal{S}} = \frac{1}{|\mathcal{S}|} \sum_{M \in \mathcal{S}} M = \frac{1}{2^{n-k}} \sum_{M \in \mathcal{S}} M.
$$

Veamos qué ocurre si multiplicamos $\Pi_{\mathcal{S}}$ por la izquierda por **cualquier** elemento fijo $N \in \mathcal{S}$:

$$
N \Pi_{\mathcal{S}} = \frac{1}{2^{n-k}} \sum_{M \in \mathcal{S}} (N M).
$$

Por una propiedad elemental de la teoría de grupos (el *teorema de reordenamiento*), cuando $M$ recorre todos los elementos del grupo $\mathcal{S}$, el producto $N M$ también recorre exactamente los mismos elementos del grupo $\mathcal{S}$, simplemente permutados de orden. Por lo tanto:

$$
N \Pi_{\mathcal{S}} = \Pi_{\mathcal{S}} \qquad \forall N \in \mathcal{S}.
$$

Esto tiene una consecuencia extraordinaria: **si tomamos un estado inicial cualquiera $|\phi\rangle \in \mathcal{H}^{\otimes n}$ (llamado estado semilla) y le aplicamos la suma de todos los operadores de $\mathcal{S}$, el vector resultante $|\psi\rangle = \sum_{M \in \mathcal{S}} M |\phi\rangle$ queda automáticamente estabilizado por todos los elementos de $\mathcal{S}$** (siempre y cuando no se anule a cero):

$$
N \left( \sum_{M \in \mathcal{S}} M |\phi\rangle \right) = \left( N \sum_{M \in \mathcal{S}} M \right) |\phi\rangle = \left( \sum_{M \in \mathcal{S}} M \right) |\phi\rangle.
$$

### 1.2 ¿Es siempre ley que $|\overline{0}\rangle \propto \sum_{M \in \mathcal{S}} M |00\dots 0\rangle$?

Esta es una de las preguntas más importantes al estudiar las ecuaciones de la Sección 3.2 de Gottesman \[1\]. La respuesta tiene **dos matices críticos** que debes recordar siempre:

1. **Condición de no anulación (¿Qué pasa si $|00\dots 0\rangle$ es ortogonal al código?):**
   La fórmula $|\psi\rangle = \sum_{M \in \mathcal{S}} M |00\dots 0\rangle$ produce un estado válido en el espacio del código $V_{\mathcal{S}}$ **si y solo si la suma no colapsa al vector nulo $0$**.
   *¿Cuándo podría colapsar a cero?* Supongamos que $-Z_1$ perteneciera a $\mathcal{S}$. Como $Z_1|00\dots 0\rangle = +|00\dots 0\rangle$, tendríamos $(-Z_1)|00\dots 0\rangle = -|00\dots 0\rangle$, y al sumar $I|00\dots 0\rangle + (-Z_1)|00\dots 0\rangle = |00\dots 0\rangle - |00\dots 0\rangle = 0$. En ese caso, $|00\dots 0\rangle$ es ortogonal a todo el espacio $V_{\mathcal{S}}$, y simplemente debemos elegir otro estado base semilla $|\phi\rangle$ (por ejemplo, $|10\dots 0\rangle$) cuya proyección no sea cero.

2. **Fijación de la base lógica (¿Cómo asegurarnos de que el estado obtenido sea específicamente $|\overline{0}\rangle$ y no $|\overline{1}\rangle$ o $|\overline{+}\rangle$?):**
   Si $k = 1$, el espacio $V_{\mathcal{S}}$ tiene dimensión $2^1 = 2$. Para que un vector $|\psi\rangle \in V_{\mathcal{S}}$ sea específicamente el estado base lógico $|\overline{0}\rangle$, además de ser estabilizado por $\mathcal{S}$, debe ser un *eigenvector* con *eigenvalue* $+1$ del operador lógico $\overline{Z}$:
   

   $$
   \overline{Z} |\overline{0}\rangle = +|\overline{0}\rangle.
   $$

   
   Cuando el operador lógico $\overline{Z}$ está compuesto únicamente por matrices $Z$ e $I$ (por ejemplo, $\overline{Z} = Z \otimes Z \otimes Z \otimes Z \otimes Z$, como ocurre en el código de cinco qubits y en todos los códigos CSS), el estado semilla $|00\dots 0\rangle$ ya cumple $\overline{Z}|00\dots 0\rangle = +|00\dots 0\rangle$. Como $\overline{Z}$ conmuta con todos los elementos $M \in \mathcal{S}$, se cumple automáticamente que:
   

   $$
   \overline{Z} \left( \sum_{M \in \mathcal{S}} M |00\dots 0\rangle \right) = \sum_{M \in \mathcal{S}} M (\overline{Z}|00\dots 0\rangle) = +\sum_{M \in \mathcal{S}} M |00\dots 0\rangle.
   $$

   
   ¡Por eso, siempre que $\overline{Z}$ sea un producto tensorial de matrices $Z$ e $I$ y la suma no sea nula, es una ley exacta (salvo factor de normalización $\frac{1}{\sqrt{2^{n-k}}}$) que:
   

   $$
   |\overline{0}\rangle = \frac{1}{\sqrt{|\mathcal{S}|}} \sum_{M \in \mathcal{S}} M |00\dots 0\rangle, \qquad |\overline{1}\rangle = \overline{X} |\overline{0}\rangle!
   $$

---

## 2. Estudio Detallado: El Código de Cinco Qubits $\llbracket 5, 1, 3 \rrbracket$

En la Sección 3.2 de su tesis \[1\], Gottesman presenta el código estabilizador más pequeño capaz de corregir cualquier error arbitrario de un solo qubit ($X$, $Y$ o $Z$): el código $\llbracket 5, 1, 3 \rrbracket$ (descubierto independientemente por Laflamme et al. y Bennett et al.).

### 2.1 Tabla de Generadores y Operadores Lógicos

Aquí tenemos $n = 5$ qubits físicos y $k = 1$ qubit lógico, por lo que necesitamos $r = n - k = 4$ generadores independientes $\{M_1, M_2, M_3, M_4\}$ (en la notación original de Gottesman se usan $\sigma_x, \sigma_y, \sigma_z$; aquí mantendremos tanto esa notación como $X, Y, Z$ para total claridad):

| Operador | Qubit 1 | Qubit 2 | Qubit 3 | Qubit 4 | Qubit 5 | Notación Compacta |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| $M_1$ | $X$ | $Z$ | $Z$ | $X$ | $I$ | $X_1 Z_2 Z_3 X_4$ |
| $M_2$ | $I$ | $X$ | $Z$ | $Z$ | $X$ | $X_2 Z_3 Z_4 X_5$ |
| $M_3$ | $X$ | $I$ | $X$ | $Z$ | $Z$ | $X_1 X_3 Z_4 Z_5$ |
| $M_4$ | $Z$ | $X$ | $I$ | $X$ | $Z$ | $Z_1 X_2 X_4 Z_5$ |
| $\overline{X}$ | $X$ | $X$ | $X$ | $X$ | $X$ | $X_1 X_2 X_3 X_4 X_5$ |
| $\overline{Z}$ | $Z$ | $Z$ | $Z$ | $Z$ | $Z$ | $Z_1 Z_2 Z_3 Z_4 Z_5$ |

Observa la simetría cíclica de los cuatro generadores: $M_2$ se obtiene desplazando cíclicamente una posición a la derecha los operadores de $M_1$; $M_3$ desplaza una posición a $M_2$; y $M_4$ desplaza una posición a $M_3$.

#### Verificación de Conmutatividad y Peso
* Cada generador tiene peso $\text{wt}(M_i) = 4$.
* Comprobemos que $M_1$ y $M_3$ conmutan: en el qubit 1 ambos tienen $X$ (conmutan); en el qubit 3 tenemos $Z$ arriba y $X$ abajo (anticonmutan, factor $-1$); en el qubit 4 tenemos $X$ arriba y $Z$ abajo (anticonmutan, factor $-1$). Total: $m = 2$ anticonmutaciones $\implies (-1)^2 = +1$. Todos los pares $(M_i, M_j)$ conmutan entre sí.
* Comprobemos que $\overline{X}$ y $\overline{Z}$ conmutan con todos los $M_i$: cada $M_i$ tiene exactamente dos matrices $Z$ (por lo que $\overline{X}$ anticonmuta en 2 sitios $\implies$ conmuta) y exactamente dos matrices $X$ (por lo que $\overline{Z}$ anticonmuta en 2 sitios $\implies$ conmuta).
* Además, $\overline{X}$ y $\overline{Z}$ anticonmutan entre sí porque se cruzan en $m = 5$ qubits (número impar): $\overline{X}\overline{Z} = (-1)^5 \overline{Z}\overline{X} = -\overline{Z}\overline{X}$.

### 2.2 Cálculo Explícito a Mano de $|\overline{0}\rangle$ y $|\overline{1}\rangle$

Dado que $|\mathcal{S}| = 2^4 = 16$, el estado lógico $|\overline{0}\rangle$ es la superposición normalizada de los $16$ términos obtenidos al aplicar cada elemento de $\mathcal{S}$ sobre el ket $|00000\rangle = |0\rangle \otimes |0\rangle \otimes |0\rangle \otimes |0\rangle \otimes |0\rangle$:

$$
|\overline{0}\rangle = \frac{1}{4} \sum_{M \in \mathcal{S}} M |00000\rangle.
$$

Recordemos las reglas fundamentales de multiplicación matriz-vector sobre cada qubit individual (¡nunca confundir con operaciones booleanas XOR ni con producto interno!):
* $I|0\rangle = |0\rangle$, $\quad I|1\rangle = |1\rangle$
* $Z|0\rangle = |0\rangle$, $\quad Z|1\rangle = -|1\rangle$ *(introduce signo negativo solo si el qubit está en $|1\rangle$)*
* $X|0\rangle = |1\rangle$, $\quad X|1\rangle = |0\rangle$ *(voltea el estado del qubit)*

Calculemos los 16 términos paso a paso agrupándolos por el número de generadores multiplicados:

1. **Identidad ($0$ generadores):**
   

   $$
   I |00000\rangle = |00000\rangle.
   $$

2. **Generadores individuales ($4$ términos):**
   * $M_1 |00000\rangle = (X|0\rangle) \otimes (Z|0\rangle) \otimes (Z|0\rangle) \otimes (X|0\rangle) \otimes (I|0\rangle) = |10010\rangle$.
   * $M_2 |00000\rangle = (I|0\rangle) \otimes (X|0\rangle) \otimes (Z|0\rangle) \otimes (Z|0\rangle) \otimes (X|0\rangle) = |01001\rangle$.
   * $M_3 |00000\rangle = (X|0\rangle) \otimes (I|0\rangle) \otimes (X|0\rangle) \otimes (Z|0\rangle) \otimes (Z|0\rangle) = |10100\rangle$.
   * $M_4 |00000\rangle = (Z|0\rangle) \otimes (X|0\rangle) \otimes (I|0\rangle) \otimes (X|0\rangle) \otimes (Z|0\rangle) = |01010\rangle$.

3. **Productos de dos generadores ($6$ términos — aplicando de derecha a izquierda):**
   * $M_1 M_2 |00000\rangle = M_1 (M_2|00000\rangle) = M_1 |01001\rangle = (X|0\rangle) \otimes (Z|1\rangle) \otimes (Z|0\rangle) \otimes (X|0\rangle) \otimes (I|1\rangle) = |1\rangle \otimes (-|1\rangle) \otimes |0\rangle \otimes |1\rangle \otimes |1\rangle = -|11011\rangle$.
   * $M_1 M_3 |00000\rangle = M_1 |10100\rangle = (X|1\rangle) \otimes (Z|0\rangle) \otimes (Z|1\rangle) \otimes (X|0\rangle) \otimes (I|0\rangle) = |0\rangle \otimes |0\rangle \otimes (-|1\rangle) \otimes |1\rangle \otimes |0\rangle = -|00110\rangle$.
   * $M_1 M_4 |00000\rangle = M_1 |01010\rangle = (X|0\rangle) \otimes (Z|1\rangle) \otimes (Z|0\rangle) \otimes (X|1\rangle) \otimes (I|0\rangle) = -|11000\rangle$.
   * $M_2 M_3 |00000\rangle = M_2 |10100\rangle = (I|1\rangle) \otimes (X|0\rangle) \otimes (Z|1\rangle) \otimes (Z|0\rangle) \otimes (X|0\rangle) = -|11101\rangle$.
   * $M_2 M_4 |00000\rangle = M_2 |01010\rangle = (I|0\rangle) \otimes (X|1\rangle) \otimes (Z|0\rangle) \otimes (Z|1\rangle) \otimes (X|0\rangle) = -|00011\rangle$.
   * $M_3 M_4 |00000\rangle = M_3 |01010\rangle = (X|0\rangle) \otimes (I|1\rangle) \otimes (X|0\rangle) \otimes (Z|1\rangle) \otimes (Z|0\rangle) = -|11110\rangle$.

4. **Productos de tres generadores ($4$ términos):**
   * $M_1 M_2 M_3 |00000\rangle = M_1 (-|11101\rangle) = - (X|1\rangle) \otimes (Z|1\rangle) \otimes (Z|1\rangle) \otimes (X|0\rangle) \otimes (I|1\rangle) = - (-1)^2 |01111\rangle = -|01111\rangle$.
   * $M_1 M_2 M_4 |00000\rangle = M_1 (-|00011\rangle) = -|10001\rangle$.
   * $M_1 M_3 M_4 |00000\rangle = M_1 (-|11110\rangle) = -|01100\rangle$.
   * $M_2 M_3 M_4 |00000\rangle = M_2 (-|11110\rangle) = -|10111\rangle$.

5. **Producto de los cuatro generadores ($1$ término):**
   * $M_1 M_2 M_3 M_4 |00000\rangle = M_1 (-|10111\rangle) = - (X|1\rangle) \otimes (Z|0\rangle) \otimes (Z|1\rangle) \otimes (X|1\rangle) \otimes (I|1\rangle) = - (-1) |00101\rangle = +|00101\rangle$.

Reuniendo los 16 términos con el factor de normalización $\frac{1}{\sqrt{16}} = \frac{1}{4}$, obtenemos la célebre Ecuación (3.17) de la tesis de Gottesman \[1\]:

$$
\begin{aligned}
|\overline{0}\rangle = \frac{1}{4} \Big( &|00000\rangle + |10010\rangle + |01001\rangle + |10100\rangle + |01010\rangle \\
&- |11011\rangle - |00110\rangle - |11000\rangle - |11101\rangle - |00011\rangle - |11110\rangle \\
&- |01111\rangle - |10001\rangle - |01100\rangle - |10111\rangle + |00101\rangle \Big).
\end{aligned}
$$

Para obtener el estado lógico $|\overline{1}\rangle = \overline{X}|\overline{0}\rangle$, simplemente aplicamos $\overline{X} = X \otimes X \otimes X \otimes X \otimes X$ a cada término, lo cual invierte cada bit ($0 \leftrightarrow 1$) conservando exactamente los mismos signos:

$$
\begin{aligned}
|\overline{1}\rangle = \frac{1}{4} \Big( &|11111\rangle + |01101\rangle + |10110\rangle + |01011\rangle + |10101\rangle \\
&- |00100\rangle - |11001\rangle - |00111\rangle - |00010\rangle - |11100\rangle - |00001\rangle \\
&- |10000\rangle - |01110\rangle - |10011\rangle - |01000\rangle + |11010\rangle \Big).
\end{aligned}
$$

Observa que $|\overline{0}\rangle$ es una superposición exclusiva de kets con **peso de Hamming par** (número par de unos), mientras que $|\overline{1}\rangle$ es una superposición exclusiva de kets con **peso de Hamming impar** (número impar de unos), lo que garantiza inmediatamente que $\langle \overline{0} | \overline{1} \rangle = 0$.

---

## 3. Códigos CSS (*Calderbank-Shor-Steane Codes*)

En la Sección 3.3 de su tesis \[1\], Gottesman desarrolla una de las familias más importantes de toda la corrección de errores cuánticos: los **códigos CSS**, inventados independientemente por A. R. Calderbank y Peter Shor \[2\] y por Andrew Steane \[3\].

### 3.1 La Idea Central: Desacoplar Errores $X$ y Errores $Z$

Un código estabilizador general (como el de 5 qubits) mezcla matrices $X$, $Y$ y $Z$ dentro de un mismo generador. Los códigos CSS imponen una separación estructural limpia:
* Un primer subconjunto de generadores contiene **únicamente matrices $X$ e $I$** (los llamaremos generadores tipo $X$). Su función es detectar y corregir errores de fase ($Z$).
* Un segundo subconjunto de generadores contiene **únicamente matrices $Z$ e $I$** (los llamaremos generadores tipo $Z$). Su función es detectar y corregir errores de volteo de bit ($X$).
* Ningún generador mezcla $X$ y $Z$, y la matriz $Y$ nunca aparece en los generadores.

Esta separación permite construir códigos cuánticos directamente a partir de **dos códigos lineales clásicos** sobre $\mathbb{F}_2 = \{0, 1\}$.

### 3.2 Repaso Rápido de Códigos Clásicos y el Código Dual ($C^\perp$)

Antes de enunciar el teorema CSS, aseguremos la notación de teoría de códigos clásicos:
* Un código lineal clásico $C$ con parámetros $[n, k, d]$ es un subespacio vectorial de $\mathbb{F}_2^n$ de dimensión $k$, formado por palabras de código $\vec{v} \in \mathbb{F}_2^n$ de longitud $n$.
* El código $C$ se define mediante una **matriz de comprobación de paridad** (*parity-check matrix*) $H$ de dimensiones $(n - k) \times n$, tal que:
  

  $$
  \vec{v} \in C \iff H \vec{v}^T = \vec{0} \pmod 2.
  $$

* El **código dual** (*dual code*) de $C$, denotado como $C^\perp$, es el conjunto de todos los vectores binarios $\vec{w} \in \mathbb{F}_2^n$ que son ortogonales módulo 2 a **todas** las palabras de código de $C$:
  

  $$
  C^\perp = \left\{ \vec{w} \in \mathbb{F}_2^n \;\middle|\; \vec{w} \cdot \vec{v} = \sum_{j=1}^n w_j v_j \equiv 0 \pmod 2 \quad \forall \vec{v} \in C \right\}.
  $$

* **Propiedad fundamental de dualidad:** Las filas de la matriz de paridad $H$ de $C$ son linealmente independientes, ortogonales a todas las palabras de $C$, y generan exactamente el código dual $C^\perp$. Por lo tanto, $C^\perp$ es un código clásico de parámetros $[n, n - k, d^\perp]$, cuya matriz generadora es $H$ y cuya matriz de comprobación de paridad es la matriz generadora $G$ de $C$.

### 3.3 Construcción Formal y Condición de Conmutatividad

Sean $C_1$ y $C_2$ dos códigos lineales clásicos de longitud $n$ con parámetros $[n, k_1]$ y $[n, k_2]$, respectivamente:
* Sea $H(C_1)$ la matriz de comprobación de paridad de $C_1$, de dimensiones $(n - k_1) \times n$.
* Sea $H(C_2)$ la matriz de comprobación de paridad de $C_2$, de dimensiones $(n - k_2) \times n$.

Construimos el estabilizador cuántico CSS de la siguiente manera:
1. Por cada fila de $H(C_1)$, creamos un **generador tipo $Z$** colocando una matriz $Z$ donde hay un $1$ y una matriz $I$ donde hay un $0$. Esto produce $n - k_1$ generadores tipo $Z$ (es decir, $H_Z = H(C_1)$).
2. Por cada fila de $H(C_2)$, creamos un **generador tipo $X$** colocando una matriz $X$ donde hay un $1$ y una matriz $I$ donde hay un $0$. Esto produce $n - k_2$ generadores tipo $X$ (es decir, $H_X = H(C_2)$).

#### ¿Qué condición clásica garantiza que los generadores $X$ y $Z$ conmuten?

Para que el subgrupo estabilizador sea abeliano, cada fila $\vec{u}$ de $H_X = H(C_2)$ debe ser ortogonal módulo 2 a cada fila $\vec{v}$ de $H_Z = H(C_1)$:

$$
H_X H_Z^T = H(C_2) H(C_1)^T = 0 \pmod 2.
$$

Recordemos qué significan las filas de $H(C_2)$ y $H(C_1)$:
* Las filas de $H(C_2)$ generan el subespacio $C_2^\perp$.
* Un vector es ortogonal a todas las filas de $H(C_1)$ si y solo si pertenece al espacio nulo de $H(C_1)$, que por definición es el código $C_1$.

Por lo tanto, exigir que todas las filas de $H(C_2)$ sean ortogonales a todas las filas de $H(C_1)$ es **exactamente equivalente** a la condición de inclusión de subespacios:

$$
C_2^\perp \subseteq C_1 \qquad (\text{o equivalentemente } C_1^\perp \subseteq C_2).
$$

### 3.4 Parámetros $\llbracket n, k, d \rrbracket$ de un Código CSS

Cuando $C_2^\perp \subseteq C_1$, tenemos un código estabilizador CSS válido sobre $n$ qubits físicos:
* **Número total de generadores independientes:**
  

  $$
  r = (n - k_1) + (n - k_2) = 2n - k_1 - k_2.
  $$

* **Número de qubits lógicos codificados ($k$):**
  Aplicando la regla fundamental $k = n - r$:
  

  $$
  k = n - (2n - k_1 - k_2) = k_1 + k_2 - n.
  $$

  
  (Para que $k \ge 1$, necesitamos estrictamente que $k_1 + k_2 > n$).
* **Distancia mínima ($d$):**
  Un operador lógico tipo $X$ corresponde a una palabra en $C_1 \setminus C_2^\perp$, y un operador lógico tipo $Z$ corresponde a una palabra en $C_2 \setminus C_1^\perp$. Por tanto, la distancia del código CSS satisface:
  

  $$
  d \ge \min \left\{ \text{dist}(C_1 \setminus C_2^\perp), \; \text{dist}(C_2 \setminus C_1^\perp) \right\} \ge \min(d_1, d_2),
  $$

  
  donde $d_1$ y $d_2$ son las distancias mínimas de los códigos clásicos $C_1$ y $C_2$.

### 3.5 Forma Explícita de los Estados Base Lógicos en Códigos CSS

Una propiedad estética notable de los códigos CSS es cómo lucen sus palabras de código en la base computacional \[1, 4\]. Como $C_2^\perp$ es un subespacio de $C_1$, podemos particionar $C_1$ en **clases laterales** (*cosets*) de $C_2^\perp$. Para cada vector representante $\vec{w} \in C_1 / C_2^\perp$ (hay exactamente $2^{k_1 - (n - k_2)} = 2^{k_1 + k_2 - n} = 2^k$ clases laterales distintas), definimos el estado base lógico $|\overline{w}\rangle$:

$$
|\overline{w}\rangle = \frac{1}{\sqrt{|C_2^\perp|}} \sum_{\vec{v} \in C_2^\perp} |\vec{w} \oplus \vec{v}\rangle.
$$

* **¿Por qué lo estabilizan los generadores tipo $Z$?** Todo vector $\vec{w} \oplus \vec{v}$ pertenece a $C_1$, por lo que tiene producto interno par con cada fila de $H(C_1)$ (los generadores $Z$), dando eigenvalue $+1$.
* **¿Por qué lo estabilizan los generadores tipo $X$?** Aplicar un generador tipo $X$ (una fila $\vec{u} \in C_2^\perp$) suma $\vec{u}$ módulo 2 dentro del ket: $|\vec{w} \oplus \vec{v} \oplus \vec{u}\rangle$. Como $C_2^\perp$ es un subespacio vectorial cerrado bajo suma, $\vec{v} \oplus \vec{u}$ simplemente permuta los términos de la suma dejando el estado completo idéntico.

---

## 4. Ejemplo Completo: El Código de Steane $\llbracket 7, 1, 3 \rrbracket$

El ejemplo arquetípico de código CSS en la tesis de Gottesman \[1\] es el **código de Steane de 7 qubits** \[3\].

### 4.1 Construcción a partir del Código Clásico de Hamming $[7, 4, 3]$

Tomemos $C_1 = C_2 = C_{\text{Ham}}$, el código lineal clásico de Hamming de parámetros $[7, 4, 3]$, cuya matriz de comprobación de paridad $H$ de tamaño $3 \times 7$ es:

$$
H = \begin{pmatrix}
1 & 0 & 1 & 0 & 1 & 0 & 1 \\
0 & 1 & 1 & 0 & 0 & 1 & 1 \\
0 & 0 & 0 & 1 & 1 & 1 & 1
\end{pmatrix}.
$$

Verifiquemos la condición CSS:
1. El código dual $C_{\text{Ham}}^\perp$ es el código clásico Simplex $[7, 3, 4]$, generado por las 3 filas de $H$.
2. Calculemos el producto interno módulo 2 de las filas de $H$ consigo mismas y entre sí:
   * Fila 1 $\cdot$ Fila 1 $= 1 + 1 + 1 + 1 = 4 \equiv 0 \pmod 2$.
   * Fila 1 $\cdot$ Fila 2 $= 0 + 0 + 1 + 0 + 0 + 0 + 1 = 2 \equiv 0 \pmod 2$.
   * Fila 1 $\cdot$ Fila 3 $= 0 + 0 + 0 + 0 + 1 + 0 + 1 = 2 \equiv 0 \pmod 2$.
   * Fila 2 $\cdot$ Fila 3 $= 0 + 0 + 0 + 0 + 0 + 1 + 1 = 2 \equiv 0 \pmod 2$.
   En resumen, $H H^T = 0 \pmod 2$. Esto demuestra que $C_{\text{Ham}}^\perp \subset C_{\text{Ham}}$ (el código de Hamming es *dual-containing*).
3. **Cálculo de parámetros:**
   * $n = 7$ qubits físicos.
   * $k = k_1 + k_2 - n = 4 + 4 - 7 = 1$ qubit lógico.
   * $d = 3$ (corrige $t = \lfloor (3-1)/2 \rfloor = 1$ error cuántico arbitrario).

### 4.2 Los 6 Generadores del Código de Steane y sus Estados Lógicos

Obtenemos $3$ generadores tipo $X$ y $3$ generadores tipo $Z$ leyendo directamente las filas de $H$:

$$
\begin{aligned}
g_1 &= X_1 X_3 X_5 X_7, & g_4 &= Z_1 Z_3 Z_5 Z_7, \\
g_2 &= X_2 X_3 X_6 X_7, & g_5 &= Z_2 Z_3 Z_6 Z_7, \\
g_3 &= X_4 X_5 X_6 X_7, & g_6 &= Z_4 Z_5 Z_6 Z_7.
\end{aligned}
$$

Los operadores lógicos son $\overline{X} = X^{\otimes 7}$ y $\overline{Z} = Z^{\otimes 7}$, que tienen peso $7$ (aunque multiplicándolos por elementos del estabilizador se pueden reducir a peso $3$, confirmando $d = 3$).

Aplicando la fórmula de clases laterales con $|C_{\text{Ham}}^\perp| = 2^3 = 8$, los dos estados base lógicos del código de Steane son superposiciones uniformes de $8$ términos cada una (todas con signo $+$):

$$
\begin{aligned}
|\overline{0}\rangle = \frac{1}{\sqrt{8}} \Big( &|0000000\rangle + |1010101\rangle + |0110011\rangle + |1100110\rangle \\
&+ |0001111\rangle + |1011010\rangle + |0111100\rangle + |1101001\rangle \Big),
\end{aligned}
$$

$$
|\overline{1}\rangle = \overline{X}|\overline{0}\rangle = \frac{1}{\sqrt{8}} \Big( |1111111\rangle + |0101010\rangle + |1001100\rangle + \dots + |0010110\rangle \Big).
$$

Observa cómo, a diferencia del código de 5 qubits donde aparecían signos negativos, **en todo código CSS los estados base lógicos $|\overline{0}\rangle$ y $|\overline{1}\rangle$ tienen exclusivamente coeficientes reales positivos** (porque los generadores tipo $X$ solo permutan estados sin introducir fases, y $|0\dots 0\rangle$ ya tiene eigenvalue $+1$ para todos los generadores tipo $Z$).

---

## 5. Otras Construcciones Clave y Cotas Fundamentales en el Capítulo 3

Para completar la visión panorámica del Capítulo 3 de Gottesman \[1\], repasemos tres conceptos adicionales que conectan directamente con el diseño de códigos más grandes y con los capítulos siguientes:

### 5.1 El Código de Shor de 9 Qubits $\llbracket 9, 1, 3 \rrbracket$

El primer código corrector de errores cuánticos de la historia, propuesto por Peter Shor en 1995 \[5\], es también un código CSS (de parámetros $\llbracket 9, 1, 3 \rrbracket$) que concatena un código de repetición de 3 qubits contra errores de fase ($Z$) con tres bloques de repetición de 3 qubits contra errores de bit ($X$). Sus $8$ generadores son:
* **6 generadores tipo $Z$ (detectan bit-flips dentro de cada bloque de 3 qubits):**
  

  $$
  Z_1 Z_2, \quad Z_2 Z_3, \qquad Z_4 Z_5, \quad Z_5 Z_6, \qquad Z_7 Z_8, \quad Z_8 Z_9.
  $$

* **2 generadores tipo $X$ (detectan phase-flips entre bloques):**
  

  $$
  X_1 X_2 X_3 X_4 X_5 X_6, \qquad X_4 X_5 X_6 X_7 X_8 X_9.
  $$

Este código es un ejemplo clásico de **código degenerado**: los operadores $Z_1 Z_2$ tienen peso $2 < d = 3$, por lo que los errores de fase $Z_1$, $Z_2$ y $Z_3$ producen exactamente el mismo síndrome y tienen exactamente el mismo efecto sobre el espacio del código.

### 5.2 Forma Estándar de un Código Estabilizador (*Standard Form*)

En la Sección 3.4, Gottesman demuestra que, mediante operaciones gaussianas sobre $\mathbb{F}_2$ (intercambio de qubits y multiplicación de generadores entre sí, lo cual no cambia el grupo $\mathcal{S}$), la matriz de comprobación simpléctica $H = (H_X \mid H_Z)$ de cualquier código estabilizador $\llbracket n, k, d \rrbracket$ puede llevarse a una **forma estándar** de bloques:

$$
H = \left(\begin{array}{ccc|ccc}
I_r & A_1 & A_2 & B & C_1 & C_2 \\
0 & 0 & 0 & D & I_{n-k-r} & E
\end{array}\right),
$$

donde $r = \text{rank}_{\mathbb{F}_2}(H_X)$. Esta descomposición matricial es extremadamente útil porque permite leer de inmediato los operadores lógicos $\overline{X}_j$ y $\overline{Z}_j$ en tiempo polinomial y construir automáticamente los circuitos de codificación (tema del Capítulo 4 de la tesis).

### 5.3 La Cota Cuántica de Hamming (*Quantum Hamming Bound*)

¿Por qué el código de 5 qubits $\llbracket 5, 1, 3 \rrbracket$ es el más pequeño posible para corregir un error arbitrario ($t = 1$)? Gottesman deduce la cota de conteo de síndromes para códigos no degenerados que corrigen hasta $t$ errores en $n$ qubits:
* Para cada peso $j \in \{0, 1, \dots, t\}$, hay $\binom{n}{j}$ formas de elegir los qubits afectados, y en cada qubit afectado pueden ocurrir $3$ errores de Pauli distintos ($X$, $Y$ o $Z$).
* Por lo tanto, el número total de errores distintos de peso $\le t$ es $\sum_{j=0}^{t} 3^j \binom{n}{j}$.
* Como cada error no degenerado debe corresponder a un subespacio ortogonal de dimensión $2^k$ dentro del espacio total de dimensión $2^n$, se debe cumplir:
  

  $$
  2^k \sum_{j=0}^{t} 3^j \binom{n}{j} \le 2^n \iff \sum_{j=0}^{t} 3^j \binom{n}{j} \le 2^{n-k}.
  $$

Sustituyendo $k = 1$ y $t = 1$:
* Para $n = 4$: $1 + 3(4) = 13 \le 2^{4-1} = 8$ (**falso**, imposible).
* Para $n = 5$: $1 + 3(5) = 16 \le 2^{5-1} = 16$ (**se cumple con igualdad exacta**, lo que convierte al código $\llbracket 5, 1, 3 \rrbracket$ en un **código cuántico perfecto**).

---

## Referencias Bibliográficas

1. **D. Gottesman**, *Stabilizer Codes and Quantum Error Correction*, Tesis doctoral, California Institute of Technology (Caltech), 1997, Capítulo 3 ("Constructions of Stabilizer Codes"). Disponible en: <https://arxiv.org/abs/quant-ph/9705052>.
2. **A. R. Calderbank y P. W. Shor**, "Good quantum error-correcting codes exist", *Physical Review A*, vol. 54, núm. 2, pp. 1098–1105, 1996.
3. **A. M. Steane**, "Error Correcting Codes in Quantum Theory", *Physical Review Letters*, vol. 77, núm. 5, pp. 793–797, 1996.
4. **M. A. Nielsen e I. L. Chuang**, *Quantum Computation and Quantum Information* (10th Anniversary Edition), Cambridge University Press, 2010, Sección 10.4.2 ("CSS codes") y Sección 10.5.3 ("Standard form for a stabilizer code").
5. **P. W. Shor**, "Scheme for reducing decoherence in quantum computer memory", *Physical Review A*, vol. 52, núm. 4, pp. R2493–R2496, 1995.
6. **J. Preskill**, *Lecture Notes for Ph219: Quantum Computation*, California Institute of Technology (Caltech), Capítulo 7, Sección 7.6 ("CSS codes").
