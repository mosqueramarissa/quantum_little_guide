# Preliminares
## 0.1 Números complejos

La mecánica cuántica se rige sobre el cuerpo de los números complejos, $\mathbb{C}$. Un número complejo es la combinación de un número real con un imagainario. Mientras un número real es cualquier numéro que puedas pensar, como:

$$ 1, \quad 13.5, \quad -0.768, \quad \frac{3}{2}, \quad \sqrt{2}$$

Los números imaginarios son aquellos que cuándo se elevan al cuadrado dan un resultado *negativo*. La unidad de un número imaginario es $i$

$$i = \sqrt{-1}$$

Cuando elevamos $i$ al cudrado sucecede lo siguiente:

$$i^2 = -1$$

Volviendo a los números complejo, así se ven,

$$ 1 + i, \quad 43 + 2i, \quad 0.95 - 3.2i, \quad -2 + \pi i$$

Entonces, ya tenemos nuestra primera definición:

!!! note "Definición 1"
    
    Un número complejo $z$ es definido como

    $$\begin{equation}
    z = x + yi
    \end{equation}$$

    Donde $x, y \in \mathbb{R}$ e $i$ es la unidad imaginaria. Nos referimos a la parte real $\mathbb{R}$ y a la imaginaria de $z$ usando *Re* e *Im* de esta manera:

    $$\begin{align}
    Re(z) = x \quad \text{and} \quad Im(z) &= y
    \end{align}$$


Por lo tanto, los números complejos se expresan como $z = Re(z) + iIm(z)$

También es común representar los números complejos $z$ con el punto $(x, y) = (Re(z), Im(z))$ en el plano x,y; donde $Re(z)$ e $Im(z)$ serán llamadas **coordinadas rectangulares** de $z$. En estos diagrmas, el eje-x será llamado el *eje real* y el eje-y será llamado el *eje imaginario*

<figure markdown="span">
    ![Números complejos cómo puntos sobre el plano](figures/figura1.svg)
    <figcaption>Representación de números complejos cómo puntos sobre el plano-xy.</figcaption>
</figure>


Una herramienta fundamental en la computación cuántica es el conjugado complejo, denotado como $z^*$, el cual invierte el signo de la parte imaginaria.

$$\begin{equation}
    z^* = x - yi
\end{equation}$$

En en plano complejo, el módulo es la distancia de un punto $(x, y)$ al origen $(0, 0)$. Este mismo concepto, nos permite calcular probabilidades en sistemas cuánticos. Se define como el producto del número por su conjugado complejo:

$$\begin{align}
    |z|^2 = z z^* &= x^2 + y^2\\
    |z| &= \sqrt{x^2 + y^2}
\end{align}$$

<figure markdown="span">
    ![Módulo sobre el plano](figures/figura2.svg)
    <figcaption>Representación del módulo sobre el plano-xy.</figcaption>
</figure>


Un punto $(x, y)$ en el plano-x,y también tiene coordenadas polares $(r, \theta)$, donde $r$ *(coordenada radial)* es la distancia al origen y $\theta$ *(coordenada angular)* es el ángulo entre el eje-x positivo y el segmento $\bar{OP}$ midiendo en sentido antihorario. Por lo tanto, se puede asignar a un número complejo $z = x + iy$ la coordenada polar del $P = (x,y)$ y viceversa.

<figure markdown="span">
    ![Polares sobre el plano](figures/figura3.svg)
    <figcaption>Representación coordenadas polares sobre el plano-xy.</figcaption>
</figure>


Las ecuaciones que permiten hallar las coordenadas polares de un número complejo $z$ a partir de sus coordenadas rectangulares $(x, y)$ se muestran a continuación:

Si $z = x + iy \neq 0$, establecemos

$$\begin{equation}
    r = |z| = \sqrt{x^2 + y^2}
\end{equation}$$


$$\begin{equation}
    \theta = \begin{cases}
        \tan^{-1} \frac{y}{x}, & \text{si } x > 0 \\
        \tan^{-1} \frac{y}{x} + \pi, & \text{si } x < 0 \\
        \pm \frac{\pi}{2}, & \text{si } x = 0
        \end{cases}
