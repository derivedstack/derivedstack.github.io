---
title: Class field theory for function fields
published: 2026-11-13
tags: [ 'math.AG', 'math.NT' ]
draft: false
---

The class field theory for global fields describes the Galois group $\mathrm{Gal}(K^\mathrm{ab}/K)$ in terms of the idéle class group $C_K=\mathrm{GL}_1(K)\!\setminus\!\mathrm{GL}_1(\mathbb{A}_K)$. More precisely, the class field theory gives rise to the Artin map

$$
\mathrm{Art}_K:C_K\to\mathrm{Gal}(K^\mathrm{ab}/K)
$$

and it more or less identifies the idéle class group with the Abelianized Weil group $W_K^\mathrm{ab}$.

That is, the characters of idéle class group correspond to 1-dimensional Galois representations; the Langlands correspondence for $\mathrm{GL}_1$ says that the automorphic representations of $\mathrm{GL}_1$ correspond to 1-dimensional Galois representations.

If $X$ is a smooth projective geometrically connected curve over $\mathbb{F}_q$, then the class field theory for the global function field $K=\mathbb{F}_q(X)$ can be purely described in terms of algebraic geometry. In this post, we give an exposition on the geometric approach to the class field theory for global function fields with Langlands philosophy in mind.

## Review of the arithmetic picture

Let $X$ be a geometrically connected smooth projective curve over $\mathbb{F}_q$, let $K=\mathbb{F}_q(X)$ be the function field of $X$, let $\mathcal{O}_x$ be the completion of the local ring of $X$ at a closed point $x$ with the fractional field $K_x$ and let $\eta:\mathrm{Spec}\,K\to X$ be the (unique) generic point of $X$.

The closed points of $X$ determines a (non-Archimedean) places of $K$, so the ring of adéles of $K$ is

$$
\mathbb{A}_K=\underset{x}{\prod}'K_x
$$

and the corresponding group of idéles $\mathbb{I}_K$. There is an embedding $K^\times\hookrightarrow\mathbb{I}_K$, and the idéle class group is $C_K=K^\times\!\setminus\!\mathbb{I}_K$. The maximal open compact subgroup of the idéle class group is $\mathcal{O}_{\mathbb{A}_K}^\times=\prod_x\mathcal{O}_x^\times$. Then the unramified automorphic quotient for $\mathrm{GL}_1$ is the double quotient

$$
\mathrm{GL}_1(K)\!\setminus\!\mathrm{GL}_1(\mathbb{A}_K)/\mathrm{GL}_1(\mathcal{O}_{\mathbb{A}_K}).
$$

Then the unramified class field theory for function fields gives the following statement.

>**Theorem 1.** For every global function field $K$, there exists a canonical homomorphism (called the global Artin map)
>
>$$
>\mathrm{Art}_K:K^\times\!\setminus\!\mathbb{A}_K^\times/\mathcal{O}_{\mathbb{A}_K}^\times\to\mathrm{Gal}(K^\mathrm{unr}/K)^\mathrm{ab},\quad [(a_x)_x]\mapsto \prod_x\mathrm{Frob}_x^{\mathrm{ord}_x(a_x)}
>$$
>
>which induces an isomorphism $\widehat{K^\times\!\setminus\!\mathbb{A}_K^\times/\mathcal{O}_{\mathbb{A}_K}^\times}\simeq\,\,\mathrm{Gal}(K^\mathrm{unr}/K)^\mathrm{ab}$.

## First geometric reformulation

We want to understand the right hand side more geometrically. Recall that the étale fundamental group $\pi_1^\mathrm{\acute{e}t}(X,\overline{x})$ of $X$ at a geometric point $\overline{x}:\mathrm{Spec}\,\overline{k}\to X$ is defined as the automorphism group of the fiber functor $\omega_{\overline{x}}:\mathrm{F\acute{E}t}_X\to\mathrm{Fin}$. Then the Galois group of the maximal unramified extension can be identified with the étale fundamental group at the geometric point $\overline{\eta}:\mathrm{Spec}\,\overline{K}\to X$.

