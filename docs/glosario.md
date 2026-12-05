# Glosario

* **Amplitudes de Probabilidad:** Coeficientes complejos $\alpha, \beta \in \mathbb{C}$ en una superposición $|\psi\rangle = \alpha|0\rangle + \beta|1\rangle$ (no son el mensaje codificado ni probabilidades directas). Según la regla de Born, la probabilidad de medir cada estado base es $|\alpha|^2$ y $|\beta|^2$, cumpliendo $|\alpha|^2 + |\beta|^2 = 1$.
* **Anticonmutar:** Relación entre dos operadores $A, B \in \mathcal{P}_n$ cuando al cambiar su orden aparece un signo negativo ($AB = -BA$). Para un qubit, $XZ = -ZX$.
* **Cierre / Multiplicación en $\mathcal{P}_n$:** Inclusión de los factores de fase $\{\pm 1, \pm i\}$ en el grupo de Pauli para que el producto de dos elementos cualesquiera de $\mathcal{P}_n$ permanezca dentro del mismo conjunto ($\mathcal{P}_n = \{\pm 1, \pm i\} \times \{I, X, Y, Z\}^{\otimes n}$, $|\mathcal{P}_n| = 4^{n+1}$).
* **Código de Cinco Qubits ($\llbracket 5, 1, 3 \rrbracket$):** El código cuántico estabilizador más pequeño que corrige cualquier error arbitrario de un solo qubit ($t = 1$), saturando la cota cuántica de Hamming ($1 + 3\binom{5}{1} = 16 = 2^{5-1}$).
* **Código de Shor de Nueve Qubits ($\llbracket 9, 1, 3 \rrbracket$):** Código cuántico que protege $k=1$ qubit lógico en $n=9$ qubits físicos con distancia $d=3$, combinando mecanismos contra *bit-flip* y *phase-flip*.
* **Código de Steane ($\llbracket 7, 1, 3 \rrbracket$):** Código CSS construido a partir del código clásico de Hamming $[7, 4, 3]$, donde los estados lógicos base son superposiciones uniformes sobre palabras de código clásicas.
* **Códigos CSS (*Calderbank–Shor–Steane*):** Familia de códigos estabilizadores construidos a partir de dos códigos lineales clásicos $C_1[n, k_1]$ y $C_2[n, k_2]$ con matrices de comprobación de paridad $H_1$ y $H_2$, separando estabilizadores tipo $X$ y tipo $Z$ para tratar errores de bit y fase de forma independiente.
* **Coherencia Cuántica:** Estabilidad de las relaciones de fase entre los componentes de una superposición cuántica, necesaria para que ocurran fenómenos de interferencia.
* **Compuerta Transversal:** Operación lógica aplicada de forma independiente qubit por qubit dentro de un bloque (o entre qubits correspondientes de dos bloques $A$ y $B$), evitando la propagación interna de errores dentro de un mismo bloque:
  
$$
\overline{U} = U_1 \otimes U_2 \otimes \dots \otimes U_n, \qquad \overline{U}_{AB} = \bigotimes_{j=1}^{n} U_{(A_j, B_j)}
$$

* **Concatenación de Códigos:** Codificación recursiva en $L$ niveles donde cada qubit lógico de un nivel se codifica a su vez en un bloque del nivel siguiente, reduciendo exponencialmente la tasa de error lógico cuando la tasa física está por debajo del umbral.
* **Condición Dual CSS ($C_2^\perp \subseteq C_1$):** Requisito algebraico para que todos los estabilizadores tipo $X$ conmuten con los tipo $Z$ (coincidiendo en un número par de posiciones), produciendo $k = k_1 + k_2 - n$ qubits lógicos:
  
$$
C_2^\perp \subseteq C_1 \iff H_1 H_2^T \equiv 0 \pmod 2
$$

* **Conmutar:** Relación entre dos operadores $A, B \in \mathcal{P}_n$ cuando el orden de multiplicación no altera el resultado ($AB = BA$).
* **Cota Cuántica de Hamming:** Límite combinatorio para códigos no degenerados $\llbracket n, k, d \rrbracket$ que corrigen $t = \lfloor(d-1)/2\rfloor$ errores:
 
$$
\sum_{j=0}^{t} 3^j \binom{n}{j} \le 2^{n-k}
$$