\end{equation}$$


Como podemos observar la coordenada radial de un número complejo es su módulo  y $\theta$ es la fase. Las fases relativas entre estados cuánticos son responsables de fenómenos como la interferencia, la cual es base para los algoritmos cuánticos acelerados. Voy a intentar hacer un apartado llamado glosario donde estarán, además de conceptos claves, funciones importantes. Ahora, si quisiesen pasar de coordenadas polares $(r, \theta)$ a las rectagunlares $(x, y)$ de un número complejo, se utilizaría la fórmula de Euler,


$$
\begin{equation}
x = r \cos \theta = |z| \cos \theta \qquad \qquad y = r \sin \theta = |z| \sin \theta
\end{equation}
$$


También podmos utilizar esta fórmula para deducir la forma polar de $z$

$$
\begin{equation}
z = r(\cos \theta + i \sin \theta) = |z|(\cos \theta + i \sin \theta)
\end{equation}
$$

!!! note "Definición 2 "

    Para cualquier número complejo $z$, su función exponencial se define como

    $$
    \begin{equation}
       e^z = \sum^{\infty}_{n=0} \frac{x^n}{n!} = 1 + z + \frac{z^2}{2!} + \frac{z^3}{3!} + \frac{z^4}{4!} + \dots 
    \end{equation}
    $$

    FORMULA DE EULER - Un número complejo $z$ con coordenadas polares $(r, \theta)$ puede ser expresado de la siguiente manera


    $$
    \begin{equation}
        z = r e^{i\theta} \qquad \text{or} \qquad z = |z| e^{i\theta} \label{eq:euler}
    \end{equation}
    $$

    denominada la forma exponencial de $z$


Como ejercicio intenten hacer la demostración $\eqref{eq:euler}$ para $z=i\theta$ y utlizando la recurrencia de las potencias de la unidad imaginaria. La respuesta va a estar en el apartado llamado *Proofs*


---
## 0.2 Notación bra-ket

El lenguaje riguroso de la computación cuántica es el álgebra lineal sobre espacios vectoriales complejos, conocidos como espacios de Hilbert, como ya habíamos consolidado. Para evitar confusiones posteriores, es indispensable dominar la notación introducida por Paul Dirac, llamada *notación bra-ket*.

En la notación de Dirac, un vector columna se escribe dentro de un símbolo llamado **ket**: $|\psi\rangle$. El símbolo dentro del ket ($\psi$, $0$, $1$) funciona como una etiqueta que identifica al vector.

Para un solo qubit, el espacio de estados es un espacio vectorial complejo bidimensional ($\mathbb{C}^2$). Elegimos dos vectores fundamentales, linealmente independientes y de longitud unitaria, que constituyen la base computacional. Estos dos *basis states* se definen explícitamente como:

$$
\begin{equation}
    |0\rangle = \begin{pmatrix} 
        1 \\
        0
    \end{pmatrix}, \qquad |1\rangle = \begin{pmatrix}
        0 \\ 
        1 
    \end{pmatrix}
\end{equation}
$$

Es crucial no confundir la etiqueta $0$ dentro de $|0\rangle$ con el número escalar cero o con el vector nulo $\vec{0} = \begin{pmatrix}
0 \\
0 
\end{pmatrix}$. El ket $|0\rangle$ es un vector perfectamente válido de norma uno que representa el análogo cuántico del estado clásico $0$.

Un *estado puro* (pure state) de un qubit es cualquier vector unitario $|\psi\rangle$ que puede escribirse como una combinación lineal o superposición de los estados de la base computacional:

$$
\begin{equation}
    |\psi\rangle = \alpha |0\rangle + \beta |1\rangle = \alpha \begin{pmatrix}
    1 \\ 
    0
    \end{pmatrix} + \beta \begin{pmatrix} 
    0 \\
    1 
    \end{pmatrix} = \begin{pmatrix} 
    \alpha \\
    \beta    
    \end{pmatrix}
\end{equation}
$$

