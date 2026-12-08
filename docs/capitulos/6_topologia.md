# Fundamentos topológicos 

En la física convencional y en los códigos de corrección de errores clásicos, nos importa **dónde** está exactamente cada partícula o bit. En la topología, la distancia exacta y la forma rígida desaparecen; lo único que sobrevive es **cómo están conectadas las piezas** y **qué agujeros tiene el espacio**. En este capítulo se intentará implemtar herramientas mnemotécnicas para intentar anclar estos conceptos abstractos de la *topología combinatoria* y la *homología sobre el campo binario $\mathbb{F}_2$* directamente para entender por qué un qubit protegido topológicamente es inmune al ruido local.

---

## 1. La Ciudad de las Celdas y la Red Dual

Antes de escribir una sola ecuación, construyamos un *Mind Palace* que se usará a lo largo del capítulo y del siguiente: **La Ciudad de los Canales**, que será nada más y nada menos que el *toro topológico*.

Imaginemos una ciudad construida sobre la superficie de una rosquilla, que sería un toro, $\mathbb{T}^2$. Esta ciudad está organizada en una cuadrícula perfecta (lattice) de calles que se cruzan:

*   *Los Cruces ($0$-celdas, $V$):* Son las esquinas donde se encuentran cuatro calles.

*   *Las Calles ($1$-celdas, $E$):* Son los tramos de calle entre dos esquinas. Aquí viven los qubits físicos. Cada calle tiene un guardia (un qubit) parado justo en el medio.

*   *Las Cuadras ($2$-celdas, $F$):* Son los bloques cuadrados de edificios rodeados por cuatro calles. En la literatura de Kitaev, estas caras se llaman *plaquettes*.

!!! note "Regla Mnemotécnica 1: **V-E-F (0-1-2)**"
    
    Para nunca olvidar la dimensión geométrica de los objetos en una red celular (*cell complex*):
    
    *   **V**ertices $\rightarrow$ Dimensión $0$, son puntos y no tienen ni largo, ni ancho.
    
    *   **E**dges $\rightarrow$ Dimensión $1$ son líneas, tienen largo y es aquí donde residen los qubits.
    
    *   **F**aces (*plaquettes*) $\rightarrow$ Dimensión $2$, son superficies y tienen área.

### ¿Qué pasa si creamos un "Mundo Espejo"? (La Red Dual $\Lambda^*$)

En *Topological quantum memory* (2001), los autores hablan constantemente de la **red original** ($\Lambda$) y la **red dual** ($\Lambda^*$). La mnemotecnia para construir la red dual sin equivocarte jamás es **El Ritual de la Inversión Dimensional**:

1.  Planta una bandera (un **vértice dual**, $v^*$) justo en el centro de cada **manzana/cara** ($f$) de la ciudad original.

2.  Cava un túnel subterráneo (una **arista dual**, $e^*$) que conecte dos banderas vecinas, pasando por debajo de la **calle original** ($e$) que las separa. Nota que cada túnel cruza perpendicularmente a exactamente una calle.

3.  El conjunto de túneles que rodean una antigua esquina ($v$) forma ahora una **manzana subterránea** (**cara dual**, $f^*$).


A cada vértice $v$ del lattice le pertenece una cara dual $f^*$ en el lattice dual ($v \longleftrightarrow f^*$). Entonces, también tendría que ser cierto que a cada cara $f$ del lattice le corresponde un vértice dual $v^*$ del lattice dual ($f \longleftrightarrow v^*$). Si continuamos en la misma línea lógica; entonces, cada arista $e$ del lattice cruza perpendicularmente cada arista dual $e^*$ y viceversa, conectado los centros de las caras adyacentes ($e \longleftrightarrow e^*$). En la Figura 1, lo podremos entender con más facilidad

<figure markdown="span">
  ![Lattice dual sobre lattice original](figures/figura1.svg) 
  <figcaption> Representación del lattice dual sobre lattice primal.</figcaption>
