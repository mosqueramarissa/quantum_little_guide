# La fragilidad de la computación cuántica

Para comprender por qué existe la teoría de corrección de errores cuánticos, es conveniente comparar primero cómo se almacena información en una computadora clásica frente a una computadora cuántica. En el mundo clásico, la unidad mínima de información es el *bit*, un sistema físico que solo puede encontrarse en uno de dos estados macroscópicos bien diferenciados: 0 o 1 (e.g., ausencia o presencia de voltaje en un transistor). Si una pequeña fluctuación térmica altera ligeramente el voltaje, el sistema sigue reconociendo si se trata de un 0 o de un 1; existe una barrera energética natural que protege el dato. Además, si deseamos proteger aún más ese bit contra fallos catastróficos, basta con copiarlo varias veces (e.g., guardar 000 en lugar de 0) y aplicar una regla de votación por mayoría. En la computación cuántica, la unidad fundamental de información es el *qubit* (quantum bit). A diferencia del bit clásico, un qubit no está restringido a estar exclusivamente en el estado 0 o en el 1; sino que, puede existir en una combinación lineal continua de ambos, fenómeno conocido como *superposition*. Esta cualidad matemática es precisamente la que otorga a las computadoras cuánticas su poder de procesamiento, pero es también su talón de aquiles.

El entorno físico que rodea al procesador cuántico; como son los: campos electromagnéticos residuales, vibraciones térmicas y radiación, interactúan inevitablemente con los qubits. En la física cuántica, cuando un qubit interactúa accidentalmente con su entorno, ambos sistemas quedan correlacionados mediante un fenómeno llamado *entrelazamiento* (entanglement). Desde el punto de vista del procesador, esta interacción origina el *ruido* (noise). A medida que el qubit se entrelaza con el ambiente, la información sobre su estado de superposición se fuga hacia el exterior, destruyendo las fragiles relaciones entre sus componentes. Este proceso de pérdida de información cuántica hacia el entorno se denomina *decoherencia* (quantum decoherence). Al intentar aplicar las estrategias clásicas de protección a un sistema cuántico, surgen tres obstáculos físicos fundamentales que Gottesman (1997) destaca en la introducción de su tesis:


!!! note ""

    1. **Imposibilidad de clonar información cuántica**: El teorema de no clonación, demostrado por Wootters y Zurek en 1982, establece que es físicamente imposible construir una máquina que tome un estado cuántico arbitrario y desconocido $|\psi\rangle$ y produzca una copia idéntica $|\psi\rangle \otimes |\psi\rangle$. Por lo tanto, no podemos proteger un qubit simplemente copiándolo tres veces.
    2. **El carácter destructivo de la medición**: En un circuito clásico podemos leer el valor de un bit, compararlo con otro y verificar si ocurrió un error sin alterar su valor. En mecánica cuántica, observar o medir directamente un qubit en superposición provoca el colapso irreversible de su estado hacia uno de los estados base ($0$ o $1$), destruyendo la información cuántica que se pretendía conservar.
    3. **Continuidad de los errores**: Un bit clásico solo puede sufrir un tipo de error: invertirse ($0 \leftrightarrow 1$). Un qubit, al vivir en un espacio continuo, puede sufrir rotaciones arbitrarias e infinitesimales en su amplitud o en su fase. Parecería, a primera vista, que se necesitaría corregir una infinidad continua de posibles errores.


Los primeros códigos de corrección de errores cuánticos fueron descubiertos por Shor (1994) y Steane (1996), los cuales demostraron que estos tres obstáculos pueden superarse. Veremos que, mediante el entrelazamiento controlado de varios qubits físicos, es posible codificar un estado lógico sin clonarlo; que podemos extraer información sobre el error (el síndrome) sin medir ni colapsar el dato lógico; y que, el acto mismo de medir el síndrome proyecta los errores continuos hacia un conjunto discreto y manejable de errores fundamentales.



## Estados Mixtos y Decoherencia