* **Decoherencia:** Pérdida de coherencia cuántica causada cuando un sistema se entrelaza de manera no controlada con su entorno, haciendo que la información de fase se disperse hacia el exterior.
* **Degeneración:** Propiedad por la cual dos errores distintos $E_1 \neq E_2$ producen exactamente el mismo efecto sobre cualquier estado del espacio del código porque difieren por un elemento del estabilizador:
 
$$
E_1^\dagger E_2 \in \mathcal{S} \implies E_1|\psi\rangle = E_2|\psi\rangle \quad \forall |\psi\rangle \in V_{\mathcal{S}}
$$

* **Eigenvalor, Eigenvector y Eigenespacio:** Si un operador $M$ cumple $M|\psi\rangle = \lambda|\psi\rangle$ para un escalar $\lambda$ y un vector no nulo $|\psi\rangle$, entonces $|\psi\rangle$ es un eigenvector y $\lambda$ su eigenvalor; el conjunto de vectores con el mismo $\lambda$ forma un *eigenespacio*.
* **Entorno:** El mundo exterior o grados de libertad no controlados con los que interactúa un sistema cuántico, actuando como fuente de ruido y decoherencia.
* **Estado Base:** Vectores de una base ortonormal que generan el espacio de estados; para un qubit en la base computacional:
  
$$
|0\rangle = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \qquad |1\rangle = \begin{pmatrix} 0 \\ 1 \end{pmatrix}
$$

* **Shor Cat State:** Estado entrelazado auxiliar de $w$ qubits utilizado para medir estabilizadores de peso $w$ de forma tolerante a fallas limitando la propagación de errores a los datos:
 
$$
|\mathrm{cat}_w\rangle = \frac{1}{\sqrt{2}}\left(|00\dots 0\rangle + |11\dots 1\rangle\right)
$$

* **Estado Mixto/ *Ensemble*:** Estado estadístico resultante cuando no se conoce un único vector puro (por ejemplo, tras interactuar con el entorno), descrito como una mezcla probabilística de estados puros $\rho = \sum_i p_i |\psi_i\rangle\langle\psi_i|$.
* **Estado Puro:** Estado cuántico descrito por un único vector de estado normalizado $|\psi\rangle$ ($\langle\psi|\psi\rangle = 1$); su norma es un escalar igual a $1$, aunque el vector en sí no es un escalar.
* **Estados Mágicos:** Estados auxiliares verificados (como $|\overline{A}\rangle = \overline{T}|\overline{+}\rangle = \frac{1}{\sqrt{2}}(|\overline{0}\rangle + e^{i\pi/4}|\overline{1}\rangle)$) que, mediante teletransportación de compuertas, permiten implementar compuertas no-Clifford de manera tolerante a fallas.
* **Evolución por Conjugación Unitaria:** Transformación de los operadores estabilizadores cuando un estado evoluciona como $|\psi\rangle \mapsto U|\psi\rangle$, manteniendo la condición de estabilización:
 
$$
M \mapsto M' = U M U^\dagger \implies (U M U^\dagger) (U |\psi\rangle) = U |\psi\rangle
$$

* **Extracción Indirecta:** Obtención de información sobre errores (como el síndrome) acoplando qubits auxiliares (*ancillas*) y midiendo únicamente dichos auxiliares sin colapsar la superposición lógica.
* **Extracción de Síndromes con *Ancilla*:** Procedimiento que acopla un qubit auxiliar (*ancilla*) preparado en $|+\rangle = H|0\rangle$ mediante compuertas controladas asociadas a un generador $M \in \mathcal{S}$ y mide el *ancilla* para obtener el síndrome sin colapsar la superposición lógica:
 
$$
|\Psi\rangle = |0\rangle_{\mathrm{anc}} \otimes \left(\frac{I + M}{2}|\psi\rangle\right) + |1\rangle_{\mathrm{anc}} \otimes \left(\frac{I - M}{2}|\psi\rangle\right)
$$

* **Fase Global:** Factor de fase complejo $e^{i\varphi}|\psi\rangle$ que multiplica a todo el vector de estado y no modifica las probabilidades de medición.
* **Fase Relativa:** Factor o signo complejo entre términos de una superposición (como el $+$ o $-$ en $\frac{1}{\sqrt{2}}(|0\rangle \pm |1\rangle)$) que gobierna la interferencia cuántica.
* **Grupo Abeliano:** Grupo cuya operación es conmutativa para todos sus elementos ($AB = BA \;\forall A, B \in \mathcal{S}$), independientemente de si el orden de los elementos es finito o infinito.
* **Grupo de Clifford ($\mathcal{C}_n$):** Conjunto de operadores unitarios que envían operadores de Pauli a operadores de Pauli bajo conjugación, generado por $H$, $S = \mathrm{diag}(1, i)$ y $\mathrm{CNOT}$:
 