</figure>


> **Pregunta de Conexión Neuronal 1:**
> En nuestra Ciudad de los Canales (la cuadrícula en el toro), cada calle original ($e$) es cruzada por un túnel subterráneo ($e^*$). Si un error físico ocurre en un qubit (que vive en una calle $e$), podemos verlo como una marca en la calle $e$ de la ciudad superior, **o** como una marca en el túnel $e^*$ de la ciudad subterránea. Si tenemos una fila de $3$ calles consecutivas con error que van de Oeste a Este en la superficie, ¿cómo se ven los túneles correspondientes en la red dual: forman un camino continuo o parecen una escalera de peldaños paralelos? *(Visualízalo antes de seguir).*

---

## 2. El Álgebra de las Cadenas sobre $\mathbb{F}_2$ (Aritmética sin Signos)

En topología algebraica general, las curvas y superficies tienen orientación (flechas que indican dirección: $+1$ si vas a favor, $-1$ si vas en contra). Sin embargo, los errores de Pauli ($X$ y $Z$) tienen una propiedad mágica: **son su propio inverso** ($X^2 = I$, $Z^2 = I$). Si aplicas dos veces el mismo error en un qubit, el error se cancela.

Por esta razón, toda la topología de Dennis et al. (2002) se formula sobre el campo binario $\mathbb{F}_2 = \{0, 1\}$, donde la suma es módulo $2$ (operación $\text{XOR}$):
$$1 + 1 \equiv 0 \pmod 2, \qquad -1 \equiv +1 \pmod 2$$

### Regla Mnemotécnica 2: "Dos Pasos Iguales Borran la Huella"
Imagina que caminas sobre nieve fresca dejando huellas ($1$). Si vuelves a pisar exactamente la misma huella ($1 + 1$), la nieve se aplana y la huella desaparece ($0$). No importa si caminaste hacia el Norte o hacia el Sur: **el signo menos no existe en $\mathbb{F}_2$**.

### Definición Formal de $p$-Cadenas ($C_p$)
Una **$p$-cadena** es simplemente un subconjunto de celdas de dimensión $p$ (vértices si $p=0$, aristas si $p=1$, caras si $p=2$). Algebraicamente, el espacio de $p$-cadenas, denotado como $C_p(\Lambda; \mathbb{F}_2)$, es el espacio vectorial sobre $\mathbb{F}_2$ formado por combinaciones lineales formales de $p$-celdas:
$$c_p = \sum_{\sigma \in \Lambda_p} \alpha_\sigma \, \sigma, \qquad \alpha_\sigma \in \{0, 1\}$$

*   **$0$-cadena ($c_0 \in C_0$):** Un conjunto de vértices encendidos (por ejemplo, $v_1 + v_4$). En física, estos serán los **defectos puntualizados o anyones**.
*   **$1$-cadena ($c_1 \in C_1$):** Un conjunto de aristas seleccionadas (caminos o lazos en la red). En física, estas son las **cadenas de errores** ($E$) o los **operadores lógicos** ($\overline{X}, \overline{Z}$).
*   **$2$-cadena ($c_2 \in C_2$):** Un conjunto de caras o *plaquettes* seleccionadas (parches de superficie). En física, representan productos de **estabilizadores de cara**.

Cuando sumamos dos $1$-cadenas $c_1$ y $c_1'$, el resultado $c_1 + c_1'$ contiene únicamente las aristas donde ambas cadenas **no** se solapan (diferencia simétrica de conjuntos). Las aristas compartidas se aniquilan ($1 + 1 = 0$).

---

## 3. El Operador Frontera ($\partial$) y el Lema Fundamental de la Topología

Aquí llegamos al motor matemático de todo el artículo de *Topological quantum memory*. Necesitamos un operador lineal que nos diga **dónde empieza y termina** un objeto geométrico. Este es el **operador frontera** (*boundary operator*), denotado por $\partial_p : C_p \to C_{p-1}$.