Cuando un sistema cuántico está completamente aislado y conocemos con certeza su vector de estado $|\psi\rangle$, decimos que está en un *estado puro*. Sin embargo, cuando ocurre ruido y el qubit se entrelaza con el entorno no observado, perdemos el conocimiento exacto de sus fases relativas. El sistema ya no puede describirse mediante un único ket $|\psi\rangle$, sino como una mezcla estadística clásica de varios estados puros $\{|\psi_i\rangle\}$ con probabilidades asociadas $\{p_i\}$ (llamada un *ensemble of pure states*). A esta descripción estadística se le denomina *estado mixto* (mixed state), y se representa matemáticamente mediante una matriz llamada operador densidad ($\rho = \sum_i p_i |\psi_i\rangle\langle\psi_i|$). El propósito de un código corrector de errores es detectar y revertir las perturbaciones antes de que degraden los estados puros en estados mixtos irrecuperables.

### Operadores Lineales y las Matrices de Pauli

En mecánica cuántica, toda transformación física que actúa sobre un qubit (ya sea una compuerta lógica programada por nosotros o un error producido por el ruido) se representa mediante una matriz cuadrada que multiplica al vector de estado por la izquierda. A estas matrices se les llama **operadores lineales**.

#### Matrices de Pauli

El conjunto de operadores más importante está formado por las cuatro matrices de Pauli para un solo qubit: la matriz identidad $I$ y las matrices $\sigma_x, \sigma_y, \sigma_z$ 

$$
\begin{align}
    I &= \begin{pmatrix} 
        1 & 0 \\ 
        0 & 1 
    \end{pmatrix}, \qquad \qquad
    X = \sigma_x = \begin{pmatrix}
        0 & 1 \\ 
        1 & 0 \end{pmatrix}\\
    Y &= \sigma_y = \begin{pmatrix} 
        0 & -i \\
        i & 0 \end{pmatrix}, \qquad
    Z = \sigma_z = \begin{pmatrix}
        1 & 0 \\ 
        0 & -1 
    \end{pmatrix}.
\end{align}
$$

Es fundamental recalcar que $I, X, Y, Z$ no son valores booleanos ($0$ o $1$) ni números escalares; son matrices de $2 \times 2$ que transforman vectores. Veamos con exactitud cómo actúa cada una sobre los estados de la base computacional realizando la multiplicación matriz-vector paso a paso:

- El operador Identidad ($I$):} Deja cualquier estado completamente intacto.
    
    $$
    \begin{align}
        I|0\rangle &= \begin{pmatrix}
        1 & 0 \\ 
        0 & 1 
        \end{pmatrix} \begin{pmatrix} 
        1 \\ 
        0 
        \end{pmatrix} = \begin{pmatrix}
        1 \\
        0 \end{pmatrix} = |0\rangle\\
        I|1\rangle &= \begin{pmatrix}
        1 & 0 \\ 
        0 & 1 
        \end{pmatrix} \begin{pmatrix}
        0 \\
        1
        \end{pmatrix} = \begin{pmatrix}
        0 \\
        1 
        \end{pmatrix} = |1\rangle
    \end{align}
    $$

- El operador $X$ (*Bit-flip*): Intercambia los estados $|0\rangle$ y $|1\rangle$, actuando como la compuerta lógica NOT clásica.
    
    $$
    \begin{align}
    X|0\rangle &= \begin{pmatrix}
        0 & 1 \\ 
        1 & 0 
    \end{pmatrix} \begin{pmatrix} 
        1 \\ 
        0 
    \end{pmatrix} = \begin{pmatrix}
        0 \\ 
        1 
    \end{pmatrix} = |1\rangle\\
    X|1\rangle &= \begin{pmatrix} 
        0 & 1 \\ 
        1 & 0 
    \end{pmatrix} \begin{pmatrix} 
        0 \\ 
        1 
    \end{pmatrix} = \begin{pmatrix}
        1 \\ 
        0
    \end{pmatrix} = |0\rangle
    \end{align}
    $$