>**Proposition 2.** Let $X$ be an integral normal scheme with function field $K$ with generic point $\eta$. Then the natural map
>
>$$
>\mathrm{Gal}(\overline{K}/K)\to\pi_1^\mathrm{\acute{e}t}(\eta,\overline{\eta})\to\pi_1^\mathrm{\acute{e}t}(X,\overline{\eta})
>$$
>
>is identified with the quotient map $\mathrm{Gal}(\overline{K}/K)\to\mathrm{Gal}(K^\mathrm{unr}/K)$. In particular, there is a natural isomorphism $\pi_1^\mathrm{\acute{e}t}(X,\overline{\eta})\simeq\mathrm{Gal}(K^\mathrm{unr}/K)$.


Now we want to interpret the left hand side geometrically. We identify the unramified automorphic quotient $K^\times\!\setminus\!\mathbb{A}_K^\times/\mathcal{O}_{\mathbb{A}_K}^\times$ with the rational points of the Picard variety of $X$:

>**Proposition 3.** There is a natural isomorphism
>
>$$
>K^\times\!\setminus\!\mathbb{A}_K^\times/\mathcal{O}_{\mathbb{A}_K}^\times\xrightarrow{\simeq}\mathrm{Pic}_X(\mathbb{F}_q),\quad [(a_x)_x]\mapsto \sum_x\mathrm{ord}_x(a_x)[x].
>$$

Combining these two, we have the following reformulation:

>**Theorem 4.** For every smooth projective geometrically connected curve $X$ with the generic point $\overline{\eta}$, there exists a canonical homomorphism (called the global Artin map)
>
>$$
>\mathrm{Art}_X:\mathrm{Pic}_X(\mathbb{F}_q)\to\mathrm{\pi}_1^{\mathrm{\acute{e}t}}(X,\overline{\eta})^\mathrm{ab}
>$$
>
>which induces an isomorphism $\widehat{\mathrm{Pic}_X(\mathbb{F}_q)}\simeq\mathrm{\pi}_1^{\mathrm{\acute{e}t}}(X,\overline{\eta})^\mathrm{ab}$.

In other words, the characters of the Picard group correspond to the characters of the étale fundamental group. The Langlands correspondence for $\mathrm{GL}_1$ says that the characters of the Picard group correspond to characters of the étale fundamental group of $X$.

## Second geometric reformulation: categorification

Let $x$ be a closed point of $X$ and let $L(x):=L\otimes\mathcal{O}(x)$ be the twist of $L\in\mathrm{Pic}(X)$ by the divisor $x$. Recall that the Hecke operator is defined as

$$
T_x(L)=L(x)
$$

For an automorphic function

$$
f:\mathrm{Pic}(X)\to\overline{\mathbb{Q}}_\ell
$$

The Hecke operator acts as

$$
(T_xf)(L)=f(L(x)).
$$

If $f=f_\chi$ arises from an unramified automorphic character $\chi:K^\times\!\setminus\!\mathbb{A}_K^\times/\mathcal{O}^\times_{\mathbb{A}_K}\to\overline{\mathbb{Q}}_\ell$, then

$$
(T_xf_\chi)(L)=\chi(\varpi_x)f_\chi(L)
$$

where $\varpi_x$ is the uniformizer of $\mathcal{O}_x$. That is, $f_\chi$ is a Hecke eigenfunction with eigenvalue $\chi(\varpi_x)$. By the unramified class field theory, it corresponds to a $\overline{\mathbb{Q}}_\ell$-local system of rank 1 over $X$ with eigenvalues $\lambda_x=\mathrm{Tr}(\mathrm{Frob}_x\mid E_x)$. Therefore, the Langlands correspondence for $\mathrm{GL}_1$ says that the $\mathbb{Q}_\ell$-local systems $E$ of rank 1 on $X$ gives Hecke eigenfunctions $f_E$ on $\mathrm{Pic}_X$ with Hecke eigenvalues given by the Frobenius traces of $E$. Our goal is to categorify this picture.

