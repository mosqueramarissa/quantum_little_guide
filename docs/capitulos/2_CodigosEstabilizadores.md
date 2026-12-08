Como hemos visto, un solo qubit vive en un espacio vectorial complejo bidimensional $\mathcal{H} \cong \mathbb{C}^2$, y que un sistema de $n$ qubits se construye mediante el producto tensorial $\mathcal{H}^{\otimes n} \cong \mathbb{C}^{2^n}$. Si tenemos $n = 5$ qubits, como en el famoso código de cinco qubits de Laflamme et al. y Gottesman, un único vector de estado requiere escribir $2^5 = 32$ números complejos. Vamos a hacer un ejemplo para que todos entendamos, el cuál veremos a moyor profundidad en el siguiente capítulo. Volviendo a lo que estabamos, entonces, tenemos un sistema de $n$ qubits, el estado puro $|\psi \rangle$ de $n$ qubits es una suma ponderada de todas las $2^n$ combinaciones binarias posibles, esto sería:

$$
\begin{align}
|\psi \rangle = \sum_{x \in {0,1}^n} c_x | x \rangle, \qquad con \sum_{x \in {0, 1}^n } |c_x|^2 = 1
\end{align}
$$

Para $n = 5$ qubits, como hicimos el cálculo anteriormente, esa suma tiene exactamente 32 términos:

$$
\begin{align*}
c_{00000}|00000\rangle + c_{00001}|00001\rangle + c_{00010}|00010\rangle + \cdots + c_{11111}|11111\rangle
\end{align*}
$$

Donde, $c_{00000}, c_{00001}, \cdots, c_{11111} \in \mathcal{C}^32$ son las **amplitudes de probabilidad** necesarias para escribir ese único vector de estado $|\psi \rangle$. Si escalamos a $n = 50$ qubits, necesitaríamos $2^{50} \approx 1.12 \times 10^{15}$ amplitudes complejas para escribir un solo estado.


Intentar diseñar códigos de corrección de errores, rastrear cómo un error transforma un estado y verificar si la información sigue intacta manipulando vectores columna de tamaño $2^n$ es completamente inviable tanto a mano como en una computadora clásica. Lo que hicieron: Gottesman, Calderbank, Rains, Shor y Sloane consistió en invertir la perspectiva: **en lugar de describir un estado cuántico enumerando sus coordenadas en el espacio de Hilbert, lo describieron mediante los operadores matriciales que lo dejan exactamente igual**.

Para entender esta idea con una analogía geométrica en $\mathbb{R}^3$, supongamos que queremos especificar el eje vertical $z$. Podríamos decir que es el único conjunto de vectores en el espacio que permanece completamente inmóvil cuando aplicamos una rotación alrededor del eje $z$. Lo podemos ver a continuación:

<div id="ggb-rotacion"></div>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    var params = {
      "appName": "3d",
      "width": 700,
      "height": 480,
      "filename": "/assets/geogebra/rotacionZ.ggb",
      "showToolBar": false,
      "showAlgebraInput": false,
      "showMenuBar": false,
      "enableShiftDragZoom": true,
      "showResetIcon": true
    };
    var applet = new GGBApplet(params, true);
    applet.inject("ggb-rotacion");
  });
</script>


En mecánica cuántica, decir que un operador $M$ deja invariante a un vector $|\psi\rangle$ significa que $|\psi\rangle$ es un *eigenvector* de $M$ con *eigenvalor* estrictamente igual a $+1$. Pues, en un código estabilizador, por ejemplo, los estados válidos del código (*codewords*) son precisamente los que quedan invariantes bajo cada operador estabilizador.

$$
\begin{align}
M|\psi\rangle = +1|\psi\rangle \qquad ,\forall M \in \mathcal{S}
\end{align}
$$

La rotación es importante además de que define qué es un estabilizador, si un error de Pauli $E$ golpea un *codeword*, saca al estado fuera del eigenespacio de $+1$ de aquellos estabilizadores que anticonmutan con $E$. Al medir esos estabilizadores, su eigenvalior pasa de $+1$ a $-1$, lo cual nos avisa que ocurrió un error sin destruir la información lógica. En lugar de rastrear $2^n$ amplitudes, nos bastará con rastrear apenas $n - k$ operadores generadores. 

---

## El Grupo de Pauli en $n$ Qubits ($\mathcal{P}_n$)

Antes de definir qué operadores estabilizan un código, debemos delimitar el universo algebraico del cual extraeremos dichos operadores. Ese universo es el grupo de Pauli. Para un solo qubit, partimos de las cuatro matrices fundamentales de $2 \times 2$: la matriz identidad $I$ y las tres matrices de Pauli $\sigma_x, \sigma_y, \sigma_z$:

$$
\begin{align}
    I &= \begin{pmatrix} 
        1 & 0 \\ 
        0 & 1 
    \end{pmatrix} \qquad
    \sigma_x = \begin{pmatrix} 
        0 & 1 \\ 
        1 & 0 
    \end{pmatrix} \\
    \sigma_y &= \begin{pmatrix}
        0 & -i \\
        i & 0 
    \end{pmatrix} \qquad
    \sigma_z = \begin{pmatrix}
        1 & 0 \\ 
        0 & -1 
    \end{pmatrix}
\end{align}
$$

Para que un conjunto de matrices formen un **grupo** en el sentido estricto del álgebra abstracta, el conjunto debe ser cerrado bajo la multiplicación matricial: si multiplicas dos elementos cualesquiera del grupo, el resultado debe seguir perteneciendo al grupo. Vamos a presentar un ejemplo, como ya se demostró en el capítulo anterior:

$$
\begin{align}
    \sigma_x \sigma_z = \begin{pmatrix}
        0 & -1 \\
        1 & 0 \\
    \end{pmatrix}
\end{align}
$$

Ahora vamos a compararla con la definición de $\sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}$. Si multiplicamos la matriz $\sigma_y$ por la unidad imaginaria $-i$, obtenemos:

