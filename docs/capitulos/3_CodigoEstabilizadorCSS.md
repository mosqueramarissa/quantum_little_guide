# Fundamentos de la Corrección de Errores Cuánticos

## De los Operadores a los Vectores

Por el momento, hemos aprendido que un código estabilizador $\llbracket n, k, d \rrbracket$ queda completamente definido por su subgrupo abeliano $\mathcal{S} \subset \mathcal{P}_n$ generado por $r = n - k$ operadores independientes $M_1, M_2, \dots, M_{n-k}$). Ahora, la duda que nos presenta Gottesman (1997) es la sigueinte: **si conocemos los generadores $M_1, \dots, M_{n-k}$ y los operadores lógicos $\overline{\sigma}_{xj}, \overline{\sigma}_{zj}$, ¿cómo  se puede escribir explícitamente los estados base lógicos $|\overline{0}\rangle$ y $|\overline{1}\rangle$ como superposiciones de estados computacionales?**


Hay que recordar que el grupo completo $\mathcal{S}$ tiene exactamente $|\mathcal{S}| = 2^{n-k}$ elementos, formados por todos los productos posibles de los generadores incluyendo la identidad $I$. Definamos el operador suma $\Pi_{\mathcal{S}}$ normalizado:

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

### ¿Es siempre ley que $|\overline{0}\rangle \propto \sum_{M \in \mathcal{S}} M |00\dots 0\rangle$?

Esta es una de las preguntas más importantes al estudiar las ecuaciones de Gottesman (1997). La respuesta tiene **dos matices críticos** que debes recordar siempre:

1. **Condición de no anulación (¿Qué pasa si $|00\dots 0\rangle$ es ortogonal al código?):**
   La fórmula $|\psi\rangle = \sum_{M \in \mathcal{S}} M |00\dots 0\rangle$ produce un estado válido en el espacio del código $V_{\mathcal{S}}$ **si y solo si la suma no colapsa al vector nulo $0$**.
   *¿Cuándo podría colapsar a cero?* Supongamos que $-\sigma_{z1}$ perteneciera a $\mathcal{S}$. Como $\sigma_{z1}|00\dots 0\rangle = +|00\dots 0\rangle$, tendríamos $(-\sigma_{z1})|00\dots 0\rangle = -|00\dots 0\rangle$, y al sumar $I|00\dots 0\rangle + (-\sigma_{z1})|00\dots 0\rangle = |00\dots 0\rangle - |00\dots 0\rangle = 0$. En ese caso, $|00\dots 0\rangle$ es ortogonal a todo el espacio $V_{\mathcal{S}}$, y simplemente debemos elegir otro estado base semilla $|\phi\rangle$ (por ejemplo, $|10\dots 0\rangle$) cuya proyección no sea cero.

2. **Fijación de la base lógica (¿Cómo asegurarnos de que el estado obtenido sea específicamente $|\overline{0}\rangle$ y no $|\overline{1}\rangle$ o $|\overline{+}\rangle$?):**
   Si $k = 1$, el espacio $V_{\mathcal{S}}$ tiene dimensión $2^1 = 2$. Para que un vector $|\psi\rangle \in V_{\mathcal{S}}$ sea específicamente el estado base lógico $|\overline{0}\rangle$, además de ser estabilizado por $\mathcal{S}$, debe ser un *eigenvector* con *eigenvalue* $+1$ del operador lógico $\overline{\sigma}_z$:

   $$
   \overline{\sigma}_z |\overline{0}\rangle = +|\overline{0}\rangle.
   $$

   Cuando el operador lógico $\overline{\sigma}_z$ está compuesto únicamente por matrices $\sigma_z$ e $I$ (por ejemplo, $\overline{\sigma}_z = \sigma_z \otimes \sigma_z \otimes \sigma_z \otimes \sigma_z \otimes \sigma_z$, como ocurre en el código de cinco qubits y en todos los códigos CSS), el estado semilla $|00\dots 0\rangle$ ya cumple $\overline{\sigma}_z|00\dots 0\rangle = +|00\dots 0\rangle$. Como $\overline{\sigma}_z$ conmuta con todos los elementos $M \in \mathcal{S}$, se cumple automáticamente que:

   $$
   \overline{\sigma}_z \left( \sum_{M \in \mathcal{S}} M |00\dots 0\rangle \right) = \sum_{M \in \mathcal{S}} M (\overline{\sigma}_z|00\dots 0\rangle) = +\sum_{M \in \mathcal{S}} M |00\dots 0\rangle.
   $$

   ¡Por eso, siempre que $\overline{\sigma}_z$ sea un producto tensorial de matrices $\sigma_z$ e $I$ y la suma no sea nula, es una ley exacta (salvo factor de normalización $\frac{1}{\sqrt{2^{n-k}}}$) que:

   $$
   \begin{align*}
   |\overline{0}\rangle &= \frac{1}{\sqrt{|\mathcal{S}|}} \sum_{M \in \mathcal{S}} M |00\dots 0\rangle, \\
   |\overline{1}\rangle &= \overline{\sigma}_x |\overline{0}\rangle.
   \end{align*}
   $$