donde $\alpha$ y $\beta$ son números complejos denominados *amplitudes de probabilidad* (probability amplitudes). De acuerdo con la regla de Born, si medimos el qubit en la base computacional, la probabilidad de obtener el resultado $0$ es $|\alpha|^2$ y la probabilidad de obtener $1$ es $|\beta|^2$. Como la suma de probabilidades debe ser igual a 1, todo estado físico debe cumplir la condición de normalización:

$$
\begin{equation}
    |\alpha|^2 + |\beta|^2 = 1.
\end{equation}
$$

Además de la magnitud de las amplitudes, importa el signo o factor complejo que relaciona ambos términos. Por ejemplo, consideremos los dos estados siguientes:

$$
\begin{equation}
|+\rangle = \frac{1}{\sqrt{2}}|0\rangle + \frac{1}{\sqrt{2}}|1\rangle, \qquad |-\rangle = \frac{1}{\sqrt{2}}|0\rangle - \frac{1}{\sqrt{2}}|1\rangle.
\end{equation}
$$

En ambos casos, la probabilidad de medir $0$ o $1$ es exactamente $(1/\sqrt{2})^2 = 1/2 = 50\%$. Sin embargo, son estados físicamente distintos debido al signo menos frente a $|1\rangle$ en el estado $|-\rangle$. A este signo o factor complejo relativo entre los términos de una superposición se le llama *fase relativa* (relative phase), y gobierna cómo interfieren los estados cuánticos.


---
## 0.3 Daggers

El operador "daga" (dagger), denotado por el símbolo $\dagger$, es fundamental para conectar kets con bras y operadores con sus adjuntos. Matemáticamente, representa la operación de transposición conjugada (o adjunto hermitiano).

Para cualquier matriz $A$, su matriz adjunta $A^\dagger$ se define tomando la matriz transpuesta y aplicando el conjugado complejo a cada una de sus entradas:

$$A^\dagger = (A^T)^*$$

Como se estableció en la notación de Dirac, aplicar la operación daga a un ket produce el bra correspondiente, y viceversa:

$$
(|\psi\rangle)^\dagger = \langle\psi|
$$

$$
(\langle\psi|)^\dagger = |\psi\rangle
$$

**Propiedades de la operación $\dagger$:**
Al aplicar la operación daga sobre productos de matrices o vectores, el orden de los elementos se invierte. Para operadores $A$ y $B$, y escalares complejos $c$:
* $(cA)^\dagger = c^* A^\dagger$
* $(A B)^\dagger = B^\dagger A^\dagger$
* $(A |\psi\rangle)^\dagger = \langle\psi| A^\dagger$

Esta operación es clave para definir operadores Hermitianos y matrices unitarias, los cuales son los bloques constructores de la evolución de sistemas cuánticos.

---
## 0.4 Operators

En mecánica cuántica, los cambios y transformaciones sobre los estados de un sistema se describen mediante operadores lineales. Un operador lineal $A$ actúa sobre el espacio de Hilbert $\mathcal{H}$, tomando un estado ket y mapeándolo a otro:

$$A|\psi\rangle = |\phi\rangle$$

Matricialmente, si el espacio de estados tiene dimensión $n$, el operador se representa como una matriz compleja de $n \times n$. Existen dos clases de operadores que son de vital importancia en la información cuántica:

**Operadores Unitarios ($U$)**
Garantizan que la evolución de un sistema cuántico cerrado conserve la normalización de las probabilidades. Se definen por la propiedad de que su adjunto es igual a su inversa:

$$U^\dagger U = U U^\dagger = I$$

Donde $I$ es la matriz identidad. Las compuertas cuánticas (como la compuerta Hadamard o Pauli-X) son, por definición, operadores unitarios.

**Operadores Hermitianos (o Auto-adjuntos)**
Representan variables observables físicamente mensurables (como la energía, la posición, o el espín). Un operador $H$ es Hermitiano si es igual a su propio adjunto:

$$H = H^\dagger$$

Esta propiedad asegura que los resultados de cualquier medición cuántica sean siempre valores reales.

---
## 0.5 Eigenvalores y eigenvectores