$$
\begin{align}
    -i \sigma_y = -i \begin{pmatrix} 
        0 & -i \\ 
        i & 0
    \end{pmatrix} = \begin{pmatrix}
        0 & i^2 \\
        -i^2 & 0 
    \end{pmatrix} = \begin{pmatrix} 
        0 & -1 \\
        1 & 0 
    \end{pmatrix}
\end{align}
$$

Por lo tanto, $\sigma_x \sigma_z = -i\sigma_y$, mientras que $\sigma_z \sigma_x = i \sigma_y$.

Debido a que al multiplicar las matrices de Pauli aparecen factores escalares de $-1$, $+i$ y $-i$, estamos obligados a incluir las cuatro fases $\{\pm 1, \pm i\}$ en la definición del grupo para garantizar la cerradura algebraica. Así, el *single-qubit Pauli group* $\mathcal{P}_1$ consta de $4 \times 4 = 16$ elementos:

$$
\mathcal{P}_1 = \{\pm I, \pm iI, \pm \sigma_x, \pm i \sigma_x, \pm \sigma_y, \pm i \sigma_y, \pm \sigma_z, \pm i \sigma_z\}
$$

### Propiedades algebraicas de $\mathcal{P}_1$

Todo operador $P \in \{I, \sigma_x, \sigma_y, \sigma_z\}$ satisface las siguientes propiedades fundamentales que usaremos constantemente:

1. **Son involuciones (su cuadrado es la identidad):** Físicamente, esto significa que si ocurre un error de volteo de bit ($\sigma_x$) y nosotros volvemos a aplicar otra compuerta $\sigma_x$ sobre el mismo qubit, el error se cancela: $\sigma_x \cdot \sigma_x = I$.
   
    $$
    I^2 = \sigma_x^2 = \sigma_y^2 = \sigma_z^2 = I
    $$

2. **Son matrices hermíticas ($P^\dagger = P$) y unitarias ($P^\dagger P = I$):** Al ser hermíticas, sus eigenvalues son siempre números reales. En concreto, para $\sigma_x$, $\sigma_y$ y $\sigma_z$, sus eigenvalues son exclusivamente $+1$ y $-1$.

3. **Anticonmutación por pares:** Dos matrices distintas de $\{\sigma_x, \sigma_y, \sigma_z\}$ siempre **anticonmutan**. Recordemos la diferencia precisa entre no conmutar y anticonmutar:

    * Conmutar: $AB = BA$, o equivalentemente $[A, B] = AB - BA = 0$.

    * Anticonmutar: $AB = -BA$, o equivalentemente $\{A, B\} = AB + BA = 0$

    Específicamente, para las matrices de Pauli se cumple:

    $$
    \sigma_x \sigma_z  = -\sigma_z \sigma_x , \qquad \sigma_x \sigma_y  = -\sigma_y \sigma_x , \qquad \sigma_y \sigma_z  = -\sigma_z \sigma_y
    $$
   
   Por supuesto, la matriz identidad $I$ conmuta con todas ellas, $I\sigma_x  = \sigma_x I$, $I\sigma_y  = \sigma_y I$, $I\sigma_z  = \sigma_z I$.


Cuando tenemos un registro de $n$ qubits, el **grupo de Pauli de $n$ qubits**, denotado como $\mathcal{P}_n$ o $G_n$ en algunos textos como Nielsen & Chuang (2010), se define como el conjunto de todos los productos tensoriales de $n$ matrices elegidas de $\{I,\sigma_x, \sigma_y, \sigma_z\}$, multiplicados por una fase global en $\{\pm 1, \pm i\}$:

$$
\mathcal{P}_n = \left\{ i^c (P_1 \otimes P_2 \otimes \dots \otimes P_n) \;\middle|\; P_j \in \{I, \sigma_x, \sigma_y, \sigma_z\}, \; c \in \{0, 1, 2, 3\} \right\}
$$

El número total de elementos en $\mathcal{P}_n$ es $4 \cdot 4^n = 4^{n+1}$.

---

Escribir el símbolo $\otimes$ entre cada operador resulta muy largo cuando $n$ es grande. Por ello, en la literatura de corrección de errores existen dos abreviaturas estándar que se deben de reconocer inmediatamente:

* **Cadena de caracteres:** Se omiten los signos $\otimes$. Por ejemplo, para $n = 5$, el operador $\sigma_x \otimes \sigma_z \otimes \sigma_z \otimes \sigma_x \otimes I$ se escribe simplemente como $\sigma_x \sigma_z \sigma_z \sigma_x I$.

* **Notación con subíndices de posición:** Se escriben únicamente los operadores distintos de la identidad indicando el índice del qubit sobre el que actúan. Así, el mismo operador $\sigma_x \otimes \sigma_z \otimes \sigma_z \otimes \sigma_x \otimes I$ se escribe como $\sigma_{x1} \sigma_{z2} \sigma_{z3} \sigma_{x4}$ (el quinto qubit lleva implícita la identidad $I_5$).

!!! note "Definición"

    El **peso** (*weight*), denotado $\text{wt}(P)$, de un operador $P \in \mathcal{P}_n$ es el número de qubits en los que actúa de manera no trivial. Se podría decir que sería, el número de posiciones donde la matriz de Pauli es $\sigma_x, \sigma_y,$ o $\sigma_z$, excluyendo la identidad $I$. Por ejemplo, 
    
    $$
    \text{wt}(\sigma_{x1} \sigma_{z2} \sigma_{z3} \sigma_{x4} I_5) = 4
    $$
    
    mientras que 
    
    $$
    \text{wt}(I_1 I_2 \sigma{z}_3 I_4 I_5) = 1
    $$
    
    Como veremos más adelante, el peso de un operador determina cuántos qubits físicos resultan afectados simultáneamente por un error.

### La dicotomía fundamental de $\mathcal{P}_n$

Para multiplicar dos operadores en $\mathcal{P}_n$, aplicamos la regla fundamental del producto tensorial: **la multiplicación se realiza posición por posición (qubit por qubit)**. Si $A = A_1 \otimes A_2 \otimes \dots \otimes A_n$ y $B = B_1 \otimes B_2 \otimes \dots \otimes B_n$, entonces:

$$
\begin{align}
AB = (A_1 B_1) \otimes (A_2 B_2) \otimes \dots \otimes (A_n B_n)
\end{align}
$$

Esta propiedad tiene una consecuencia extraordinaria: dos elementos cualesquiera $A, B \in \mathcal{P}_n$ o bien conmutan ($AB = BA$), o bien anticonmutan ($AB = -BA$). No existe ningún caso intermedio.

¿Cómo sabemos rápidamente a mano si dos operadores largos en $\mathcal{P}_n$ conmutan o anticonmutan? Contamos el número de posiciones (qubits) en las que ambos operadores tienen matrices de Pauli **distintas de la identidad y distintas entre sí**. Por ejemplo, una $\sigma_x$ arriba y una $\sigma_z$ abajo, o una $\sigma_x$ arriba y una $\sigma_y$ abajo).

* Cada posición donde los operadores individuales anticonmutan aporta un factor $(-1)$ al intercambiar el orden.

* Si hay $m$ posiciones donde los operadores individuales anticonmutan, al intercambiar el orden completo de $A$ y $B$ acumulamos $(-1)^m$.

* Si $m$ es **par** ($0, 2, 4, \dots$), entonces $(-1)^m = +1$, por lo que $A$ y $B$ **conmutan** ($AB = BA$).

* Si $m$ es **impar** ($1, 3, 5, \dots$), entonces $(-1)^m = -1$, por lo que $A$ y $B$ **anticonmutan** ($AB = -BA$).

#### Ejemplo
Determinemos si los operadores conmutan o anticonmutan:

$$
\begin{align}
M_1 &= \sigma_x \otimes \sigma_z \otimes \sigma_z \otimes \sigma_x \otimes I\\
M_2 &= I \otimes \sigma_x \otimes \sigma_z \otimes \sigma_z \otimes \sigma_x\\
\end{align}
$$

esto sería,

$$
\begin{align}
M_1 M_2 &= (\sigma_x I) \otimes (\sigma_z \sigma_x) \otimes (\sigma_z \sigma_z) \otimes (\sigma_x \sigma_z) \otimes (I \sigma_x)
\end{align}
$$


analizando cada uno de los cinco qubits al invertir el orden de multiplicación,

$$
\begin{array}{l|l}
\sigma_x I = I \sigma_x & \text{Conmutan, factor } +1\\ \hline
\sigma_z \sigma_x = -\sigma_x \sigma_z & \text{Anticonmutan, factor } -1\\ \hline
\sigma_z \sigma_z  = \sigma_z \sigma_z & \text{Conmutan, factor } +1\\ \hline
\sigma_x \sigma_z = - \sigma_z \sigma_x & \text{Anticonmutan, factor } -1\\ \hline
I\sigma_x  = \sigma_xI & \text{conmutan, factor } +1\\ 
\end{array}
$$


y multiplicando todos los factores obtenidos,

$$
\begin{align}
(+1) \cdot (-1) \cdot (+1) \cdot (-1) \cdot (+1) = (-1)^2 = +1
\end{align}
$$

Como hubo exactamente $m = 2$ posiciones anticonmutativas en qubits 2 y 4, los dos signos negativos se cancelan y concluimos que $M_1 M_2 = M_2 M_1$. Es decir, $M_1$ y $M_2$ conmutan.

---

## El Subgrupo Estabilizador y el Espacio del Código

Con lo que conocemos podemos hacer la siguiente definición formal

!!! note "Defición"

    Sea $\mathcal{S}$ un subgrupo del grupo de Pauli de $n$ qubits $\mathcal{P}_n$, es decir, $\mathcal{S} \subset \mathcal{P}_n$. Definimos el **espacio del código**, denotado como $V_{\mathcal{S}}$ (o $T$ en la notación original de Gottesman), como el conjunto de todos los vectores de estado $|\psi\rangle \in \mathcal{H}^{\otimes n}$ que son fijados (estabilizados) por **cada uno** de los elementos de $\mathcal{S}$:

    $$
    V_{\mathcal{S}} = \left\{ |\psi\rangle \in \mathcal{H}^{\otimes n} \;\middle|\; M|\psi\rangle = |\psi\rangle \quad \forall M \in \mathcal{S} \right\}
    $$

    Al subgrupo $\mathcal{S}$ se le denomina el **estabilizador** del código, y a cualquier vector $|\psi\rangle \in V_{\mathcal{S}}$ se le llama una **codeword**.


Para que el espacio del código $V_{\mathcal{S}}$ sea no trivial. Es decir, para que contenga al menos un estado cuántico válido distinto del vector nulo cero, el subgrupo $\mathcal{S}$ debe satisfacer estrictamente dos condiciones:

1. El operador $-I$ no puede pertenecer a $\mathcal{S}$ ($-I \notin \mathcal{S}$).
2. **El subgrupo $\mathcal{S}$ debe ser abeliano**. Todos sus elementos deben conmutar entre sí: $M_i M_j = M_j M_i$ para todo $M_i, M_j \in \mathcal{S}$.

A continuación vamos a hacer las demostraciones pertinentes. Supongamos por contradicción que la matriz $-I$ pertenece al subgrupo $\mathcal{S}$. Como todo estado $|\psi\rangle \in V_{\mathcal{S}}$ debe ser estabilizado por cualquier elemento de $\mathcal{S}$, exigiríamos que,

$$
\begin{align}
(-I)|\psi\rangle = |\psi\rangle
\end{align}
$$

Por otro lado, por la definición elemental de multiplicación por un escalar en álgebra lineal, aplicar $-I$ a cualquier vector siempre invierte su signo

$$
\begin{align}
(-I)|\psi\rangle = -|\psi\rangle
\end{align}
$$

Igualando el lado derecho de ambas expresiones, obtenemos:

$$
\begin{align}
|\psi\rangle = -|\psi\rangle \implies 2|\psi\rangle = 0 \implies |\psi\rangle = 0
\end{align}
$$

Por lo tanto, si $-I \in \mathcal{S}$, el espacio del código colapsa al vector cero: $V_{\mathcal{S}} = \{0\}$, dejando el código completamente vacío.