### ¿Cómo actúa $\partial$ en cada dimensión?

1.  **Frontera de una $2$-cadena ($\partial_2 : C_2 \to C_1$):**
    Toma una manzana/cara cuadrada $f$. ¿Cuál es su borde? ¡Las cuatro calles (aristas) que la rodean!
    $$\partial_2(f) = e_{\text{Norte}} + e_{\text{Sur}} + e_{\text{Este}} + e_{\text{Oeste}}$$
    Si sumas dos caras adyacentes $f_1 + f_2$, la arista que comparten en el medio aparece dos veces en la suma $\partial_2(f_1) + \partial_2(f_2)$, por lo que se cancela ($1 + 1 = 0$), dejando únicamente el **perímetro exterior** del parche formado por ambas caras.

2.  **Frontera de una $1$-cadena ($\partial_1 : C_1 \to C_0$):**
    Toma una calle/arista $e$ que conecta los vértices $v_a$ y $v_b$. ¿Cuál es su borde? ¡Sus dos extremos!
    $$\partial_1(e) = v_a + v_b$$
    Si tienes un camino continuo de tres aristas $e_1 + e_2 + e_3$ que va desde $v_0 \to v_1 \to v_2 \to v_3$:
    $$\partial_1(e_1 + e_2 + e_3) = (v_0 + v_1) + (v_1 + v_2) + (v_2 + v_3) = v_0 + (v_1 + v_1) + (v_2 + v_2) + v_3 = v_0 + v_3$$
    **¡Los vértices intermedios se cancelan automáticamente!** La frontera de un camino son exclusivamente sus dos puntos finales.

3.  **Frontera de una $0$-cadena ($\partial_0 : C_0 \to 0$):**
    Un punto no tiene borde, así que $\partial_0(v) = 0$.

### Regla Mnemotécnica 3: "La Frontera de una Frontera es Siempre Nada" ($\partial^2 = 0$)
Este es el teorema más celebre de la topología algebraica:
$$\partial_{p-1} \circ \partial_p = 0 \qquad (\text{escrito brevemente como } \partial^2 = 0)$$

**¿Por qué es intuitivo?** Toma una manzana cuadrada $f$ ($2$-celda). Su frontera $\partial_2(f)$ es el circuito cerrado de $4$ calles que la rodea ($1$-cadena). Ahora pregúntate: ¿dónde empieza y dónde termina un circuito cerrado? **En ningún lado**, porque da la vuelta completa y vuelve al inicio; cada esquina es tocada por exactamente dos calles del borde, así que $1 + 1 = 0$ en cada vértice. Por tanto, $\partial_1(\partial_2(f)) = 0$.

> **Pregunta de Conexión Neuronal 2:**
> Imagina que en una memoria cuántica un error de bit-flip ($X$) ocurre en una cadena de $5$ qubits consecutivos (aristas) formando un camino abierto que empieza en el vértice $v_{\text{inicio}}$ y termina en el vértice $v_{\text{fin}}$. Si los estabilizadores de vértice ($A_v$) miden precisamente la frontera $\partial_1$ de la cadena de errores $E$, ¿qué estabilizadores de vértice darán alarma (síndrome $-1$, o bit $1$ en $\mathbb{F}_2$)? ¿Por qué los $4$ vértices intermedios de esa cadena de errores son completamente invisibles para los detectores de vértice?

---

## 4. Ciclos ($Z_p$), Fronteras ($B_p$) y el Corazón de la Homología ($H_p$)

Para clasificar todas las cadenas posibles en nuestra red y entender dónde se esconde la información cuántica protegida, definimos dos subespacios cruciales dentro de $C_p$:

### 4.1 Los Ciclos ($Z_p = \ker \partial_p$)
Una $p$-cadena $z \in C_p$ se llama un **ciclo** si no tiene frontera:
$$\partial_p(z) = 0$$
En dimensión $p=1$, un $1$-ciclo es cualquier conjunto de aristas donde cada vértice tiene un número **par** de aristas incidentes (es decir, lazos cerrados o combinaciones de lazos cerrados).