En álgebra lineal, dado un operador cuadrado $M$ y un vector no nulo $|v\rangle$, si al aplicar la matriz sobre el vector obtenemos el mismo vector multiplicado por un escalar $\lambda$, escribimos:

$$
\begin{equation}
    M|v\rangle = \lambda |v\rangle.
\end{equation}
$$

En esta ecuación, $|v\rangle$ recibe el nombre de *eigenvector* (vector propio) de $M$, y el escalar $\lambda$ recibe el nombre de *eigenvalor* (valor propio) asociado. Al conjunto de todos los eigenvectores que comparten un mismo eigenvalor $\lambda$ se le llama *eigenespacio* (eigenspace).

Observando los cálculos anteriores para la matriz $Z$:

$$
\begin{equation}
    Z|0\rangle = (+1)|0\rangle, \qquad Z|1\rangle = (-1)|1\rangle,
\end{equation}
$$

vemos inmediatamente que $|0\rangle$ es un eigenvector de $Z$ con eigenvalor $+1$, y $|1\rangle$ es un eigenvector de $Z$ con eigenvalor $-1$. Cuando un operador $M$ deja un estado completamente invariante; es decir, cuando el eigenvalor es estrictamente $+1$ ($M|\psi\rangle = |\psi\rangle$), decimos que el operador $M$ *estabiliza* (stabilizes) al estado $|\psi\rangle$.

Una matriz cuadrada $M$ se dice *diagonalizable* si existe una base formada íntegramente por sus eigenvectores; en esa base, la matriz se representa con sus eigenvalores en la diagonal principal y ceros fuera de ella. Las matrices de Pauli son matrices hermíticas ($M^\dagger = M$) y unitarias ($M^\dagger M = I$). Por el teorema espectral, todo operador hermítico es diagonalizable, tiene eigenvalores reales (para $X, Y, Z$ sus eigenvalores son siempre $+1$ y $-1$) y sus eigenvectores correspondientes a distintos eigenvalores son siempre ortogonales entre sí. Además, si hablamos de la matrices de Pauli elevadas al cuadrado, estas son iguales a la identidad:

$$
\begin{equation}
    X^2 = Y^2 = Z^2 = I.
\end{equation}
$$

---
## 0.6 Espacio vectorial

En el mundo de la física, se utilizan los vectores euclidianos para representar magnitudes físicas como lo son la velocidad y la fuerza. Nosotros podemos sumar dos velocidades, el resultado será una tercera velocidad y también sabemos que la multiplicación de un vector de velocidad con cualquier número real (un escalar) es otro vector de velocidad. Por lo tanto una combinación lineal de vectores es otro vector. Entonces, ¿qué es un vector? 

!!! note "Definición 3"
    
    Sea $\mathcal{V}$ un conjunto de elementos denominados *vectores* que satisfacen los siguentes axiomas.

    **(A)** Cada par, $x$ y $y$, de vectores en $\mathcal{V}$ le corresponde un vector $x + y$, llamado la *cerradura bajo la suma*, de tal manera que

    1. la adición es conmutativa, $x + y = y + x$,
    2. la adición es asociativa, $x + (y + z) = (x + y) + z$,
    3. existe en $\mathcal{V}$ un único vector $0$ (llamado el *vector cero*) tal que $x + 0 = x$ para todo vector $x$, y
    4. para cada $x$ en $\mathcal{V}$ existe un elemento $-x$ en $\mathcal{V}$ tal que $x + (-x) = 0$.
   
    **(B)** Cada par, $\alpha$ y $x$, donde $\alpha$ es un escalar y $x$ es un vector en $\mathcal{V}$, le corresponde un vector $\alpha x$ en $\mathcal{V}$, llamado el *cerradura bajo multiplicación escalar* de $\alpha$ y $x$, de tal manera que

    1. la multiplicación por escalares es asociativa, $\alpha(\beta x) = (\alpha\beta)x$, y
    2. $1x = x$ para todo vector $x$.

    **(C)** 
    
    1. La multiplicación por escalares es distributiva con respecto a la adición vectorial, $\alpha(x + y) = \alpha x + \alpha$ y, por último
    2. La multiplicación por vectores es distributiva con respecto a la adición escalar, $(\alpha + \beta) x = \alpha x + \beta x$