Ningún elemento $M \in \mathcal{S}$ puede tener fase $\pm i$, pues si $iP \in \mathcal{S}$, como $\mathcal{S}$ es un grupo cerrado bajo multiplicación,

$$
\begin{align}
(iP)^2 &= i^2 P^2 = (-1)I = -I \in \mathcal{S}
\end{align}
$$ 

lo cual está prohibido. Además, ningún elemento $M \in \mathcal{S}$ puede ser de la forma $-P$ con $P^2 = I$ distinto de $-I$ sin violar la estructura, y todo $M \in \mathcal{S}$ debe ser hermítico y cumplir $M^2 = I$.

En álgebra abstracta, un grupo recibe el nombre de **abeliano** si su operación es conmutativa, es decir, si $AB = BA$ para cualesquiera dos elementos $A, B$ del grupo. Supongamos que $\mathcal{S}$ no fuera abeliano. Como todos los elementos de $\mathcal{P}_n$ o bien conmutan o bien anticonmutan, existirían al menos dos operadores $M_1, M_2 \in \mathcal{S}$ que anticonmutan: $M_1 M_2 = -M_2 M_1$.
Si $|\psi\rangle \in V_{\mathcal{S}}$, entonces $M_1|\psi\rangle = |\psi\rangle$ y $M_2|\psi\rangle = |\psi\rangle$. Evaluemos ahora $M_1 M_2 |\psi\rangle$ de dos formas:

$$
M_1(M_2|\psi\rangle) = M_1(|\psi\rangle) = |\psi\rangle
$$

$$
M_1 M_2 |\psi\rangle = -M_2(M_1|\psi\rangle) = -M_2(|\psi\rangle) = -|\psi\rangle
$$

Nuevamente llegamos a la contradicción $|\psi\rangle = -|\psi\rangle \implies |\psi\rangle = 0$. Desde el punto de vista de la mecánica cuántica, dos operadores hermíticos que conmutan son **simultáneamente diagonalizables**, lo que garantiza que comparten una base común de *eigenvectors* y que podemos medirlos simultáneamente sin que una medición destruya el resultado de la otra.

### Generadores del Estabilizador y Dimensión del Espacio del Código

Un subgrupo $\mathcal{S}$ puede contener muchos elementos, pero no necesitamos listarlos todos. Un conjunto de operadores $\{M_1, M_2, \dots, M_r\} \subset \mathcal{S}$ se llama un conjunto de **generadores** de $\mathcal{S}$, y escribimos $\mathcal{S} = \langle M_1, M_2, \dots, M_r \rangle$, si todo elemento $M \in \mathcal{S}$ puede expresarse como un producto de estos generadores.

Decimos que los generadores son **independientes** si al eliminar cualquiera de ellos el grupo generado se hace estrictamente más pequeño. Es decir, ningún generador $g_i$ puede obtenerse multiplicando los demás generadores. Como cada generador satisface $g_i^2 = I$ y todos conmutan entre sí, un conjunto de $r$ generadores independientes produce un grupo estabilizador $\mathcal{S}$ de orden $|\mathcal{S}| = 2^r$.


Ahora, ¿cuántos qubits lógicos codifican el código? Supongamos que tenemos $n$ qubits físicos, por lo que el espacio de Hilbert completo tiene dimensión $2^n$. Entonces, cada generador independiente $g_i$ es un operador de Pauli (distinto de $\pm I$) cuyos *eigenvalues* son $+1$ y $-1$, cada uno con multiplicidad exactamente la mitad del espacio. Al imponer la condición $M_1|\psi\rangle = |\psi\rangle$, restringimos los estados válidos al *eigenspace* de $+1$ de $M_1$, reduciendo la dimensión del espacio a la mitad: $\frac{2^n}{2} = 2^{n-1}$. Al imponer el segundo generador independiente $M_2|\psi\rangle = |\psi\rangle$, cortamos nuevamente la dimensión a la mitad: $2^{n-2}$. Después de imponer $r$ generadores independientes, la dimensión del espacio del código $V_{\mathcal{S}}$ es exactamente:
  
$$
\dim(V_{\mathcal{S}}) = 2^{n - r}
$$

Si queremos codificar $k$ qubits lógicos dentro de nuestros $n$ qubits físicos, necesitamos que el espacio del código tenga dimensión $2^k$. Igualando exponentes:

$$
2^{n - r} = 2^k \implies r = n - k
$$

Para codificar $k$ qubits lógicos en $n$ qubits físicos mediante un código estabilizador, el grupo $\mathcal{S}$ debe estar generado por exactamente $r = n - k$ generadores independientes que conmuten entre sí.

---
#### Ejemplo

Para fijar todas las definiciones anteriores, analicemos el código estabilizador más sencillo posible: el código que protege $k = 1$ qubit lógico frente a errores de volteo de bit ($\sigma_x$) utilizando $n = 3$ qubits físicos.

Como $n = 3$ y $k = 1$, necesitamos $r = n - k = 3 - 1 = 2$ generadores independientes. Elegimos:

$$
\begin{array}{c|ccc}
M_1 & \sigma_{z} & \sigma_{z} & I\\ 
M_2 & I & \sigma_{z} & \sigma_{z}\\ 
\hline
\overline{Z} & \sigma_{z} & \sigma_{z} & \sigma_{z} 
\end{array}
$$

<p align="center" style="font-size: 0.60rem; color: #6B5E57; margin-top: -0.5rem;">
  <strong>Tabla 1.</strong> Generadores del estabilizador y operadores lógicos cuando n=3 y k=1.
</p>

Verifiquemos primero que definen un estabilizador válido:

1. **¿Conmutan $M_1$ y $M_2$?** En el qubit 1 tenemos $\sigma_z$ e $I$ (conmutan); en el qubit 2 tenemos $\sigma_z$ y $\sigma_z$ (conmutan); en el qubit 3 tenemos $I$ y $\sigma_z$ (conmutan). Por tanto, $M_1 M_2 = M_2 M_1$.

2. **¿Son independientes y no generan $-I$?** El producto 