---

## Estudio Detallado: El Código de Cinco Qubits $\llbracket 5, 1, 3 \rrbracket$

Gottesman (1997) presenta el código estabilizador más pequeño capaz de corregir cualquier error arbitrario de un solo qubit ($\sigma_x$, $\sigma_y$ o $\sigma_z$): el código $\llbracket 5, 1, 3 \rrbracket$ (descubierto independientemente por Laflamme et al. y Bennett et al.).

### Tabla de Generadores y Operadores Lógicos

Aquí tenemos $n = 5$ qubits físicos y $k = 1$ qubit lógico, por lo que necesitamos $r = n - k = 4$ generadores independientes $\{M_1, M_2, M_3, M_4\}$ (seguimos la notación original de Gottesman, $\sigma_x$, $\sigma_y$ y $\sigma_z$, con el índice de qubit en el subíndice):

| Operador | Qubit 1 | Qubit 2 | Qubit 3 | Qubit 4 | Qubit 5 | Notación Compacta |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| $M_1$ | $\sigma_x$ | $\sigma_z$ | $\sigma_z$ | $\sigma_x$ | $I$ | $\sigma_{x1} \sigma_{z2} \sigma_{z3} \sigma_{x4}$ |
| $M_2$ | $I$ | $\sigma_x$ | $\sigma_z$ | $\sigma_z$ | $\sigma_x$ | $\sigma_{x2} \sigma_{z3} \sigma_{z4} \sigma_{x5}$ |
| $M_3$ | $\sigma_x$ | $I$ | $\sigma_x$ | $\sigma_z$ | $\sigma_z$ | $\sigma_{x1} \sigma_{x3} \sigma_{z4} \sigma_{z5}$ |
| $M_4$ | $\sigma_z$ | $\sigma_x$ | $I$ | $\sigma_x$ | $\sigma_z$ | $\sigma_{z1} \sigma_{x2} \sigma_{x4} \sigma_{z5}$ |
| $\overline{\sigma}_x$ | $\sigma_x$ | $\sigma_x$ | $\sigma_x$ | $\sigma_x$ | $\sigma_x$ | $\sigma_{x1} \sigma_{x2} \sigma_{x3} \sigma_{x4} \sigma_{x5}$ |
| $\overline{\sigma}_z$ | $\sigma_z$ | $\sigma_z$ | $\sigma_z$ | $\sigma_z$ | $\sigma_z$ | $\sigma_{z1} \sigma_{z2} \sigma_{z3} \sigma_{z4} \sigma_{z5}$ |

Observa la simetría cíclica de los cuatro generadores: $M_2$ se obtiene desplazando cíclicamente una posición a la derecha los operadores de $M_1$; $M_3$ desplaza una posición a $M_2$; y $M_4$ desplaza una posición a $M_3$.

#### Verificación de Conmutatividad y Peso

* Cada generador tiene peso $\text{wt}(M_i) = 4$.

* Comprobemos que $M_1$ y $M_3$ conmutan: en el qubit 1 ambos tienen $\sigma_x$ (conmutan); en el qubit 3 tenemos $\sigma_z$ arriba y $\sigma_x$ abajo (anticonmutan, factor $-1$); en el qubit 4 tenemos $\sigma_x$ arriba y $\sigma_z$ abajo (anticonmutan, factor $-1$). Total: $m = 2$ anticonmutaciones $\implies (-1)^2 = +1$. Todos los pares $(M_i, M_j)$ conmutan entre sí.