En nuestro caso, dónde los escalares pertenecen a los números complejos $\mathbb{C}$, trabajamos en un espacio vectorial complejo. En computación cuántica, se trabaja específicamente con espacios de Hilbert de dimensión finita, que son espacios vectoriales complejos dotados de un producto interno.

Para definir un sistema, requerimos establecer una base. Los estados base son vectores linealmente independientes que componen el espacio vectorial de tal manera que cualquier vector del sistema puede ser expresado como una combinación lineal de ellos. Si un espacio tiene dimensión $n$, una base estará conformada exactamente por $n$ vectores $\{v_1, v_2, \dots, v_n\}$.

Un vector genérico en el espacio puede escribirse como una matriz columna (en un espacio de dimensión 2, correspondiente a un qubit):

$$
v = \begin{pmatrix} v_1 \\ v_2 \end{pmatrix}
$$

### 0.6.1 Producto Interno y Ortogonalidad
Para cada vector columna $|\psi\rangle$ (un *ket*), existe un vector fila correspondiente llamado *bra*, denotado como $\langle\psi|$. Matemáticamente, el bra se obtiene tomando la matriz transpuesta del ket y aplicando el conjugado complejo a cada una de sus entradas (operación conocida como adjunta o *dagger*, $|\psi\rangle^\dagger$):

$$
\begin{equation}
    \text{Si } |\psi\rangle = \begin{pmatrix} 
        \alpha \\ 
        \beta 
    \end{pmatrix}, \quad \text{entonces } \langle\psi| = |\psi\rangle^\dagger = \begin{pmatrix} 
        \alpha^* & \beta^* 
    \end{pmatrix},
\end{equation}
$$

donde $\alpha^*$ denota el complejo conjugado de $\alpha$. Para los estados de la base computacional, cuyas entradas son reales, tenemos simplemente:

$$
\begin{equation}
    \langle 0| = \begin{pmatrix}
        1 & 0 
    \end{pmatrix}, \qquad \langle 1| = \begin{pmatrix} 
        0 & 1 
    \end{pmatrix}.
\end{equation}
$$

Cuando juntamos un bra a la izquierda y un ket a la derecha, escribimos $\langle\phi|\psi\rangle$. Esta expresión representa el **producto interno* (inner product) entre ambos vectores, que se ejecuta multiplicando el vector fila $\langle\phi|$ por el vector columna $|\psi\rangle$, produciendo un único número complejo:

$$
\begin{equation}
    \langle\phi|\psi\rangle = \begin{pmatrix} 
        \gamma^* & \delta^* 
    \end{pmatrix} \begin{pmatrix} 
        \alpha \\ 
        \beta 
    \end{pmatrix} = \gamma^*\alpha + \delta^*\beta.
\end{equation}
$$

Dos estados cuánticos $|\phi\rangle$ y $|\psi\rangle$ se dicen **ortogonales** (orthogonal) si su producto interno es estrictamente igual a cero: $\langle\phi|\psi\rangle = 0$. Físicamente, la ortogonalidad significa que ambos estados son completamente distinguibles mediante una medición adecuada. Comprobemos a mano que los estados de la base computacional son ortogonales y tienen norma uno:

$$
\begin{align}
    \langle 0|0\rangle &= \begin{pmatrix}
    1 & 0 
    \end{pmatrix} \begin{pmatrix} 
    1 \\
    0 
    \end{pmatrix} = (1)(1) + (0)(0) = 1, \\
    \langle 1|0\rangle &= \begin{pmatrix} 
    0 & 1 
    \end{pmatrix} \begin{pmatrix} 
    1 \\ 
    0 
    \end{pmatrix} = (0)(1) + (1)(0) = 0.
\end{align}
$$

Por cumplir ambas condiciones (ser ortogonales entre sí y tener longitud unitaria), decimos que $\{|0\rangle, |1\rangle\}$ forma una *base ortonormal*.

---
## 0.7 Geometría