If $\mathcal{F}$ is a sheaf on $Y$ over $\mathbb{F}_q$, it gives rise to a function

$$
f_\mathcal{F}:Y(\mathbb{F}_q)\to\overline{\mathbb{Q}}_\ell,\quad y\mapsto\mathrm{Tr}(\mathrm{Frob}_y\mid\mathcal{F}_{\bar{y}}).
$$

Instead of studying functions on $\mathrm{Pic}_X$, we are interested in studying sheaves on the moduli stack $\mathrm{Bun}_1=\mathcal{Pic}_X$, so Hecke eigenfunctions will be Hecke eigensheaves. For $G=\mathrm{GL}_1$, the Hecke eigensheaf condition is very easy to state.

Let $h^{\leftarrow}:X\times\mathrm{Pic}_X\to\mathrm{Pic}_X$ be the map

$$
h_x^{\leftarrow}(\mathcal{L}):=\mathcal{L}(x).
$$

The unramified class field theory for function fields now translates to the following:

>**Theorem 5.** For any $\ell$-adic local system $E$ of rank 1 over a smooth projective geometrically connected curve $X$ over $\mathbb{F}_q$, there exists an $\ell$-adic perverse sheaf $\mathrm{Aut}_E$ on $\mathrm{Pic}_X$ such that $\mathrm{Aut}_E$ is a Hecke eigensheaf with eigenvalue $E$. That is,
>
>$$
>h^{\leftarrow*}(\mathrm{Aut}_E)\simeq E\boxtimes\mathrm{Aut}_E.
>$$

Here I sketch the construction of the Hecke eigensheaf $\mathrm{Aut}_E$.

<details>
<summary>Proof sketch.</summary>

Consider the Abel-Jacobi map $\mathrm{AJ}_d:\mathrm{Sym}^d(X)\to\mathrm{Pic}^d_X$ that sends an effective divisor $D$ to its associated line bundle $\mathcal{O}_X(D)$. For $d>2g-2$, the Abel-Jacobi map $\mathrm{AJ}_d$ is a projective bundle with fibers $\mathrm{AJ}_d^{-1}(\mathcal{L})=\mathbb{P}H^0(X,\mathcal{L})$ which is a projective space of dimension $d-g$.

To construct a local system $E^{(d)}$ on $\bigcup_{d>2g-2}\mathrm{Sym}^d(X)$ satisfying

$$
\widetilde{h}^{\leftarrow*}(E^{(d+1)})\simeq E\boxtimes E^{(d)}
$$

where $\widetilde{h}:\mathrm{Sym}^d(X)\times X\to\mathrm{Sym}^{d+1}(X)$ is the map $(D,x)\mapsto D+[x]$. We set

$$
E^{(d)}:=(\mathrm{Sym}^d_*(E^{\boxtimes n}))^{S_d}.
$$

Since $E^{(d)}$ is a local system on $\mathrm{Sym}^d(X)$ for $d>2g-2$ the restrictions to fibers of the Abel-Jacobi map is a constant sheaf. Since the fibers of the Abel-Jacobi map are projective spaces, they are simply connected. Hence there exists a local system $\mathrm{Aut}_E^d$ on $\mathrm{Pic}_X^d$ such that $E^{(d)}=\mathrm{AJ}_d^*(\mathrm{Aut}_E^d)$. Then by construction $\mathrm{Aut}_E^d$ is a Hecke eigensheaf on $\bigcup_{d>2g-2}\mathrm{Pic}^d_X$.