### 4.2 Las Fronteras ($B_p = \operatorname{im} \partial_{p+1}$)
Una $p$-cadena $b \in C_p$ se llama una **frontera** si es el borde de alguna $(p+1)$-cadena $c_{p+1}$:
$$b = \partial_{p+1}(c_{p+1})$$
En dimensión $p=1$, una $1$-frontera es un lazo cerrado que **encierra un parche de caras** de la superficie.

Dado que $\partial^2 = 0$, toda frontera es automáticamente un ciclo ($B_p \subseteq Z_p$). Pero, **¿todo ciclo es una frontera?**

### Mnemotecnia Visual 4: El Lazo en la Esfera vs. El Lazo en la Rosquilla (Toro)
Imagina que tienes una banda elástica cerrada (un $1$-ciclo, $\partial z = 0$):
*   **Caso A (Ciclo Trivial / Frontera, $z \in B_1$):** Si pones la banda elástica sobre una mesa plana o sobre un balón (una esfera), siempre puedes ir encogiendo la banda poco a poco hasta colapsarla en un solo punto. Esto ocurre porque la banda encierra un pedazo de superficie (es la frontera de ese parche).
*   **Caso B (Ciclo No Trivial, $z \in Z_1 \setminus B_1$):** Ahora pon la banda elástica atravesando el agujero central de una rosquilla (un toro $\mathbb{T}^2$, ciclo meridional), o rodeando todo el cuerpo de la rosquilla (ciclo longitudinal). **¡Intenta encoger la banda sin cortar la rosquilla!** Es físicamente imposible. La banda no tiene bordes ($\partial z = 0$), pero **no** es la frontera de ningún parche de la superficie.

### 4.3 El Grupo de Homología ($H_p$)
La **homología** mide exactamente cuántos ciclos existen que **no** pueden encogerse a un punto (es decir, detecta los agujeros topológicos del espacio). Matemáticamente, es el espacio cociente:
$$H_p(\Lambda; \mathbb{F}_2) = \frac{Z_p}{B_p} = \frac{\ker \partial_p}{\operatorname{im} \partial_{p+1}}$$

Dos ciclos $z_1$ y $z_2$ pertenecen a la **misma clase de homología** ($[z_1] = [z_2]$, o $z_1 \sim z_2$) si su diferencia es una frontera:
$$z_1 + z_2 = \partial_2(c_2) \iff z_1 = z_2 + \partial_2(c_2)$$

**Traducción Física Inmediata (El Secreto de Kitaev y Dennis et al.):**
*   **Los elementos de $B_1$ (fronteras):** Son productos de estabilizadores. Actúan trivialmente sobre el espacio del código ($M|\psi\rangle = |\psi\rangle$).
*   **La equivalencia homológica ($z_1 \sim z_2$):** Es la **degeneración cuántica**. Si un error $z_1$ ocurre y nuestro decodificador aplica una corrección $z_2$ que está en la misma clase de homología ($z_1 + z_2 \in B_1$), el operador neto $z_1 + z_2$ es un producto de estabilizadores, por lo que **el estado cuántico lógico se restaura a la perfección**, ¡incluso si $z_2$ no coincidió qubit a qubit con $z_1$!
*   **Los elementos no triviales de $H_1$ ($Z_1 \setminus B_1$):** Son los **operadores lógicos** ($\overline{X}_1, \overline{X}_2$ en la red original; $\overline{Z}_1, \overline{Z}_2$ en la red dual). En un toro, hay exactamente $2$ generadores independientes en $H_1(\mathbb{T}^2; \mathbb{F}_2) \cong \mathbb{F}_2 \oplus \mathbb{F}_2$, lo que significa que codifica **$k = 2$ qubits lógicos**.