* Comprobemos que $\overline{\sigma}_x$ y $\overline{\sigma}_z$ conmutan con todos los $M_i$: cada $M_i$ tiene exactamente dos matrices $\sigma_z$ (por lo que $\overline{\sigma}_x$ anticonmuta en 2 sitios $\implies$ conmuta) y exactamente dos matrices $\sigma_x$ (por lo que $\overline{\sigma}_z$ anticonmuta en 2 sitios $\implies$ conmuta).

* Además, $\overline{\sigma}_x$ y $\overline{\sigma}_z$ anticonmutan entre sí porque se cruzan en $m = 5$ qubits (número impar): $\overline{\sigma}_x\overline{\sigma}_z = (-1)^5 \overline{\sigma}_z\overline{\sigma}_x = -\overline{\sigma}_z\overline{\sigma}_x$.

### Cálculo Explícito a Mano de $|\overline{0}\rangle$ y $|\overline{1}\rangle$

Dado que $|\mathcal{S}| = 2^4 = 16$, el estado lógico $|\overline{0}\rangle$ es la superposición normalizada de los $16$ términos obtenidos al aplicar cada elemento de $\mathcal{S}$ sobre el ket $|00000\rangle = |0\rangle \otimes |0\rangle \otimes |0\rangle \otimes |0\rangle \otimes |0\rangle$:

$$
|\overline{0}\rangle = \frac{1}{4} \sum_{M \in \mathcal{S}} M |00000\rangle.
$$

Recordemos las reglas fundamentales de multiplicación matriz-vector sobre cada qubit individual (¡nunca confundir con operaciones booleanas XOR ni con producto interno!):

* Para la identidad:

  $$
  \begin{align*}
  I|0\rangle &= |0\rangle, \\
  I|1\rangle &= |1\rangle.
  \end{align*}
  $$

* Para la matriz $\sigma_z$, que introduce un signo negativo solo si el qubit está en $|1\rangle$:

  $$
  \begin{align*}
  \sigma_z|0\rangle &= |0\rangle, \\
  \sigma_z|1\rangle &= -|1\rangle.
  \end{align*}
  $$

* Para la matriz $\sigma_x$, que voltea el estado del qubit:

  $$
  \begin{align*}
  \sigma_x|0\rangle &= |1\rangle, \\
  \sigma_x|1\rangle &= |0\rangle.
  \end{align*}
  $$

Calculemos los 16 términos paso a paso agrupándolos por el número de generadores multiplicados:

1. **Identidad ($0$ generadores):**

   $$
   I |00000\rangle = |00000\rangle.
   $$

2. **Generadores individuales ($4$ términos):**

   * $M_1 |00000\rangle = (\sigma_x|0\rangle) \otimes (\sigma_z|0\rangle) \otimes (\sigma_z|0\rangle) \otimes (\sigma_x|0\rangle) \otimes (I|0\rangle) = |10010\rangle$.

   * $M_2 |00000\rangle = (I|0\rangle) \otimes (\sigma_x|0\rangle) \otimes (\sigma_z|0\rangle) \otimes (\sigma_z|0\rangle) \otimes (\sigma_x|0\rangle) = |01001\rangle$.

   * $M_3 |00000\rangle = (\sigma_x|0\rangle) \otimes (I|0\rangle) \otimes (\sigma_x|0\rangle) \otimes (\sigma_z|0\rangle) \otimes (\sigma_z|0\rangle) = |10100\rangle$.

   * $M_4 |00000\rangle = (\sigma_z|0\rangle) \otimes (\sigma_x|0\rangle) \otimes (I|0\rangle) \otimes (\sigma_x|0\rangle) \otimes (\sigma_z|0\rangle) = |01010\rangle$.