To extend this to the other remaining components, we will use induction for $d\leq 2g-2$. Observe that for $x\in X$ and $d>2g-1$ there is an isomorphism $\mathrm{Aut}_E^d\simeq E_x^*\otimes h_x^{\leftarrow *}(\mathrm{Aut}_E^d)$, where $h_x^{\leftarrow}(\mathcal{L})=\mathcal{L}(x)$. Then for any $N$-tuple of points and $d>2g-2+N$ there is a natural isomorphism

$$
\mathrm{Aut}_E^d\simeq\bigotimes_{i=1}^NE_{x_i}^*\otimes (h_{x_1}^{\leftarrow *}\circ\cdots\circ h_{x_N}^{\leftarrow *}(\mathrm{Aut}_E^{d+N}))
$$

and a compatible system of natural isomorphisms

$$
\bigotimes_{i=1}^NE_{x_i}^*\otimes (h_{x_1}^{\leftarrow *}\circ\cdots\circ h_{x_N}^{\leftarrow *}(\mathrm{Aut}_E^{d+N}))\simeq \bigotimes_{i=1}^NE_{x_i}^*\otimes (h_{y_1}^{\leftarrow *}\circ\cdots\circ h_{y_N}^{\leftarrow *}(\mathrm{Aut}_E^{d+N}))
$$

for any $N$-tuple of points $(x_i)_i$ and $(y_i)_i$ of $X$ for $d>2g-2$.

Now we define $\mathrm{Aut}_E^d$ on $\mathrm{Pic}_X^d$ for $d=2g-1-N$ by the above formula by using any $N$-tuple of points of $X$. Then the resulting sheaf does not depend on the choices of the points. To see this, choose $x_0\in X$ and for $d=2g-1$ we write

$$
\mathrm{Aut}_E^{2g-1}=(E_{x_0}^*)^{\otimes N}\otimes(h_{x_0}^{\leftarrow *}\circ\cdots\circ h_{x_0}^{\leftarrow*}(\mathrm{Aut}_E^{2g-1+N})).
$$

Then the similar isomorphism for $d=2g-1-N$, is just the case $d=2g-1$ which we already know, which can be seen by applying $N$ times $h_{x_0}^{\leftarrow*}$ and tensoring with $(E_{x_0}^*)^{\otimes N}$ on both sides. By induction we have Hecke eigensheaves $\mathrm{Aut}_E^d$ on $\mathrm{Pic}_X^d$ for $d=2g-1-N$ and we obtain a Hecke eigensheaf on $\mathrm{Pic}_X$ and the proof is complete.<span class='qed'>$\square$</span>

</details>

## The big picture: the geometric Langlands correspondence for $\mathrm{GL}_n$

As we can see in the proof of geometric class field theory, studying the Langlands correspondence in geometric setting allows us to see more informations that are "invisible" such as the Abel-Jacobi map. Here I sketch the statement of the unramified geometric Langlands correspondence for $\mathrm{GL}_n$.

Fix a prime $\ell\neq p$. Recall the space of **unramified automorphic functions**

$$
\mathcal{A}:=\mathrm{Funct}(\mathrm{GL}_n(K)\!\setminus\!\mathrm{GL}_n(\mathbb{A}_K)/\mathrm{GL}_n(\mathcal{O}_{\mathbb{A}_K}),\overline{\mathbb{Q}}_\ell).
$$

For each closed point $x\in |X|$, there is an action of the **Hecke algebra** $\mathcal{H}_x$:

$$
\mathcal{H}_x=\mathrm{Funct}(\mathrm{GL}_n(\mathcal{O}_x)\!\setminus\!\mathrm{GL}_n(K_x)/\mathrm{GL}_n(\mathcal{O}_x),\overline{\mathbb{Q}}_\ell)
$$

which acts as

$$
(T_xf)(g)=\int_{\mathrm{GL}_n(K_x)}f(gh_x^{-1})T(h_x)\,dh_x
$$

where the Haar measure is normalized so that $\int_{\mathrm{GL}(\mathcal{O}_x)}\,dh_x=1$.

Recall that