$$
M_1 M_2 = (\sigma_z \otimes \sigma_z \otimes I)(I \otimes \sigma_z \otimes \sigma_z) = \sigma_z \otimes I \otimes \sigma_z = \sigma_{z1} \sigma_{z3}
$$ 

es un operador nuevo. El grupo completo es $\mathcal{S} = \{I, \sigma_{z1} \sigma_{z2}, \sigma_{z2} \sigma_{z3}, \sigma_{z1} \sigma_{z3}\}$, que tiene $2^2 = 4$ elementos y claramente $-I \notin \mathcal{S}$.

Ahora encontremos explícitamente qué vectores base de los $2^3 = 8$ estados posibles $\{|000\rangle, |001\rangle, \dots, |111\rangle\}$ pertenecen al espacio del código $V_{\mathcal{S}}$. Recordemos que $\sigma_z|0\rangle = +|0\rangle$ y $\sigma_z|1\rangle = -|1\rangle$.

Evaluemos $M_1 = \sigma_{z1} \sigma_{z2}$ y $M_2 = \sigma_{z2} \sigma_{z3}$ sobre los candidatos:

* **Para $|000\rangle$:**

$$
\begin{align*}
    M_1|000\rangle &= (\sigma_z|0\rangle) \otimes (\sigma_z|0\rangle) \otimes (I|0\rangle) = (+|0\rangle) \otimes (+|0\rangle) \otimes |0\rangle = +|000\rangle\\
    M_2|000\rangle &= (I|0\rangle) \otimes (\sigma_z|0\rangle) \otimes (\sigma_z|0\rangle) = |0\rangle \otimes (+|0\rangle) \otimes (+|0\rangle) = +|000\rangle
\end{align*}
$$

Ambos generadores dan $+1$. Así que $|000\rangle \in V_{\mathcal{S}}$.

* **Para $|111\rangle$:**

$$
\begin{align*}
M_1|111\rangle &= (\sigma_z|1\rangle) \otimes (\sigma_z|1\rangle) \otimes (I|1\rangle) = (-|1\rangle) \otimes (-|1\rangle) \otimes |1\rangle = (-1)^2 |111\rangle = +|111\rangle\\
 M_2|111\rangle &= (I|1\rangle) \otimes (\sigma_z|1\rangle) \otimes (\sigma_z|1\rangle) = |1\rangle \otimes (-|1\rangle) \otimes (-|1\rangle) = (-1)^2 |111\rangle = +|111\rangle
\end{align*}
$$
 
 Ambos generadores dan $+1$. Así que $|111\rangle \in V_{\mathcal{S}}$.

* **Para cualquier otro estado base, como $|100\rangle$:**

$$
M_1|100\rangle = (\sigma_z|1\rangle) \otimes (\sigma_z|0\rangle) \otimes (I|0\rangle) = (-|1\rangle) \otimes |0\rangle \otimes |0\rangle = -|100\rangle \neq +|100\rangle
$$

Por lo tanto, $|100\rangle \notin V_{\mathcal{S}}$ y lo mismo ocurre con $|010\rangle, |001\rangle, |110\rangle, |101\rangle, |011\rangle$. Como la combinación lineal de dos eigenvectors con el mismo eigenvalue $+1$ sigue teniendo eigenvalue $+1$, cualquier estado lógico codificado $|\psi\rangle \in V_{\mathcal{S}}$ tiene la forma:

$$
|\psi\rangle = \alpha |\overline{0}\rangle + \beta |\overline{1}\rangle = \alpha |000\rangle + \beta |111\rangle
$$

donde $|\overline{0}\rangle = |000\rangle$ y $|\overline{1}\rangle = |111\rangle$ son los estados base lógicos (*logical basis states*), y $\alpha, \beta \in \mathbb{C}$ cumplen $|\alpha|^2 + |\beta|^2 = 1$.

---

## El Síndrome de Error

Ahora que ya sabemmos codificar nuestro qubit lógico en una superposición $|\psi\rangle = \alpha|000\rangle + \beta|111\rangle \in V_{\mathcal{S}}$. Recordemos una regla sagrada de la mecánica cuántica: *no podemos medir directamente los qubits de datos para comparar si son iguales*, porque medirlos colapsaría la superposición hacia $|000\rangle$ o hacia $|111\rangle$, destruyendo irremediablemente las amplitudes $\alpha$ y $\beta$. En su lugar, medimos los observables correspondientes a los generadores del estabilizador $M_1, M_2, \dots, M_{n-k}$ utilizando qubits auxiliares llamados *ancilla qubits*.

Ahora, pensemos que un error representado por un operador de Pauli $E \in \mathcal{P}_n$ ocurre sobre nuestro estado codificado $|\psi\rangle \in V_{\mathcal{S}}$, transformándolo en el estado corrupto:

$$
|\psi_{\text{err}}\rangle = E|\psi\rangle
$$

¿Qué sucede cuando medimos un generador $M_i \in \mathcal{S}$ sobre el estado corrupto $E|\psi\rangle$? Como tanto $M_i$ como $E$ pertenecen al grupo de Pauli $\mathcal{P}_n$, únicamente existen dos posibilidades:

El primero es cuándo $M_i E = E M_i$. Calculamos la acción de $M_i$ sobre el estado corrupto:

$$
M_i (E|\psi\rangle) = E (M_i |\psi\rangle) = E(|\psi\rangle) = +1 (E|\psi\rangle)
$$

Observemos lo que ocurrió: el estado corrupto $E|\psi\rangle$ sigue siendo un *eigenvector* de $M_i$ con *eigenvalue* $+1$. La medición de $M_i$ arroja el resultado $+1$ que en notación binaria clásica suele asociarse al bit $0$ y no perturba en absoluto la superposición lógica $\alpha$ y $\beta$.

El segundo caso es cuándo $M_i E = -E M_i$. Si calculamos la acción de $M_i$ sobre el estado corrupto:

$$
M_i (E|\psi\rangle) = -E (M_i |\psi\rangle) = -E(|\psi\rangle) = -1 (E|\psi\rangle)
$$