3. **Productos de dos generadores ($6$ términos, aplicando de derecha a izquierda):**

   * $M_1 M_2 |00000\rangle = M_1 (M_2|00000\rangle) = M_1 |01001\rangle = (\sigma_x|0\rangle) \otimes (\sigma_z|1\rangle) \otimes (\sigma_z|0\rangle) \otimes (\sigma_x|0\rangle) \otimes (I|1\rangle) = |1\rangle \otimes (-|1\rangle) \otimes |0\rangle \otimes |1\rangle \otimes |1\rangle = -|11011\rangle$.

   * $M_1 M_3 |00000\rangle = M_1 |10100\rangle = (\sigma_x|1\rangle) \otimes (\sigma_z|0\rangle) \otimes (\sigma_z|1\rangle) \otimes (\sigma_x|0\rangle) \otimes (I|0\rangle) = |0\rangle \otimes |0\rangle \otimes (-|1\rangle) \otimes |1\rangle \otimes |0\rangle = -|00110\rangle$.

   * $M_1 M_4 |00000\rangle = M_1 |01010\rangle = (\sigma_x|0\rangle) \otimes (\sigma_z|1\rangle) \otimes (\sigma_z|0\rangle) \otimes (\sigma_x|1\rangle) \otimes (I|0\rangle) = -|11000\rangle$.

   * $M_2 M_3 |00000\rangle = M_2 |10100\rangle = (I|1\rangle) \otimes (\sigma_x|0\rangle) \otimes (\sigma_z|1\rangle) \otimes (\sigma_z|0\rangle) \otimes (\sigma_x|0\rangle) = -|11101\rangle$.

   * $M_2 M_4 |00000\rangle = M_2 |01010\rangle = (I|0\rangle) \otimes (\sigma_x|1\rangle) \otimes (\sigma_z|0\rangle) \otimes (\sigma_z|1\rangle) \otimes (\sigma_x|0\rangle) = -|00011\rangle$.

   * $M_3 M_4 |00000\rangle = M_3 |01010\rangle = (\sigma_x|0\rangle) \otimes (I|1\rangle) \otimes (\sigma_x|0\rangle) \otimes (\sigma_z|1\rangle) \otimes (\sigma_z|0\rangle) = -|11110\rangle$.

4. **Productos de tres generadores ($4$ términos):**

   * $M_1 M_2 M_3 |00000\rangle = M_1 (-|11101\rangle) = - (\sigma_x|1\rangle) \otimes (\sigma_z|1\rangle) \otimes (\sigma_z|1\rangle) \otimes (\sigma_x|0\rangle) \otimes (I|1\rangle) = - (-1)^2 |01111\rangle = -|01111\rangle$.

   * $M_1 M_2 M_4 |00000\rangle = M_1 (-|00011\rangle) = -|10001\rangle$.

   * $M_1 M_3 M_4 |00000\rangle = M_1 (-|11110\rangle) = -|01100\rangle$.

   * $M_2 M_3 M_4 |00000\rangle = M_2 (-|11110\rangle) = -|10111\rangle$.

5. **Producto de los cuatro generadores ($1$ término):**

   * $M_1 M_2 M_3 M_4 |00000\rangle = M_1 (-|10111\rangle) = - (\sigma_x|1\rangle) \otimes (\sigma_z|0\rangle) \otimes (\sigma_z|1\rangle) \otimes (\sigma_x|1\rangle) \otimes (I|1\rangle) = - (-1) |00101\rangle = +|00101\rangle$.

Reuniendo los 16 términos con el factor de normalización $\frac{1}{\sqrt{16}} = \frac{1}{4}$, obtenemos la célebre Ecuación (3.17) de la tesis de Gottesman (1997):

$$
\begin{align*}
|\overline{0}\rangle = \frac{1}{4} \Big( &|00000\rangle + |10010\rangle + |01001\rangle + |10100\rangle + |01010\rangle \\
&- |11011\rangle - |00110\rangle - |11000\rangle - |11101\rangle - |00011\rangle - |11110\rangle \\
&- |01111\rangle - |10001\rangle - |01100\rangle - |10111\rangle + |00101\rangle \Big).
\end{align*}
$$

Para obtener el estado lógico $|\overline{1}\rangle = \overline{\sigma}_x|\overline{0}\rangle$, simplemente aplicamos $\overline{\sigma}_x = \sigma_x \otimes \sigma_x \otimes \sigma_x \otimes \sigma_x \otimes \sigma_x$ a cada término, lo cual invierte cada bit ($0 \leftrightarrow 1$) conservando exactamente los mismos signos:

$$
\begin{align*}
|\overline{1}\rangle = \frac{1}{4} \Big( &|11111\rangle + |01101\rangle + |10110\rangle + |01011\rangle + |10101\rangle \\
&- |00100\rangle - |11001\rangle - |00111\rangle - |00010\rangle - |11100\rangle - |00001\rangle \\
&- |10000\rangle - |01110\rangle - |10011\rangle - |01000\rangle + |11010\rangle \Big).
\end{align*}
$$

Observa que $|\overline{0}\rangle$ es una superposición exclusiva de kets con **peso de Hamming par** (número par de unos), mientras que $|\overline{1}\rangle$ es una superposición exclusiva de kets con **peso de Hamming impar** (número impar de unos), lo que garantiza inmediatamente que $\langle \overline{0} | \overline{1} \rangle = 0$.