$$
\mathcal{C}_n = \{U \in U(2^n) : U P U^\dagger \in \mathcal{P}_n \;\forall P \in \mathcal{P}_n\}
$$

* **Grupo de Pauli en $n$ Qubits ($\mathcal{P}_n$):** Grupo formado por los productos tensoriales de $n$ matrices de Pauli con fases $\{\pm 1, \pm i\}$:
 
$$
\mathcal{P}_n = \{\pm 1, \pm i\} \times \{I, X, Y, Z\}^{\otimes n}
$$

* **Grupo Estabilizador ($\mathcal{S}$) y Espacio del Código ($V_{\mathcal{S}}$):** Subgrupo abeliano $\mathcal{S} \subset \mathcal{P}_n$ con $-I \notin \mathcal{S}$, cuyo espacio protegido $V_{\mathcal{S}}$ es el subespacio simultáneo de eigenvalor $+1$:
 
$$
V_{\mathcal{S}} = \{|\psi\rangle \in (\mathbb{C}^2)^{\otimes n} : M|\psi\rangle = (+1)|\psi\rangle \;\forall M \in \mathcal{S}\}
$$

  Si $-I \in \mathcal{S}$ o los generadores anticonmutaran, se obtendría $|\psi\rangle = -|\psi\rangle \implies |\psi\rangle = 0$.

* **Hook Error:** Falla ocurrida en un qubit *ancilla* a mitad de una secuencia de compuertas controladas que se propaga hacia los qubits de datos en pasos posteriores, generando un error correlacionado de mayor peso.

* **Matriz Diagonalizable:** Matriz cuadrada $M$ que puede expresarse como $M = P D P^{-1}$, donde $D$ es diagonal (con los eigenvalores) y las columnas de $P$ son sus eigenvectores.

* **Matrices de Pauli ($I, \sigma_x, \sigma_y, \sigma_z$):** Matrices unitarias y hermíticas de $2 \times 2$ que representan operaciones y errores básicos sobre un qubit ($\sigma_x$: *bit-flip,* $\quad \sigma_z$: *phase-flip*, $\quad \sigma_y = i\sigma_x \sigma_z$):
 
$$
 \begin{align*}
 I &= \begin{pmatrix} 
    1 & 0 \\
    0 & 1 
 \end{pmatrix} \qquad \sigma_x = \begin{pmatrix}
    0 & 1 \\ 
    1 & 0 
 \end{pmatrix} \\ 
 \sigma_y &= \begin{pmatrix} 
    0 & -i \\ 
    i & 0 
 \end{pmatrix} \qquad \sigma_z = \begin{pmatrix} 
    1 & 0 \\
    0 & -1 
 \end{pmatrix}
 \end{align*}
$$

* **Medición Directa:** Medición aplicada directamente sobre un qubit en superposición, lo cual colapsa su estado hacia un vector base y destruye la información cuántica codificada.
* **Normalizador ($N(\mathcal{S})$) y Operadores Lógicos ($\overline{X}, \overline{Z}$):** El normalizador es el conjunto de elementos de $\mathcal{P}_n$ que preservan $\mathcal{S}$ bajo conjugación ($N(\mathcal{S}) = \{U \in \mathcal{P}_n : U M U^\dagger = M \;\forall M \in \mathcal{S}\}$). Los elementos en $N(\mathcal{S}) \setminus \mathcal{S}$ actúan como operadores lógicos no triviales sobre $V_{\mathcal{S}}$.
* **Notación de Dirac (*Ket* y *Bra*):** Un *ket* $|\psi\rangle$ es un vector columna y su *bra* $\langle\psi| = (|\psi\rangle)^\dagger = (|\psi\rangle^*)^T$ es el vector fila conjugado complejo y transpuesto.
* **Fault-Tolerant Operation:** Operación sobre estados codificados diseñada para que una única falla física en un componente cause a lo sumo un error manejable (de peso $1$) dentro de cada bloque de código.
* **Ortogonalidad y Producto Interno:** Dos estados son ortogonales si su producto interno es cero ($\langle 0 | 1 \rangle = 0$ con $\langle 0 | 0 \rangle = \langle 1 | 1 \rangle = 1$), indicando distinguibilidad ideal en esa base.
* **Codeword:** Cualquier vector de estado $|\psi\rangle \in V_{\mathcal{S}}$ que satisface todas las condiciones de estabilización del código.
* **Parámetros Cuánticos $\llbracket n, k, d \rrbracket$:** Notación para un código cuántico con $n$ qubits físicos, $k$ qubits lógicos ($\dim V_{\mathcal{S}} = 2^k$, con $n - k$ generadores independientes) y distancia $d$, capaz de corregir $t = \lfloor (d-1)/2 \rfloor$ errores.
* **Peso de un Operador (*Weight*, $\mathrm{wt}(E)$):** Cantidad de qubits en los que un operador de Pauli $E \in \mathcal{P}_n$ actúa con una matriz distinta de la identidad $I$.
* **Producto Tensorial ($\otimes$):** Operación bilineal y distributiva que combina espacios vectoriales multiplicando sus dimensiones ($\dim = 2^n$). Por ejemplo, $|00000\rangle$ abrevia $|0\rangle \otimes |0\rangle \otimes |0\rangle \otimes |0\rangle \otimes |0\rangle \in (\mathbb{C}^2)^{\otimes 5}$.
* **Propagación de Errores en $\mathrm{CNOT}_{c \to t}$:** Regla de conjugación de una $\mathrm{CNOT}$ (control $c$, objetivo $t$) por la cual los errores $X$ se propagan del control al objetivo y los errores $Z$ del objetivo al control:
  