La geometría de los espacios cuánticos se deriva de las propiedades del producto interno. A diferencia del espacio euclidiano clásico, la geometría cuántica abarca dimensiones complejas.

Para un sistema de dos niveles (un solo qubit), la restricción de normalización ($|\alpha|^2 + |\beta|^2 = 1$) y el hecho de que la fase global de un estado cuántico es inobservable (no afecta las probabilidades de medición), permiten parametrizar cualquier estado puro de un qubit usando dos ángulos reales, $\theta$ y $\varphi$:

$$|\psi\rangle = \cos\left(\frac{\theta}{2}\right)|0\rangle + e^{i\varphi}\sin\left(\frac{\theta}{2}\right)|1\rangle$$

Esta parametrización da lugar a la **esfera de Bloch**, una representación geométrica tridimensional donde todo estado puro corresponde a un punto en la superficie de una esfera unitaria. En esta geometría, la ortogonalidad tiene una representación visual peculiar: dos vectores ortogonales en el espacio de Hilbert complejo (donde $\langle\phi|\psi\rangle = 0$) se representan como puntos antípodas en polos opuestos de la esfera de Bloch (por ejemplo, los estados $|0\rangle$ y $|1\rangle$).

El valor absoluto del producto interno al cuadrado, $|\langle\phi|\psi\rangle|^2$, puede interpretarse geométricamente como la medida de la superposición (overlap) o la "cercanía" entre dos estados.

--
## 0.8 Outer products

Mientras que el producto interno (bra-ket, $\langle\phi|\psi\rangle$) resulta en un escalar, el producto externo (ket-bra) resulta en un operador lineal. 

El producto externo entre un ket $|\phi\rangle$ y un bra $\langle\psi|$ se denota como:

$$|\phi\rangle\langle\psi|$$

Para entender su funcionamiento, basta aplicarlo sobre un estado arbitrario $|\chi\rangle$. Por asociatividad del álgebra, el resultado es el vector $|\phi\rangle$ escalado por el número complejo resultante del producto interno $\langle\psi|\chi\rangle$:

$$(|\phi\rangle\langle\psi|)|\chi\rangle = |\phi\rangle(\langle\psi|\chi\rangle) = \langle\psi|\chi\rangle |\phi\rangle$$

**Proyectores y Relación de Completitud**
Un caso fundamental del producto externo es el proyector ortogonal sobre el subespacio definido por un estado normalizado $|\psi\rangle$, denotado como $P = |\psi\rangle\langle\psi|$. 

Si tomamos un conjunto completo de estados base ortonormales $\{|i\rangle\}$, la suma de sus productos externos forma la relación de completitud (o resolución de la identidad):

$$\sum_i |i\rangle\langle i| = I$$

Esta identidad es una herramienta algebraica indispensable que se inserta frecuentemente entre operadores para simplificar expresiones o realizar cambios de base en mecánia cuántica.

---
## 0.9 The trace

La traza de una matriz cuadrada $A$, denotada como $	ext{Tr}(A)$, se define como la suma de los elementos de su diagonal principal. En notación de Dirac con respecto a una base ortonormal $\{\vert{}i\rangle\}$:

$$	ext{Tr}(A) = \sum_i \langle i\vert{}A\vert{}i\rangle$$

Una de las propiedades más importantes de la traza en la mecánica cuántica es su invarianza cíclica. Para matrices $A$, $B$ y $C$ (asumiendo que sus dimensiones permiten la multiplicación):

$$	ext{Tr}(ABC) = 	ext{Tr}(CAB) = 	ext{Tr}(BCA)$$

Esta propiedad es especialmente útil al evaluar productos externos. La traza del producto externo entre un ket y un bra resulta ser igual a su producto interno:

$$	ext{Tr}(\vert{}\psi\rangle\langle\phi\vert{}) = \langle\phi\vert{}\psi\rangle$$

La traza también es invariante bajo cambios de base (transformaciones unitarias), lo que significa que $	ext{Tr}(U A U^\dagger) = 	ext{Tr}(A)$, haciendo de la traza una herramienta independiente del sistema de coordenadas elegido.

---
## 0.10 Some useful identities