---

## Códigos CSS (*Calderbank-Shor-Steane Codes*)

Gottesman (1997) desarrolla una de las familias más importantes de toda la corrección de errores cuánticos: los **códigos CSS**, inventados independientemente por A. R. Calderbank y Peter Shor (1996) y por Andrew Steane (1996).

### La Idea Central: Desacoplar Errores $\sigma_x$ y Errores $\sigma_z$

Un código estabilizador general (como el de 5 qubits) mezcla matrices $\sigma_x$, $\sigma_y$ y $\sigma_z$ dentro de un mismo generador. Los códigos CSS imponen una separación estructural limpia:

* Un primer subconjunto de generadores contiene **únicamente matrices $\sigma_x$ e $I$** (los llamaremos generadores tipo $\sigma_x$). Su función es detectar y corregir errores de fase ($\sigma_z$).

* Un segundo subconjunto de generadores contiene **únicamente matrices $\sigma_z$ e $I$** (los llamaremos generadores tipo $\sigma_z$). Su función es detectar y corregir errores de volteo de bit ($\sigma_x$).

* Ningún generador mezcla $\sigma_x$ y $\sigma_z$, y la matriz $\sigma_y$ nunca aparece en los generadores.

Esta separación permite construir códigos cuánticos directamente a partir de **dos códigos lineales clásicos** sobre $\mathbb{F}_2 = \{0, 1\}$.

### Repaso Rápido de Códigos Clásicos y el Código Dual ($C^\perp$)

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

### Construcción Formal y Condición de Conmutatividad

Sean $C_1$ y $C_2$ dos códigos lineales clásicos de longitud $n$ con parámetros $[n, k_1]$ y $[n, k_2]$, respectivamente:

* Sea $H(C_1)$ la matriz de comprobación de paridad de $C_1$, de dimensiones $(n - k_1) \times n$.

* Sea $H(C_2)$ la matriz de comprobación de paridad de $C_2$, de dimensiones $(n - k_2) \times n$.

Construimos el estabilizador cuántico CSS de la siguiente manera:

1. Por cada fila de $H(C_1)$, creamos un **generador tipo $\sigma_z$** colocando una matriz $\sigma_z$ donde hay un $1$ y una matriz $I$ donde hay un $0$. Esto produce $n - k_1$ generadores tipo $\sigma_z$ (es decir, $H_Z = H(C_1)$).

2. Por cada fila de $H(C_2)$, creamos un **generador tipo $\sigma_x$** colocando una matriz $\sigma_x$ donde hay un $1$ y una matriz $I$ donde hay un $0$. Esto produce $n - k_2$ generadores tipo $\sigma_x$ (es decir, $H_X = H(C_2)$).

#### ¿Qué condición clásica garantiza que los generadores $\sigma_x$ y $\sigma_z$ conmuten?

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

### Parámetros $\llbracket n, k, d \rrbracket$ de un Código CSS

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
  Un operador lógico tipo $\sigma_x$ corresponde a una palabra en $C_1 \setminus C_2^\perp$, y un operador lógico tipo $\sigma_z$ corresponde a una palabra en $C_2 \setminus C_1^\perp$. Por tanto, la distancia del código CSS satisface:

  $$
  d \ge \min \left\{ \text{dist}(C_1 \setminus C_2^\perp), \; \text{dist}(C_2 \setminus C_1^\perp) \right\} \ge \min(d_1, d_2),
  $$

  donde $d_1$ y $d_2$ son las distancias mínimas de los códigos clásicos $C_1$ y $C_2$.

### Forma Explícita de los Estados Base Lógicos en Códigos CSS

Una propiedad estética notable de los códigos CSS es cómo lucen sus palabras de código en la base computacional (Gottesman, 1997; Nielsen y Chuang, 2010). Como $C_2^\perp$ es un subespacio de $C_1$, podemos particionar $C_1$ en **clases laterales** (*cosets*) de $C_2^\perp$. Para cada vector representante $\vec{w} \in C_1 / C_2^\perp$ (hay exactamente $2^{k_1 - (n - k_2)} = 2^{k_1 + k_2 - n} = 2^k$ clases laterales distintas), definimos el estado base lógico $|\overline{w}\rangle$:

$$
|\overline{w}\rangle = \frac{1}{\sqrt{|C_2^\perp|}} \sum_{\vec{v} \in C_2^\perp} |\vec{w} \oplus \vec{v}\rangle.
$$

* **¿Por qué lo estabilizan los generadores tipo $\sigma_z$?** Todo vector $\vec{w} \oplus \vec{v}$ pertenece a $C_1$, por lo que tiene producto interno par con cada fila de $H(C_1)$ (los generadores $\sigma_z$), dando eigenvalue $+1$.

* **¿Por qué lo estabilizan los generadores tipo $\sigma_x$?** Aplicar un generador tipo $\sigma_x$ (una fila $\vec{u} \in C_2^\perp$) suma $\vec{u}$ módulo 2 dentro del ket: $|\vec{w} \oplus \vec{v} \oplus \vec{u}\rangle$. Como $C_2^\perp$ es un subespacio vectorial cerrado bajo suma, $\vec{v} \oplus \vec{u}$ simplemente permuta los términos de la suma dejando el estado completo idéntico.

---

## Ejemplo Completo: El Código de Steane $\llbracket 7, 1, 3 \rrbracket$

El ejemplo arquetípico de código CSS en la tesis de Gottesman (1997) es el **código de Steane de 7 qubits** (Steane, 1996).

### Construcción a partir del Código Clásico de Hamming $[7, 4, 3]$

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

### Los 6 Generadores del Código de Steane y sus Estados Lógicos

Obtenemos $3$ generadores tipo $\sigma_x$ y $3$ generadores tipo $\sigma_z$ leyendo directamente las filas de $H$:

$$
\begin{align*}
g_1 &= \sigma_{x1} \sigma_{x3} \sigma_{x5} \sigma_{x7}, & g_4 &= \sigma_{z1} \sigma_{z3} \sigma_{z5} \sigma_{z7}, \\
g_2 &= \sigma_{x2} \sigma_{x3} \sigma_{x6} \sigma_{x7}, & g_5 &= \sigma_{z2} \sigma_{z3} \sigma_{z6} \sigma_{z7}, \\
g_3 &= \sigma_{x4} \sigma_{x5} \sigma_{x6} \sigma_{x7}, & g_6 &= \sigma_{z4} \sigma_{z5} \sigma_{z6} \sigma_{z7}.
\end{align*}
$$

Los operadores lógicos son $\overline{\sigma}_x = \sigma_x^{\otimes 7}$ y $\overline{\sigma}_z = \sigma_z^{\otimes 7}$, que tienen peso $7$ (aunque multiplicándolos por elementos del estabilizador se pueden reducir a peso $3$, confirmando $d = 3$).

Aplicando la fórmula de clases laterales con $|C_{\text{Ham}}^\perp| = 2^3 = 8$, los dos estados base lógicos del código de Steane son superposiciones uniformes de $8$ términos cada una (todas con signo $+$):

$$
\begin{align*}
|\overline{0}\rangle = \frac{1}{\sqrt{8}} \Big( &|0000000\rangle + |1010101\rangle + |0110011\rangle + |1100110\rangle \\
&+ |0001111\rangle + |1011010\rangle + |0111100\rangle + |1101001\rangle \Big),
\end{align*}
$$

$$
|\overline{1}\rangle = \overline{\sigma}_x|\overline{0}\rangle = \frac{1}{\sqrt{8}} \Big( |1111111\rangle + |0101010\rangle + |1001100\rangle + \dots + |0010110\rangle \Big).
$$

Observa cómo, a diferencia del código de 5 qubits donde aparecían signos negativos, **en todo código CSS los estados base lógicos $|\overline{0}\rangle$ y $|\overline{1}\rangle$ tienen exclusivamente coeficientes reales positivos** (porque los generadores tipo $\sigma_x$ solo permutan estados sin introducir fases, y $|0\dots 0\rangle$ ya tiene eigenvalue $+1$ para todos los generadores tipo $\sigma_z$).

---

## Otras Construcciones Clave y Cotas Fundamentales

Para completar la visión panorámica de la tesis de Gottesman (1997), repasemos tres conceptos adicionales que conectan directamente con el diseño de códigos más grandes y con los capítulos siguientes:

### El Código de Shor de 9 Qubits $\llbracket 9, 1, 3 \rrbracket$