$$
\begin{align*}
    \mathrm{CNOT}_{c \to t}(X_c \otimes I_t)\mathrm{CNOT}_{c \to t}^\dagger &= X_c \otimes X_t\\
    \mathrm{CNOT}_{c \to t}(I_c \otimes Z_t)\mathrm{CNOT}_{c \to t}^\dagger &= Z_c \otimes Z_t
\end{align*}
$$


* **Proyector del Estabilizador ($\Pi_{\mathcal{S}}$) y Estados Base Lógicos:** Operador que proyecta sobre $V_{\mathcal{S}}$ y permite obtener estados base lógicos cuando $\Pi_{\mathcal{S}}|0\dots 0\rangle \neq 0$ (eligiendo otra semilla si la proyección es nula):
  
$$
\Pi_{\mathcal{S}} = \frac{1}{|\mathcal{S}|}\sum_{M \in \mathcal{S}} M, \qquad |\overline{0}\rangle \propto \sum_{M \in \mathcal{S}} M|0\dots 0\rangle, \qquad |\overline{1}\rangle = \overline{X}|\overline{0}\rangle
$$

* **Qubit:** Unidad básica de información cuántica modelada como un vector unitario en $\mathbb{C}^2$.
* **Representación Simpléctica Binaria ($\mathbb{F}_2^{2n}$):** Codificación de operadores de Pauli (sin fase) como vectores binarios $v = (x \mid z) \in \mathbb{F}_2^{2n}$ donde $I \mapsto (0|0)$, $X \mapsto (1|0)$, $Z \mapsto (0|1)$ y $Y \mapsto (1|1)$, con conmutatividad dada por $x_1 \cdot z_2 + z_1 \cdot x_2 \equiv 0 \pmod 2$.
* **Síndrome ($s$):** Vector binario $s = (s_1, \dots, s_{n-k}) \in \mathbb{F}_2^{n-k}$ obtenido al medir los generadores $g_i$ sobre un estado con error $E$: $s_i = 0$ si $g_i$ y $E$ conmutan (eigenvalor $+1$), y $s_i = 1$ si anticonmutan (eigenvalor $-1$).
* **Superposición:** Combinación lineal de estados base $|\psi\rangle = \alpha|0\rangle + \beta|1\rangle$.
* **Teorema de Eastin–Knill:** Establece que ningún código corrector de errores cuánticos no trivial puede implementar un conjunto universal de compuertas únicamente mediante operaciones transversales.
* **Teorema de No-Clonación:** Imposibilidad de copiar de forma unitaria un estado cuántico arbitrario desconocido: $U(|\psi\rangle \otimes |0\rangle) \neq |\psi\rangle \otimes |\psi\rangle$.
* **Threshold Theorem:** Si la tasa de error físico por operación es menor que un umbral crítico $p_{\mathrm{th}}$, la concatenación o el escalamiento del código permite suprimir el error lógico arbitrariamente ($p_{\mathrm{lógico}}^{(L)} \approx (Cp)^{2^L}/C$).