El producto tensorial ($\otimes$) es la operación matemática que nos permite unir varios sistemas cuánticos aislados. Al aplicar el producto tensorial, se multiplican las dimensiones de los qubits para formar un sistema compuesto más grande. Si tenemos un espacio $\mathcal{H}_A$ de dimensión $n$ y $\mathcal{H}_B$ de dimensión $m$, el espacio compuesto $\mathcal{H}_A \otimes \mathcal{H}_B$ tiene dimensión $nm$.

Algunas identidades fundamentales para manipular operadores y estados compuestos son:

1. **Distribución escalar:** $c(A \otimes B) = (cA) \otimes B = A \otimes (cB)$
2. **Producto mixto:** Para operadores $A, B, C, D$, se cumple que:
   $$(A \otimes B)(C \otimes D) = (AC) \otimes (BD)$$
3. **Aplicación sobre estados:** Cuando operadores actúan sobre estados compuestos:
   $$(A \otimes B)(\vert{}\psi\rangle \otimes \vert{}\phi\rangle) = (A\vert{}\psi\rangle) \otimes (B\vert{}\phi\rangle)$$
4. **Adjunto y Traza del producto tensorial:**
   $$(A \otimes B)^\dagger = A^\dagger \otimes B^\dagger$$
   $$	ext{Tr}(A \otimes B) = 	ext{Tr}(A)	ext{Tr}(B)$$

---
## 0.11 Probabilities

La conexión entre el formalismo matemático de la mecánica cuántica y el mundo físico observable se rige por la Regla de Born. 

Si medimos un estado cuántico $\vert{}\psi\rangle$ utilizando un conjunto de operadores de medición $\{M_m\}$, donde $m$ denota los posibles resultados, la probabilidad de obtener el resultado $m$ está dada por:

$$p(m) = \langle\psi\vert{} M_m^\dagger M_m \vert{}\psi\rangle$$

Para que estas probabilidades sean físicamente válidas, deben sumar a 1, lo que impone la condición de completitud sobre los operadores de medición: $\sum_m M_m^\dagger M_m = I$.

Si la medición se realiza sobre una base ortonormal específica, digamos $\{\vert{}m\rangle\}$, los operadores son proyectores de la forma $M_m = \vert{}m\rangle\langle m\vert{}$. La Regla de Born se reduce entonces a la amplitud de probabilidad al cuadrado:

$$p(m) = \vert{}\langle m\vert{}\psi\rangle\vert{}^2$$

Finalmente, el valor esperado (o promedio estadístico) de un observable descrito por un operador Hermitiano $A$ sobre un estado $\vert{}\psi\rangle$ se calcula de forma compacta como:

$$\langle A \rangle = \langle\psi\vert{}A\vert{}\psi\rangle$$

---
### Referencias bibliográficas
* Bahri-Nunziante, D. (2018). Complex Numbers. In Rutgers.edu (p. 28). https://sites.math.rutgers.edu/~jg1314/152/notes/complexnumbers.pdf
* Dirac, P. A. M. (1958). *The Principles of Quantum Mechanics* (4th ed.). Oxford University Press.
* Halmos, P. R. (1958). *Finite-Dimensional Vector Spaces*. Springer.
* Kaye, P., Laflamme, R., & Mosca, M. (2007). *An Introduction to Quantum Computing*. Oxford University Press. 
* Nielsen, M. A., & Chuang, I. L. (2010). *Quantum Computation and Quantum Information*. Cambridge University Press. 
* Pierce, Rod. (2026). "Complex Numbers". Math Is Fun. Retrieved 22 Sep 2026 from https://www.mathsisfun.com/numbers/complex-numbers.html
* Rieffel, E. G., & Polak, W. H. (2011). *Quantum Computing: A Gentle Introduction*. MIT Press. (Capítulo 2: Quantum Mechanics Basics).
* Shankar, R. (1994). *Principles of Quantum Mechanics* (2nd ed.). Springer. (Capítulo 1: Mathematical Introduction).
* Von Neumann, J. (2018). *Mathematical Foundations of Quantum Mechanics*. Princeton University Press. 