El primer código corrector de errores cuánticos de la historia, propuesto por Peter Shor (1995), es también un código CSS (de parámetros $\llbracket 9, 1, 3 \rrbracket$) que concatena un código de repetición de 3 qubits contra errores de fase ($\sigma_z$) con tres bloques de repetición de 3 qubits contra errores de bit ($\sigma_x$). Sus $8$ generadores son:

* **6 generadores tipo $\sigma_z$ (detectan bit-flips dentro de cada bloque de 3 qubits):**

  $$
  \begin{align*}
  &\sigma_{z1} \sigma_{z2}, \quad \sigma_{z2} \sigma_{z3}, \\
  &\sigma_{z4} \sigma_{z5}, \quad \sigma_{z5} \sigma_{z6}, \\
  &\sigma_{z7} \sigma_{z8}, \quad \sigma_{z8} \sigma_{z9}.
  \end{align*}
  $$

* **2 generadores tipo $\sigma_x$ (detectan phase-flips entre bloques):**

  $$
  \begin{align*}
  &\sigma_{x1} \sigma_{x2} \sigma_{x3} \sigma_{x4} \sigma_{x5} \sigma_{x6}, \\
  &\sigma_{x4} \sigma_{x5} \sigma_{x6} \sigma_{x7} \sigma_{x8} \sigma_{x9}.
  \end{align*}
  $$

Este código es un ejemplo clásico de **código degenerado**: los operadores $\sigma_{z1} \sigma_{z2}$ tienen peso $2 < d = 3$, por lo que los errores de fase $\sigma_{z1}$, $\sigma_{z2}$ y $\sigma_{z3}$ producen exactamente el mismo síndrome y tienen exactamente el mismo efecto sobre el espacio del código.

### Forma Estándar de un Código Estabilizador (*Standard Form*)

Gottesman demuestra que, mediante operaciones gaussianas sobre $\mathbb{F}_2$ (intercambio de qubits y multiplicación de generadores entre sí, lo cual no cambia el grupo $\mathcal{S}$), la matriz de comprobación simpléctica $H = (H_X \mid H_Z)$ de cualquier código estabilizador $\llbracket n, k, d \rrbracket$ puede llevarse a una **forma estándar** de bloques:

$$
H = \left(\begin{array}{ccc|ccc}
I_r & A_1 & A_2 & B & C_1 & C_2 \\
0 & 0 & 0 & D & I_{n-k-r} & E
\end{array}\right),
$$

donde $r = \text{rank}_{\mathbb{F}_2}(H_X)$. Esta descomposición matricial es extremadamente útil porque permite leer de inmediato los operadores lógicos $\overline{\sigma}_{x,j}$ y $\overline{\sigma}_{z,j}$ en tiempo polinomial y construir automáticamente los circuitos de codificación (tema del siguiente capítulo).

### La Cota Cuántica de Hamming (*Quantum Hamming Bound*)

¿Por qué el código de 5 qubits $\llbracket 5, 1, 3 \rrbracket$ es el más pequeño posible para corregir un error arbitrario ($t = 1$)? Gottesman deduce la cota de conteo de síndromes para códigos no degenerados que corrigen hasta $t$ errores en $n$ qubits:

* Para cada peso $j \in \{0, 1, \dots, t\}$, hay $\binom{n}{j}$ formas de elegir los qubits afectados, y en cada qubit afectado pueden ocurrir $3$ errores de Pauli distintos ($\sigma_x$, $\sigma_y$ o $\sigma_z$).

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

1. **D. Gottesman**, *Stabilizer Codes and Quantum Error Correction*, Tesis doctoral, California Institute of Technology (Caltech), 1997. Disponible en: <https://arxiv.org/abs/quant-ph/9705052>.

2. **A. R. Calderbank y P. W. Shor**, "Good quantum error-correcting codes exist", *Physical Review A*, vol. 54, núm. 2, pp. 1098–1105, 1996.

3. **A. M. Steane**, "Error Correcting Codes in Quantum Theory", *Physical Review Letters*, vol. 77, núm. 5, pp. 793–797, 1996.

4. **M. A. Nielsen e I. L. Chuang**, *Quantum Computation and Quantum Information* (10th Anniversary Edition), Cambridge University Press, 2010.

5. **P. W. Shor**, "Scheme for reducing decoherence in quantum computer memory", *Physical Review A*, vol. 52, núm. 4, pp. R2493–R2496, 1995.

6. **J. Preskill**, *Lecture Notes for Ph219: Quantum Computation*, California Institute of Technology (Caltech).