- El operador $Z$ (*Phase-flip*): Deja el estado $|0\rangle$ intacto, pero multiplica el estado $|1\rangle$ por un signo negativo ($-1$).
    
    $$
    \begin{align}
        Z|0\rangle &= \begin{pmatrix} 
            1 & 0 \\ 
            0 & -1 
        \end{pmatrix} \begin{pmatrix} 
            1 \\ 
            0 
        \end{pmatrix} = \begin{pmatrix} 
            1 \\
            0 
        \end{pmatrix} = |0\rangle\\
        Z|1\rangle &= \begin{pmatrix} 
            1 & 0 \\
            0 & -1 
        \end{pmatrix} \begin{pmatrix} 
            0 \\ 
            1 
        \end{pmatrix} = \begin{pmatrix} 
            0 \\ 
            -1 
        \end{pmatrix} = -|1\rangle
    \end{align}
    $$

- El operador $Y$ (Error combinado de bit y fase): Invierte el estado y añade un factor imaginario $\pm i$, ya que algebraicamente $Y = iXZ$.
    
    $$
    \begin{align}
        Y|0\rangle &= \begin{pmatrix} 
            0 & -i \\ 
            i & 0 
        \end{pmatrix} \begin{pmatrix} 
            1 \\ 
            0 
        \end{pmatrix} = \begin{pmatrix} 
            0 \\ 
            i
        \end{pmatrix} = i|1\rangle\\
        Y|1\rangle &= \begin{pmatrix} 
            0 & -i \\
            i & 0 
        \end{pmatrix} \begin{pmatrix} 
            0 \\ 
            1 
        \end{pmatrix} = \begin{pmatrix} 
            -i \\ 
            0 
        \end{pmatrix} = -i|0\rangle
    \end{align}
    $$




\subsection{Conmutación y Anticonmutación}

En el álgebra de matrices, el orden de la multiplicación importa. Dados dos operadores $A$ y $B$:
\begin{itemize}
    \item Decimos que $A$ y $B$ \textbf{conmutan} (\textit{commute}) si el orden no altera el producto: $AB = BA$, lo que equivale a que su conmutador sea cero ($[A, B] = AB - BA = 0$). En mecánica cuántica, dos observables que conmutan pueden diagonalizarse simultáneamente, lo que significa físicamente que podemos medir ambos sin que la medición de uno perturbe el resultado del otro.
    \item Decimos que $A$ y $B$ \textbf{anticonmutan} (\textit{anticommute}) si al invertir el orden aparece un signo negativo: $AB = -BA$, lo que equivale a que su anticonmutador sea cero ($\{A, B\} = AB + BA = 0$).
\end{itemize}

Calculemos a mano el producto entre $X$ y $Z$ en ambos órdenes para verificar esta propiedad esencial:
\begin{align}
XZ &= \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} (0)(1)+(1)(0) & (0)(0)+(1)(-1) \\ (1)(1)+(0)(0) & (1)(0)+(0)(-1) \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \\
ZX &= \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} (1)(0)+(0)(1) & (1)(1)+(0)(0) \\ (0)(0)+(-1)(1) & (0)(1)+(-1)(0) \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}.
\end{align}
Comparando ambas matrices resultantes, observamos que todas sus entradas tienen signos opuestos; por lo tanto, $XZ = -ZX$. De manera análoga, cualquier par de matrices de Pauli distintas ($X, Y, Z$) anticonmutan entre sí:
\begin{equation}
XY = -YX, \qquad YZ = -ZY, \qquad ZX = -XZ,
\end{equation}
mientras que toda matriz de Pauli conmuta consigo misma y con la identidad $I$.

\section{Sistemas de Múltiples Qubits: El Producto Tensorial}

Un código corrector de errores protege información utilizando varios qubits físicos simultáneamente. Para describir matemáticamente un sistema compuesto por $n$ qubits, necesitamos la operación conocida como \textbf{producto tensorial} (\textit{tensor product}), denotado por el símbolo $\otimes$.

\subsection{Construcción del Espacio Compuesto}