> **Pregunta de Conexión Neuronal 3:**
> Supongamos que tienes un código tórico de tamaño $L \times L$ (es decir, $L$ calles de ancho por $L$ calles de alto en un toro).
> 1. ¿Cuál es el número mínimo de aristas (el peso mínimo) que debe tener un $1$-ciclo no trivial ($z \in Z_1 \setminus B_1$) para dar la vuelta completa al toro? ¿Cómo se relaciona este número con la distancia $d$ del código?
> 2. Si un error $E$ ocurre en una cadena abierta de longitud $\lfloor (L-1)/2 \rfloor$, y nuestro decodificador encuentra los dos extremos (el síndrome) y los une por el camino más corto posible $E_{\text{corr}}$, ¿a qué subespacio topológico ($B_1$ o $Z_1 \setminus B_1$) pertenece el ciclo combinado $E + E_{\text{corr}}$? ¿Qué pasaría si el error $E$ fuera más largo que $L/2$?

---

## 5. Co-cadenas ($C^p$), Co-frontera ($\delta$) y Cohomología ($H^p$)

En el artículo de Dennis et al. (2002), notarás que hablan de cadenas en la red original $\Lambda$ y cadenas en la red dual $\Lambda^*$, o alternativamente utilizan el lenguaje de **co-cadenas** (*cochains*) y **co-fronteras** (*coboundaries*). Para no confundirte nunca entre ambos lenguajes, usa esta equivalencia:

### Regla Mnemotécnica 5: "La Co-frontera ($\delta$) es la Frontera ($\partial^*$) del Mundo Espejo"
Mientras que el operador frontera $\partial$ **baja** la dimensión ($2 \to 1 \to 0$), el operador **co-frontera** $\delta_p : C^p \to C^{p+1}$ **sube** la dimensión ($0 \to 1 \to 2$):
*   Dado un vértice $v$ ($0$-celda), su co-frontera $\delta_0(v)$ es el conjunto de todas las **aristas que salen de ese vértice** (en el código tórico, los $4$ qubits que forman una "estrella" alrededor de $v$).
*   Dada una arista $e$ ($1$-celda), su co-frontera $\delta_1(e)$ es el conjunto de las **dos caras adyacentes** que comparten esa arista.

Si te fijas en nuestro **Ritual de la Inversión Dimensional** de la Sección 1:
*   Tomar las $4$ aristas que salen de un vértice $v$ en la red original ($\delta_0(v)$) es **exactamente idéntico** a tomar las $4$ aristas duales que forman el borde de la cara dual $f^*$ ($\partial_2^*(f^*)$).
*   Tomar las $2$ caras que tocan una arista $e$ ($\delta_1(e)$) es **exactamente idéntico** a tomar los $2$ vértices duales en los extremos de la arista dual $e^*$ ($\partial_1^*(e^*)$).

Por lo tanto, **cohomología en la red original $\Lambda$ es isomorfa a homología en la red dual $\Lambda^*$**:
$$H^p(\Lambda; \mathbb{F}_2) \cong H_{2-p}(\Lambda^*; \mathbb{F}_2)$$

### Tabla Resumen de Traducción Topología $\longleftrightarrow$ Física Cuántica