$$
\mathcal{H}_x\simeq\overline{\mathbb{Q}}_\ell[T_x^1,...,T_x^n,(T_x^n)^{-1}]
$$

where $T_x^i$ is the characteristic function of the double coset

$$
\mathrm{GL}_n(\mathcal{O}_x)\begin{pmatrix}\varpi_xI_i & 0\\
0 & I_{n-i}\end{pmatrix}\mathrm{GL}_n(\mathcal{O}_x)
$$

The first ingredient for geometrization is to identify $\mathrm{GL}_n(K)\!\setminus\!\mathrm{GL}_n(\mathbb{A}_K)/\mathrm{GL}_n(\mathcal{O}_{\mathbb{A}_K})$ with a geometric object.

>**Theorem 6 (Weil's uniformization theorem).** There is a natural identification
>
>$$
>\mathrm{GL}_n(K)\!\setminus\!\mathrm{GL}_n(\mathbb{A}_K)/\mathrm{GL}_n(\mathcal{O}_{\mathbb{A}_K})\simeq\mathrm{Bun}_n(\mathbb{F}_q).
>$$

The space of unramified automorphic functions $\mathcal{A}=\mathrm{Funct}(\mathrm{Bun}_n(\mathbb{F}_q),\overline{\mathbb{Q}}_\ell)$ can be interpreted as sheaves on $\mathrm{Bun}_n$.

Now we geometrize the Hecke algebra $\mathcal{H}_x$. One of the advantage with geometric interpretation is that we can define the Hecke operator globally.

>**Definition 7.** The **moduli stack of modifications** is the stack of the quadraples
>
>$$
>\mathrm{Hecke}^i=\left\{(x,M,M',\beta)\,\middle|\,\substack{x\in X,\\M,M'\in\mathrm{Bun}_n,\\\beta:M\hookrightarrow M'\\M'/M\simeq k_x^{\oplus i}}\right\}.
>$$

The stack $\mathrm{Hecke}^i$ comes with the correspondence

$$
\mathrm{Bun}_n\xleftarrow{h^\leftarrow_i}\mathrm{Hecke}^i\xrightarrow{\pi_i\times h^\to_i}X\times\mathrm{Bun}_n
$$

where $h^\leftarrow_i(x,M,M',\beta)=M$, $h^\to(x,M,M',\beta)=M'$ and $\pi_i(x,M,M',\beta)=x$. To see the connection with the classical Hecke algebra, we define the **local Hecke stack at $x$** as the pullback $\mathrm{Hecke}^i_x:=\mathrm{Hecke}^i\times_X\{x\}$. Taking the rational points, we observe that the classical Hecke operator is

$$
T_x^if:=(h_i^\to)_!(h_i^\leftarrow)^*f.
$$

>**Definition 8.** The **Hecke operator** is defined as
>
>$$
>\mathrm{H}^i:D^b_c(\mathrm{Bun}_n,\overline{\mathbb{Q}}_\ell)\to D^b_c(X\times\mathrm{Bun}_n,\overline{\mathbb{Q}}_\ell),\quad \mathcal{F}\mapsto (\pi\times h_i^\to)_!(h_i^\leftarrow)^*\mathcal{F}[i(n-i)].
>$$
>
>We say that an object $\mathcal{K}\in D^b_c(\mathrm{Bun}_n,\overline{\mathbb{Q}}_\ell)$ is a **Hecke eigensheaf** with eigenvalue $E$ if $\mathrm{H}^i(\mathcal{K})\simeq\bigwedge^iE\boxtimes\mathcal{K}$ for all $i$.

Now we are ready to state the geometric Langlands conjecture.

>**Theorem 9 (Frenkel-Gaitsgory-Vilonen).** For any irreducible $\ell$-adic local system $E$, there exists a non-zero $\ell$-adic perverse sheaf $\mathrm{Aut}_E$ which is a Hecke eigensheaf for $E$. Moreover, it is irreducible on each connected components $\mathrm{Bun}_n^d$.