Si un qubit vive en un espacio vectorial de dimensión $2$, el espacio de Hilbert de dos qubits se construye mediante el producto tensorial $\mathbb{C}^2 \otimes \mathbb{C}^2$, cuya dimensión se multiplica: $2 \times 2 = 4$. Para $n$ qubits, la dimensión del espacio total crece exponencialmente como $2^n$.

Dado un primer qubit en el estado $|\psi\rangle = \alpha|0\rangle + \beta|1\rangle$ y un segundo qubit en el estado $|\phi\rangle = \gamma|0\rangle + \delta|1\rangle$, el estado combinado del sistema de dos qubits es $|\psi\rangle \otimes |\phi\rangle$. El producto tensorial es bilineal y distributivo, operando exactamente igual que la multiplicación algebraica de binomios, pero respetando el orden posicional de los qubits (el primer símbolo siempre corresponde al qubit 1 y el segundo al qubit 2):
\begin{align}
|\psi\rangle \otimes |\phi\rangle &= (\alpha|0\rangle + \beta|1\rangle) \otimes (\gamma|0\rangle + \delta|1\rangle) \nonumber \\
&= \alpha\gamma (|0\rangle \otimes |0\rangle) + \alpha\delta (|0\rangle \otimes |1\rangle) + \beta\gamma (|1\rangle \otimes |0\rangle) + \beta\delta (|1\rangle \otimes |1\rangle).
\end{align}
Por convención tipográfica, abreviamos $|0\rangle \otimes |0\rangle$ como $|00\rangle$, $|0\rangle \otimes |1\rangle$ como $|01\rangle$, y así sucesivamente. De este modo, los cuatro vectores de la base computacional para dos qubits son $\{|00\rangle, |01\rangle, |10\rangle, |11\rangle\}$. Cuando tenemos cinco qubits en el estado base cero, escribimos:
\begin{equation}
|00000\rangle = |0\rangle \otimes |0\rangle \otimes |0\rangle \otimes |0\rangle \otimes |0\rangle,
\end{equation}
que representa un único vector columna de dimensión $2^5 = 32$ con un $1$ en su primera entrada y treinta y un ceros en las restantes.

Es importante notar que existen estados en el espacio compuesto que no pueden factorizarse como un producto tensorial simple $|\psi\rangle \otimes |\phi\rangle$ de estados individuales. El ejemplo paradigmático es el estado de Bell:
\begin{equation}
|\Phi^+\rangle = \frac{1}{\sqrt{2}}|00\rangle + \frac{1}{\sqrt{2}}|11\rangle.
\end{equation}
En este estado, los dos qubits están maximalmente entrelazados: ninguno posee un estado puro independiente por sí solo, pero sus resultados de medición están perfectamente correlacionados.

\subsection{Operadores sobre Múltiples Qubits y Peso de un Operador}

Cuando queremos aplicar un operador distinto a cada qubit de un sistema de $n$ qubits, formamos el producto tensorial de $n$ operadores individuales. Por ejemplo, en un sistema de $5$ qubits, el operador:
\begin{equation}
M_1 = X \otimes Z \otimes Z \otimes X \otimes I
\end{equation}
indica que aplicamos $X$ al primer qubit, $Z$ al segundo, $Z$ al tercero, $X$ al cuarto e $I$ (ninguna acción) al quinto. En la notación compacta de Gottesman, se omiten los símbolos $\otimes$ entre operadores y se escribe simplemente $XZZXI$, o bien se indican mediante subíndices los qubits sobre los que actúan operadores no triviales: $X_1 Z_2 Z_3 X_4$.

La regla operativa fundamental para aplicar un operador compuesto a un estado compuesto es que \textbf{cada matriz actúa exclusivamente sobre el qubit que ocupa su misma posición}:
\begin{equation}
(A_1 \otimes A_2 \otimes \dots \otimes A_n) (|\psi_1\rangle \otimes |\psi_2\rangle \otimes \dots \otimes |\psi_n\rangle) = (A_1|\psi_1\rangle) \otimes (A_2|\psi_2\rangle) \otimes \dots \otimes (A_n|\psi_n\rangle).
\end{equation}
Además, cualquier factor escalar (como un signo $-1$ o un factor $i$) que surja en cualquiera de los qubits individuales se factoriza y se extrae al frente de todo el producto tensorial, ya que es una propiedad global del estado compuesto.