El estado corrupto $E|\psi\rangle$ es ahora un *eigenvector* de $M_i$ con *eigenvalue* $-1$, bit clásico $1$. La medición de $M_i$ arroja con certeza determinista el resultado $-1$, ¡sin haber revelado jamás cuáles eran los valores de $\alpha$ y $\beta$!

La lista ordenada de los $n - k$ resultados de medición $\lambda_1, \lambda_2, \dots, \lambda_{n-k}$, donde cada $\lambda_i \in \{+1, -1\}$, se denomina el **síndrome de error** (*error syndrome*) asociado al error $E$.

---
#### Ejemplo

Apliquemos este mecanismo a nuestro código de 3 qubits con $M_1 = \sigma_{z1} \sigma{z2}$ y $M_2 = \sigma_{z2} \sigma{z3}$ frente a errores de volteo de bit de peso $1$:

* **Sin error ($E = I$):** 
   
   $I$ conmuta con $M_1$ y con $M_2$. Síndrome: $(+1, +1)$.

* **Error en el primer qubit ($E = \sigma_{x1} = \sigma_x \otimes I \otimes I$):**
    
    Con $M_1 = \sigma_{z1} \sigma_{z2}$: $\sigma_{x1}$ y $\sigma_{z1}$ anticonmutan en el primer qubit $\implies M_1 \sigma_{x1} = -\sigma_{x1} M_1 \implies$ resultado $-1$.

    Con $M_2 = \sigma_{z2} \sigma_{z3}$: $sigma_{x1}$ solo actúa en el qubit 1 y $M_2$ en los qubits 2 y 3 $\implies M_2 \sigma_{x1} = \sigma_{x1} M_2 \implies$ resultado $+1$. Síndrome: $(-1, +1)$.

* **Error en el segundo qubit ($E = \sigma_{x2} = I \otimes \sigma_x \otimes I$):**
    
    $\sigma_{x2}$ anticonmuta tanto con $M_1 = \sigma_{z1} \sigma_{z2}$ (en el qubit 2) como con $M_2 = \sigma_{z2} \sigma_{z3}$ (en el qubit 2). Síndrome: $(-1, -1)$.

* **Error en el tercer qubit ($E = \sigma_{x3} = I \otimes I \otimes \sigma_{z3}$):**
    
    $\sigma_{x3}$ conmuta con $M_1 = \sigma_{z1} \sigma_{z2}$, pero anticonmuta con $M_2 = \sigma_{z2} \sigma_{z3}$. Síndrome: $(+1, -1)$.

| Operador de Error $E$ | Medición $M_1 = \sigma_{z1} \sigma_{z2}$ | Medición $M_2 = \sigma_{z2} \sigma_{z3}$ | Acción de Recuperación |
| :--- | :---: | :---: | :--- |
| $I$ (Sin error) | $+1$ | $+1$ | Ninguna ($I$) |
| $\sigma_{x1}$  | $-1$ | $+1$ | Aplicar $\sigma_{x1}$  |
| $\sigma_{x2}$ | $-1$ | $-1$ | Aplicar $\sigma_{x2}$ |
| $\sigma_{x3}$ | $+1$ | $-1$ | Aplicar $\sigma_{x3}$ |

Como cada síndrome en la tabla es único, el decodificador clásico lee el síndrome y aplica el mismo operador $X_i$ para revertir el error: $X_i (X_i |\psi\rangle) = X_i^2 |\psi\rangle = I|\psi\rangle = |\psi\rangle$.

> **¿Qué pasa con un error de fase $\sigma_{z1}$ en este código?**
> Observa que $E = \sigma_{z1}$ conmuta tanto con $M_1 = \sigma_{z1} \sigma_{z2}$ como con $M_2 = \sigma_{z2} \sigma_{z3}$. Por lo tanto, su síndrome es $(+1, +1)$, idéntico al caso sin error. Este código de 3 qubits es ciego a los errores de fase $Z$; para corregir tanto errores $X$ como $Z$, necesitaremos códigos con generadores de ambos tipos.

---

## Operadores Lógicos, el Normalizador $N(\mathcal{S})$ y la Degeneración

Ahora, la pregutna que nos atañe es la siguiente:*¿Cómo podemos realizar cálculos sobre la información codificada sin sacarla del espacio protegido $V_{\mathcal{S}}$, y qué errores son imposibles de detectar?*

Para abordar la pregunta, coloquémonos en el siguiente caso: tenemos un operador $L \in \mathcal{P}_n$ que **conmuta con todos los elementos del estabilizador $\mathcal{S}$**. Al conjunto de todos los elementos de $\mathcal{P}_n$ que conmutan con cada elemento de $\mathcal{S}$ se le denomina en teoría de grupos el **centralizador** $C(\mathcal{S})$ de $\mathcal{S}$ en $\mathcal{P}_n$. Como en el grupo de Pauli conmutar y normalizar son equivalentes cuando $-I \notin \mathcal{S}$ (es decir, $L M L^\dagger = M$ para todo $M \in \mathcal{S}$), Gottesman lo denomina el **normalizador** (*normalizer*) de $\mathcal{S}$ en $\mathcal{P}_n$, denotado $N(\mathcal{S})$:
 

$$N(\mathcal{S}) = \left\{ L \in \mathcal{P}_n \;\middle|\; L M = M L \quad \forall M \in \mathcal{S} \right\}.$$

¿Qué le hace un operador $L \in N(\mathcal{S})$ a un estado válido $|\psi\rangle \in V_{\mathcal{S}}$? Comprobemos si el nuevo vector $L|\psi\rangle$ sigue perteneciendo al espacio del código $V_{\mathcal{S}}$ evaluando cualquier $M \in \mathcal{S}$ sobre él:

$$M (L|\psi\rangle) = L (M|\psi\rangle) = L|\psi\rangle.$$

¡El vector resultante $L|\psi\rangle$ también es estabilizado por todo $M \in \mathcal{S}$, por lo que $L|\psi\rangle \in V_{\mathcal{S}}$! Es decir, los operadores en $N(\mathcal{S})$ mapean el espacio del código en sí mismo. En otras palabras, no generan ningún síndrome de error detectable, por lo que pueden modificar la información lógica codificada sin que las mediciones del estabilizador lo alerten.  Dentro de $N(\mathcal{S})$ existen dos clases muy distintas de operadores:

1. **Los propios elementos del estabilizador ($L \in \mathcal{S}$):** Como $\mathcal{S}$ es abeliano, todo elemento de $\mathcal{S}$ conmuta con todo elemento de $\mathcal{S}$, así que $\mathcal{S} \subseteq N(\mathcal{S})$. Sin embargo, si $L \in \mathcal{S}$, entonces $L|\psi\rangle = |\psi\rangle$: actúa como la **identidad lógica** sobre el código. No cambia la información codificada.

2. **Los operadores lógicos no triviales ($L \in N(\mathcal{S}) \setminus \mathcal{S}$):** Son operadores que conmutan con todos los estabilizadores; por lo que, producen síndrome trivial $+1$ y mantienen al estado dentro de $V_{\mathcal{S}}$, pero **no pertenecen a $\mathcal{S}$**. Como consecuencia transforman una palabra de código en otra palabra de código distinta.


Para cada qubit lógico $j \in \{1, \dots, k\}$, existen un par de operadores lógicos $\overline{X}_j$ y $\overline{Z}_j$ en $N(\mathcal{S}) \setminus \mathcal{S}$ que actúan exactamente como las matrices de Pauli $X$ y $Z$ sobre el $j$-ésimo qubit codificado, y por tanto anticonmutan entre sí:

$$\overline{X}_j \overline{Z}_j = -\overline{Z}_j \overline{X}_j.$$

#### Ejemplo 

Recordemos $\mathcal{S} = \langle \sigma_{z1} \sigma_{z2}, \sigma_{z2} \sigma_{z3} \rangle$, donde $|\overline{0}\rangle = |000\rangle$ y $|\overline{1}\rangle = |111\rangle$. Consideremos el operador $\overline{X} = \sigma_{x1} \sigma_{x2} \sigma_{x3}$. Este operador conmuta con $\sigma_{z1} \sigma_{z2}$, anticonmuta en dos sitios: qubits 1 y 2 y conmuta con $\sigma_{z2} \sigma_{z3}$, anticonmuta en qubits 2 y 3). Sin embargo, $\overline{X} \notin \mathcal{S}$. Cuando actúa sobre $|\overline{0}\rangle$:
  
$$
\overline{X}|\overline{0}\rangle = (\sigma_x \otimes \sigma_x \otimes \sigma_x)|000\rangle = |111\rangle = |\overline{1}\rangle
$$
¡Es el operador NOT lógico!

Consideremos el operador $\overline{Z} = \sigma_{z1} = \sigma_{z} \otimes I \otimes I$. Claramente conmuta con $M_1$ y $M_2$, y $\sigma_{z1} \notin \mathcal{S}$. Cuando actúa sobre los estados base lógicos:

$$
\begin{align}
\overline{Z}|\overline{0}\rangle = \sigma_{z1}|000\rangle = +|000\rangle = +|\overline{0}\rangle\\
\overline{Z}|\overline{1}\rangle = \sigma_{z1}|111\rangle = -|111\rangle = -|\overline{1}\rangle
\end{align}
$$

  Observa además que $\overline{X}\overline{Z} = (\sigma_{x1} \sigma_{x2} \sigma_{x3})(\sigma_{z1}) = -\sigma_{z1}(\sigma_{x1} \sigma_{x2} \sigma_{x3}) = -\overline{Z}\overline{X}$, reproduciendo exactamente el álgebra de un qubit lógico.

---

Si un error físico $E$ que ocurre en el hardware coincide con un operador lógico no trivial $E \in N(\mathcal{S}) \setminus \mathcal{S}$, entonces $E$ conmutará con todos los generadores del estabilizador dando un síndrome de $+1$, pero habrá corrompido silenciosamente el dato lógico. Por ejemplo, cambiando $|\overline{0}\rangle$ por $|\overline{1}\rangle$. Antes de continuar, hay que definir lo siguiente:

!!! note "Definición"
    
    La **distancia** $d$ de un código estabilizador como el peso mínimo de un operador de Pauli que pertenece a $N(\mathcal{S}) \setminus \mathcal{S}$:

    $$
    d = \min_{E \in N(\mathcal{S}) \setminus \mathcal{S}} \text{wt}(E)
    $$

Un código estabilizador que utiliza $n$ qubits físicos para codificar $k$ qubits lógicos con distancia $d$ se denota con doble corchete como un código $\llbracket n, k, d \rrbracket$ para distinguirlo de los códigos clásicos $[n, k, d]$ de corchete simple. Un código de distancia $d$ puede detectar cualquier error de peso estrictamente menor que $d$, eso es hasta $d - 1$ errores, y corregir cualquier error arbitrario de peso hasta:

$$
t = \left\lfloor \frac{d - 1}{2} \right\rfloor
$$

En nuestro ejemplo de 3 qubits, $\overline{Z} = \sigma_{z1}$ tiene peso $1$ y pertenece a $N(\mathcal{S}) \setminus \mathcal{S}$, por lo que su distancia general es $d = 1$ ya que no protege contra errores de fase $\sigma_z$, aunque frente a errores puramente $\sigma_x$ su distancia de bit-flip es $3$.

### Degeneración: Un fenómeno puramente cuántico

En la teoría clásica de códigos lineales, dos errores distintos $E_1 \neq E_2$ de peso bajo siempre producen síndromes distintos; si produjeran el mismo síndrome, el decodificador no sabría cuál corregir y fallaría. En la corrección de errores cuánticos aparece un fenómeno fascinante sin análogo clásico llamado **degeneración**. Existen dos operadores de error distintos $E_1$ y $E_2$ difieren por un elemento del estabilizador; es decir, existe algún $M \in \mathcal{S}$ tal que:

$$
E_2 = E_1 M
$$

Veamos dos consecuencias inmediatas de esta relación:
Primero, **tienen exactamente el mismo síndrome**. Para cualquier generador $M_i \in \mathcal{S}$, como $M$ conmuta con $M_i$, $E_2 = E_1 M$ conmutará o anticonmutará con $M_i$ exactamente igual que $E_1$. Segundo, **tienen exactamente el mismo efecto físico sobre cualquier palabra de código $|\psi\rangle \in V_{\mathcal{S}}$.**