| Objeto Topológico | Notación Matemática | Significado Físico en Memoria Cuántica Topológica |
| :--- | :--- | :--- |
| **$1$-celdas** (aristas) | $e \in \Lambda_1$ | **Qubits físicos** ($n = 2L^2$ en el toro). |
| **$0$-celdas** (vértices) | $v \in \Lambda_0$ | **Estabilizadores de estrella** $A_v = \prod_{e \in \delta_0(v)} X_e$. |
| **$2$-celdas** (caras) | $f \in \Lambda_2$ | **Estabilizadores de plaquette** $B_f = \prod_{e \in \partial_2(f)} Z_e$. |
| **$1$-cadena de error $Z$** | $E_Z \in C_1(\Lambda; \mathbb{F}_2)$ | Cadena de errores de fase ($Z$) en la red original. |
| **Frontera $\partial_1(E_Z)$** | $s_Z \in C_0(\Lambda; \mathbb{F}_2)$ | **Síndrome de estrella** (vértices donde $A_v = -1$, llamados defectos o anyones $e$). |
| **$1$-cadena de error $X$** | $E_X \in C_1(\Lambda^*; \mathbb{F}_2)$ | Cadena de errores de bit ($X$) vista en la red dual. |
| **Frontera $\partial_1^*(E_X)$** | $s_X \in C_0(\Lambda^*; \mathbb{F}_2)$ | **Síndrome de plaquette** (caras donde $B_f = -1$, llamados defectos o anyones $m$). |
| **$1$-fronteras ($B_1, B_1^*$)** | $\operatorname{im} \partial_2, \, \operatorname{im} \partial_2^*$ | **Estabilizadores triviales** (lazos contraíbles; errores degenerados que no dañan el dato). |
| **Homología ($H_1, H_1^*$)** | $Z_1 / B_1, \, Z_1^* / B_1^*$ | **Operadores lógicos** $\overline{Z}$ (ciclos no contraíbles en $\Lambda$) y $\overline{X}$ (en $\Lambda^*$). |

---

## 6. Topología Espacio-Temporal (3D): El Salto a Circuitos Ruidosos

El gran avance de Dennis, Kitaev, Landahl y Preskill (2002) no fue solo analizar errores en un instante congelado (2D), sino preguntar: **¿qué ocurre cuando las mediciones de los estabilizadores también fallan con el tiempo?**

### Mnemotecnia Visual 6: El Bloque de Queso Suizo en 3D (Espacio-Tiempo)
Imagina que apilas fotografías de nuestra Ciudad de los Canales (2D) una encima de otra a medida que avanza el tiempo $t = 0, 1, 2, \dots, T$. Ahora tienes un bloque tridimensional $(x, y, t)$:
*   **Las aristas horizontales** (en un plano de tiempo fijo $t$) representan **errores en los qubits de datos** que ocurrieron entre la ronda $t-1$ y la ronda $t$.
*   **Las aristas verticales** (que conectan el mismo vértice $v$ en el tiempo $t$ con el tiempo $t+1$) representan **errores de medición** (cuando el aparato que mide el estabilizador $A_v$ miente y reporta $-1$ en lugar de $+1$, o viceversa).

En este espacio-tiempo 3D:
*   Un error de datos en una arista horizontal enciende **dos defectos espaciales** en ese mismo instante $t$ (los dos extremos de la arista).
*   Un error de medición en una arista vertical enciende **dos defectos temporales**: uno en el instante $t$ (cuando empieza la mentira) y otro en el instante $t+1$ (cuando la medición vuelve a decir la verdad y el cambio de paridad se detecta).

¡Ambos tipos de errores (de datos y de medición) se unifican como **cadenas de $1$-celdas en un complejo cúbico 3D**, y los defectos detectados (cambios en el síndrome entre rondas consecutivas) son simplemente los **puntos frontera $\partial_1$ en 3D** de estas líneas de universo (*world lines*)!

> **Pregunta Final de Síntesis (Preparación para el Capítulo Principal):**
> Supongamos que un qubit de datos sufre un error $Z$ en el tiempo $t = 1$ y nadie lo corrige, permaneciendo allí hasta $t = 5$. Si definimos un **evento de detección** (*detector*, como en Stim/PyMatching) como el $\text{XOR}$ entre la medición de un estabilizador en el tiempo $t$ y su medición en el tiempo $t-1$:
> 1. ¿En qué instantes de tiempo específicos ($t = 1, 2, 3, 4, 5$) se encenderán los detectores?
> 2. Si ahora, en lugar de un error de datos, ocurre un **único error de medición** aislado exactamente en $t = 3$, ¿en qué instantes de tiempo se encenderán los detectores?
> 3. ¿Cómo logra el decodificador tridimensional (en espacio-tiempo) distinguir entre un error de datos persistente y un error de medición aislado?