Veamos un ejemplo completo paso a paso para consolidar esta mecánica. Calculemos la acción del operador $M_1 = X \otimes Z \otimes Z \otimes X \otimes I$ sobre el estado $|01001\rangle$:
\begin{align}
M_1 |01001\rangle &= (X|0\rangle) \otimes (Z|1\rangle) \otimes (Z|0\rangle) \otimes (X|0\rangle) \otimes (I|1\rangle) \nonumber \\
&= |1\rangle \otimes (-|1\rangle) \otimes |0\rangle \otimes |1\rangle \otimes |1\rangle \nonumber \\
&= - (|1\rangle \otimes |1\rangle \otimes |0\rangle \otimes |1\rangle \otimes |1\rangle) = -|11011\rangle.
\end{align}
Obsérvese que la aplicación de $M_1$ sobre un estado de $5$ qubits devuelve otro estado de $5$ qubits (no un sistema de $10$ qubits). Asimismo, si aplicamos dos operadores sucesivamente, como en $M_1 M_2 |\psi\rangle$, la multiplicación matricial se evalúa estrictamente de derecha a izquierda: primero $M_2$ transforma al vector $|\psi\rangle$, y luego $M_1$ actúa sobre el vector resultante.

Finalmente, definimos un concepto métrico indispensable en la teoría de códigos: el \textbf{peso de un operador} (\textit{weight of an operator}), denotado como $\text{wt}(P)$. El peso de un operador de Pauli de $n$ qubits es simplemente el número de posiciones en las que actúa una matriz distinta de la identidad $I$ (es decir, cuántas matrices $X, Y$ o $Z$ contiene). Por ejemplo, el operador $M_1 = X \otimes Z \otimes Z \otimes X \otimes I$ tiene peso $\text{wt}(M_1) = 4$, mientras que un error aislado en el primer qubit, $E = X \otimes I \otimes I \otimes I \otimes I$, tiene peso $\text{wt}(E) = 1$.

\section{Discretización de Errores y Códigos Clásicos}

En la sección introductoria planteamos una paradoja aparente: los errores físicos en un sistema cuántico son continuos (rotaciones arbitrarias), mientras que las matrices de Pauli forman un conjunto discreto. ¿Cómo es posible corregir cualquier error continuo usando únicamente operadores de Pauli?

\subsection{Por qué Bastan las Matrices de Pauli para Modelar Errores}

La clave matemática reside en que las cuatro matrices $\{I, X, Y, Z\}$ forman una \textbf{base completa} para el espacio vectorial de todas las matrices complejas de $2 \times 2$. Esto significa que \textit{cualquier} operador lineal arbitrario $E$ que represente una interacción de ruido sobre un solo qubit puede escribirse exactamente como una combinación lineal de las matrices de Pauli:
\begin{equation}
E = c_I I + c_X X + c_Y Y + c_Z Z,
\end{equation}
donde $c_I, c_X, c_Y, c_Z$ son coeficientes complejos.

Cuando el error continuo $E$ afecta a un qubit en el estado $|\psi\rangle$, el estado resultante es una superposición:
\begin{equation}
E|\psi\rangle = c_I (I|\psi\rangle) + c_X (X|\psi\rangle) + c_Y (Y|\psi\rangle) + c_Z (Z|\psi\rangle).
\end{equation}
Como veremos en detalle en los capítulos siguientes, cuando ejecutamos el circuito de diagnóstico (extracción de síndrome) midiendo unos qubits auxiliares llamados \textbf{ancillas}, el acto de medir proyecta esta superposición continua hacia uno de los términos discretos: el sistema colapsa o bien al estado sin error ($I|\psi\rangle$), o bien a un error puro de bit ($X|\psi\rangle$), de fase ($Z|\psi\rangle$) o combinado ($Y|\psi\rangle$). A este fenómeno fundamental se le conoce como \textbf{discretización de errores}. En consecuencia, si diseñamos un código cuántico capaz de corregir los errores discretos de Pauli $X$, $Y$ y $Z$, el código corregirá automáticamente cualquier error continuo arbitrario.