$$
E_2 |\psi\rangle = E_1 (M|\psi\rangle) = E_1 |\psi\rangle
$$

¡Esto significa que no importa si el decodificador confunde $E_1$ con $E_2$! Si ocurrió el error $E_2$ y nosotros aplicamos la operación de recuperación $E_1^\dagger$ pensando que ocurrió $E_1$, el estado resultante es:

$$
E_1^\dagger E_2 |\psi\rangle = E_1^\dagger E_1 M |\psi\rangle = M |\psi\rangle = |\psi\rangle
$$

El estado lógico queda perfectamente restaurado. Un código estabilizador se llama **degenerado** si el grupo estabilizador $\mathcal{S}$ contiene elementos distintos de la identidad cuyo peso es menor que la distancia $d$ del código o menor que $2t + 1$. La degeneración es una ventaja enorme de los códigos cuánticos, especialmente en códigos topológicos y qLDPC, ya que permite agrupar múltiples errores físicos distintos en la misma clase de equivalencia sin tener que distinguirlos individualmente.

---

## El Puente hacia $\mathbb{F}_2$

Si ignoramos las fases globales $\{\pm 1, \pm i\}$, cada matriz de Pauli de un solo qubit puede representarse mediante un par de bits $(x \mid z) \in \mathbb{F}_2^2$ según la correspondencia:

$$
I \longleftrightarrow (0 \mid 0), \qquad
\sigma_x \longleftrightarrow (1 \mid 0), \qquad
\sigma_z \longleftrightarrow (0 \mid 1), \qquad
\sigma_y = i\sigma_x \sigma_z \longleftrightarrow (1 \mid 1)
$$

Para un operador de $n$ qubits $P \in \mathcal{P}_n$, concatenamos los $n$ bits correspondientes a la parte $\sigma_x$ a la izquierda y los $n$ bits correspondientes a la parte $\sigma_z$ a la derecha, formando un vector fila binario de longitud $2n$:

$$v(P) = (x_1, x_2, \dots, x_n \mid z_1, z_2, \dots, z_n) \in \mathbb{F}_2^{2n}.$$

Bajo este mapeo:

* La **multiplicación de dos operadores** de Pauli $P$ y $Q$ (módulo fases) se convierte en la **suma bit a bit módulo 2 (XOR)** de sus vectores binarios:
  $$v(PQ) = v(P) \oplus v(Q).$$

* La **condición de conmutación** entre $P$ y $Q$ se expresa mediante el **producto interno simpléctico**. Esto es, si $v(P) = (x \mid z)$ y $v(Q) = (x' \mid z')$, entonces $P$ y $Q$ conmutan si y solo si:
  
$$
x \cdot z' \oplus z \cdot x' = \sum_{j=1}^{n} (x_j z'_j + z_j x'_j) \equiv 0 \pmod 2
$$

Si apilamos los $n - k$ vectores fila correspondientes a los generadores independientes $g_1, \dots, g_{n-k}$ de un código estabilizador $\mathcal{S}$, obtenemos una matriz binaria de dimensiones $(n - k) \times 2n$ llamada la **matriz de comprobación** (*check matrix* o matriz de paridad estabilizadora) $H$:

$$
H = \left( H_X \;\middle|\; H_Z \right)
$$

donde $H_X$ y $H_Z$ son submatrices binarias de tamaño $(n - k) \times n$.

#### Ejemplo

Para $\mathcal{S} = \langle Z_1 Z_2, Z_2 Z_3 \rangle$, ninguno de los generadores tiene operadores $X$, por lo que $H_X$ es una matriz de ceros y $H_Z$ marca las posiciones de las matrices $Z$:

$$
H = \left(\begin{array}{ccc|ccc}
0 & 0 & 0 & 1 & 1 & 0 \\
0 & 0 & 0 & 0 & 1 & 1
\end{array}\right)
$$

La condición de que el grupo estabilizador $\mathcal{S}$ sea **abeliano** (todos sus generadores conmuten entre sí) se traduce directamente en una ecuación matricial sobre $\mathbb{F}_2$:

$$H_X H_Z^T \oplus H_Z H_X^T = 0 \pmod 2.$$

Además, los $n - k$ generadores son independientes si y solo si las filas de la matriz $H$ son linealmente independientes sobre $\mathbb{F}_2$ (es decir, $\text{rank}_{\mathbb{F}_2}(H) = n - k$). Esta representación binaria es precisamente la que permite simular circuitos estabilizadores de miles de qubits en tiempo polinomial (el teorema de Gottesman-Knill) y construir familias sistemáticas como los códigos CSS y qLDPC, temas que abordaremos en profundidad en el Capítulo 3.

---

## Referencias Bibliográficas

1. **D. Gottesman**, *Stabilizer Codes and Quantum Error Correction*, Tesis doctoral, California Institute of Technology (Caltech), 1997, Capítulo 2. Disponible en: [https://arxiv.org/abs/quant-ph/9705052](https://arxiv.org/abs/quant-ph/9705052).
2. **A. R. Calderbank, E. M. Rains, P. W. Shor y N. J. A. Sloane**, "Quantum Error Correction and Orthogonal Geometry", *Physical Review Letters*, vol. 78, núm. 3, pp. 405–408, 1997.
3. **M. A. Nielsen e I. L. Chuang**, *Quantum Computation and Quantum Information* (10th Anniversary Edition), Cambridge University Press, 2010, Sección 10.5.1 ("The stabilizer formalism").
4. **J. Preskill**, *Lecture Notes for Ph219: Quantum Computation*, California Institute of Technology (Caltech), Capítulo 7 ("Quantum Error Correction").
5. **D. Gottesman**, "An introduction to quantum error correction and fault-tolerant quantum computation", en *Quantum Information Science and Its Contributions to Mathematics*, Proceedings of Symposia in Applied Mathematics, vol. 68, pp. 13–58, 2010.