\subsection{Conexión con los Códigos Lineales Clásicos}

Antes de construir códigos cuánticos, Gottesman recuerda la estructura de los códigos lineales clásicos, pues los códigos estabilizadores son su generalización directa al ámbito no conmutativo.

En la teoría clásica de la información, trabajamos sobre el cuerpo finito binario $\mathbb{F}_2 = \{0, 1\}$, donde la suma se realiza módulo $2$ (operación lógica XOR: $1 \oplus 1 = 0$). Un código lineal clásico $C$ con parámetros $[n, k, d]$ codifica un mensaje de $k$ bits en una palabra de código (\textit{codeword}) de $n$ bits físicos, formando un subespacio vectorial de dimensión $k$ dentro de $\mathbb{F}_2^n$.

Un código lineal clásico se define mediante su \textbf{matriz de comprobación de paridad} (\textit{parity-check matrix}) $H$, de dimensiones $(n-k) \times n$. Un vector binario $\vec{v} \in \mathbb{F}_2^n$ pertenece al código $C$ si y solo si satisface las $n-k$ ecuaciones de paridad simultáneamente:
\begin{equation}
H \vec{v} = \vec{0} \pmod 2.
\end{equation}
Si ocurre un error representado por un vector binario $\vec{e} \in \mathbb{F}_2^n$ (donde un $1$ indica qué bit se invirtió), el vector recibido es $\vec{r} = \vec{v} \oplus \vec{e}$. Al multiplicar por la matriz $H$, obtenemos el \textbf{síndrome} $\vec{s}$:
\begin{equation}
\vec{s} = H\vec{r} = H(\vec{v} \oplus \vec{e}) = H\vec{v} \oplus H\vec{e} = H\vec{e} \pmod 2.
\end{equation}
El síndrome $\vec{s}$ depende exclusivamente del error $\vec{e}$ y no revela nada sobre qué palabra de código $\vec{v}$ estaba almacenada.

La \textbf{distancia} $d$ del código es el peso mínimo (número de unos) de una palabra de código no nula. Un código de distancia $d$ puede detectar cualquier error de peso hasta $d-1$ y corregir cualquier error de peso hasta $t = \lfloor (d-1)/2 \rfloor$.

\subsection{El Código de Repetición Cuántico de 3 Qubits}

Para ilustrar cómo se traslada esta lógica al mundo cuántico sin violar el teorema de no clonación ni colapsar la superposición, consideremos el ejemplo elemental que prepara el terreno para el Capítulo 2: proteger un qubit arbitrario $|\psi\rangle = \alpha|0\rangle + \beta|1\rangle$ contra un único error de tipo $bit-flip$ ($X$).

En lugar de clonar $|\psi\rangle$, mapeamos los estados de la base computacional a estados codificados de tres qubits:
\begin{equation}
|0\rangle \longrightarrow |\overline{0}\rangle = |000\rangle, \qquad |1\rangle \longrightarrow |\overline{1}\rangle = |111\rangle.
\end{equation}
Por linealidad, el estado lógico codificado es el estado entrelazado:
\begin{equation}
|\overline{\psi}\rangle = \alpha|000\rangle + \beta|111\rangle.
\end{equation}
Obsérvese que $|\overline{\psi}\rangle$ no es igual a $|\psi\rangle \otimes |\psi\rangle \otimes |\psi\rangle$; no hemos violado el teorema de no clonación. Ahora bien, si queremos saber si ocurrió un error $X$ en alguno de los tres qubits, \textbf{no} debemos medir los qubits individualmente, pues al hacerlo colapsaríamos la superposición $\alpha|000\rangle + \beta|111\rangle$ destruyendo los coeficientes $\alpha$ y $\beta$.

En su lugar, medimos únicamente la \textbf{paridad} entre pares de qubits utilizando los operadores de Pauli $Z_1 Z_2 = Z \otimes Z \otimes I$ y $Z_2 Z_3 = I \otimes Z \otimes Z$. Comprobemos cómo actúan estos dos operadores sobre cualquier estado válido $|\overline{\psi}\rangle$ sin error:
\begin{align}
(Z_1 Z_2) |\overline{\psi}\rangle &= \alpha (Z|0\rangle \otimes Z|0\rangle \otimes I|0\rangle) + \beta (Z|1\rangle \otimes Z|1\rangle \otimes I|1\rangle) \nonumber \\
&= \alpha |000\rangle + \beta (-|1\rangle \otimes -|1\rangle \otimes |1\rangle) = \alpha|000\rangle + \beta|111\rangle = +1 |\overline{\psi}\rangle.
\end{align}
De igual manera, $(Z_2 Z_3)|\overline{\psi}\rangle = +1 |\overline{\psi}\rangle$. Ambos operadores tienen eigenvalor $+1$ para todo el subespacio codificado: ambos \textbf{estabilizan} al código.

Supongamos ahora que ocurre un error $bit-flip$ en el primer qubit, representado por el operador $E = X_1 = X \otimes I \otimes I$. El estado corrompido es:
\begin{equation}
|\psi_{\text{err}}\rangle = X_1 |\overline{\psi}\rangle = \alpha|100\rangle + \beta|011\rangle.
\end{equation}
Si medimos el operador $Z_1 Z_2$ sobre este estado corrompido (utilizando un qubit ancilla para no tocar los datos directamente), obtenemos:
\begin{align}
(Z_1 Z_2) |\psi_{\text{err}}\rangle &= \alpha (Z|1\rangle \otimes Z|0\rangle \otimes I|0\rangle) + \beta (Z|0\rangle \otimes Z|1\rangle \otimes I|1\rangle) \nonumber \\
&= \alpha (-|100\rangle) + \beta (-|011\rangle) = -1 |\psi_{\text{err}}\rangle.
\end{align}
El eigenvalor de $Z_1 Z_2$ ha cambiado de $+1$ a $-1$, mientras que el eigenvalor de $Z_2 Z_3$ permanece en $+1$. Este par de resultados $(-1, +1)$ constituye el \textbf{síndrome cuántico}. Nos indica con certeza absoluta que el error ocurrió en el primer qubit y, lo más extraordinario, deja intacta la superposición original con sus amplitudes $\alpha$ y $\beta$. Bastará aplicar la compuerta $X_1$ para restaurar el estado $|\overline{\psi}\rangle$.

\begin{table}[h!]
\centering
\caption{Tabla de síndromes para el código cuántico de repetición de 3 qubits frente a errores $X$.}
\vspace{0.5em}
\begin{tabular}{@{}lccc@{}}
\toprule
\textbf{Error ocurrido ($E$)} & \textbf{Eigenvalor de $Z_1 Z_2$} & \textbf{Eigenvalor de $Z_2 Z_3$} & \textbf{Acción de recuperación} \\
\midrule
Sin error ($I \otimes I \otimes I$) & $+1$ & $+1$ & Ninguna ($I$) \\
Error en qubit 1 ($X_1$) & $-1$ & $+1$ & Aplicar $X_1$ \\
Error en qubit 2 ($X_2$) & $-1$ & $-1$ & Aplicar $X_2$ \\
Error en qubit 3 ($X_3$) & $+1$ & $-1$ & Aplicar $X_3$ \\
\bottomrule
\end{tabular}
\end{table}

Este ejemplo contiene en germen toda la filosofía de la tesis de Daniel Gottesman. En lugar de rastrear las amplitudes exponenciales $\alpha$ y $\beta$ del vector de estado, podemos definir un código cuántico por el conjunto de operadores de Pauli que lo estabilizan ($Z_1 Z_2$ y $Z_2 Z_3$) y diagnosticar los errores analizando si anticonmutan con dichos estabilizadores. En el Capítulo 2 formalizaremos esta idea construyendo el \textbf{Grupo de Pauli} $\mathcal{P}_n$ y los \textbf{Subgrupos Estabilizadores} $S$.
