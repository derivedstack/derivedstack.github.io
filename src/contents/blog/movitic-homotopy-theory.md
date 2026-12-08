---
title: What on earth is... motivic homotopy theory?
published: 2026-12-06
tags: [ 'math.AG', 'math.AT', 'math.NT' ]
draft: false
---

Consider the ordinary homotopy theory where one considers the $\infty$-category of anima $\mathrm{Ani}$. The simplicial interval $\Delta^1\simeq[0,1]$ is contractible, but identifying the opposite sides gives the circle $S^1=\Delta^1/\partial\Delta^1$. In the $\infty$-category of pointed anima, smashing with circle gives the suspension functor $\Sigma=S^1\wedge -$.

What should play the roles of an interval and the circle in algebraic geometry? The affine line $\mathbb{A}^1$ is a natural candidate for the interval: both its real and complex realizations are contractible. For the circle, the situation is more complicated: over $\mathbb{C}$, the multiplicative group $\mathbb{G}_m(\mathbb{C})=\mathbb{C}^\times$ deformation retracts onto a circle while over $\mathbb{R}$, $\mathbb{G}_m(\mathbb{R})=\mathbb{R}^\times$ deformation retracts onto two points. On the other hand, the projective line looks like a circle over $\mathbb{R}$ and a sphere over $\mathbb{C}$. In fact, there are several algebraic models for spheres in algebraic geometry.

| Scheme $X$ | Homotopy type of $X(\mathbb{R})^\mathrm{an}$ | Homotopy type of $X(\mathbb{C})^\mathrm{an}$ |
| :-------: | :------------------------: | :---------------------------: |
| $\mathbb{A}^n$ | $\mathrm{pt}$ | $\mathrm{pt}$ |
| $\mathbb{P}^1$ | $S^1$ | $S^2$ |
| $\mathbb{G}_m$ | $S^0$ | $S^1$ |
| $\mathbb{A}^n-0$ | $S^{n-1}$ | $S^{2n-1}$ |
| $y^3=x^2$ (cuspidal curve) | $\mathrm{pt}$ | $\mathrm{pt}$ |
| $y^2=x^2(x+1)$ (nodal curve) | $S^1$ | $S^1$ |
| $Q_{2n-1}=V_{\mathbb{A}^{2n}}(\sum_{i=1}^nx_iy_i-1)$ | $S^{n-1}$ | $S^{2n-1}$ |
| $Q_{2n}=V_{\mathbb{A}^{2n+1}}(\sum_{i=1}^nx_iy_i-z(1+z))$ | $S^n$ | $S^{2n}$ |

The above table suggests two things to ask a homotopy theory for algebraic geometry. First, $\mathbb{A}^1$ needs to be contractible: the projection $X\times\mathbb{A}^1\to X$ needs to be an equivalence. Second, we need to consider several algebraic models for the sphere, that admits the real and complex realizations.

Moreover, we want a nice homotopy theory for algebraic geometry that plays nicely with ordinary homotopy theory. In particular, we want to keep both the simplicial sphere $S^1$ and also the algebraic objects like $\mathbb{G}_m$. To put anima and schemes in the same category, fix a base scheme $S$ which is assumed to be Noetherian finite-dimensional, and consider presheaves of anima on smooth $S$-schemes

$$
\mathcal{P}(\mathrm{Sm}_S)=\mathrm{PShv}(\mathrm{Sm}_S^\mathrm{op},\mathrm{Ani})
$$

(By convention, smooth schemes over $S$ means smooth separated of finite type over $S$). A smooth scheme naturally sits through the functor of points, while an anima sits as a constant presheaf. In particular, the simplicial circle comes from $\mathrm{Ani}$ and while $\mathbb{G}_m$ comes from $\mathrm{Sch}_S$.

I found that a lot of references on motivic homotopy theory still uses the notion of model categories. In this article I give a modern viewpoint of the motivic homotopy theory towards motivic cohomology groups.

## Nisnevich topology and the $\mathbb{A}^1$-invariance

>**Definition 1.**
>
>1. We say that $\{U_i\to X\}_{i\in I}$ is a **Nisnevich cover** if each $U_i\to X$ is étale, and for each $x\in X$ there is an index $i\in I$ and $y\in U_i$ over $x$ which induces isomorphism of residue fields.
>2. A **Nisnevich sheaf** is a presheaf of anima $\mathcal{F}\in\mathcal{P}(\mathrm{Sm}_S)$ that satisfies Nisnevich descent.
>3. A presheaf of anima $\mathcal{F}:\mathrm{Sm}_S^\mathrm{op}\to\mathrm{Ani}$ is called **$\mathbb{A}^1$-invariant** if for any smooth scheme $X$ over $S$, the natural map
>
>$$
>\mathcal{F}(X\times_S\mathbb{A}^1_S)\xrightarrow{\sim}\mathcal{F}(X)
>$$
>
>is an equivalence.

Let $\mathrm{Shv}_\mathrm{Nis}(\mathrm{Sm}_S)$ be the full subcategory of Nisnevich sheaves, and let $\mathcal{P}_{\mathbb{A}^1}(\mathrm{Sm}_S)$ be the full subcategory of $\mathbb{A}^1$-invariant presheaves. Then the inclusions admit left adjoints $L_\mathrm{Nis}:\mathcal{P}(\mathrm{Sm}_S)\to \mathrm{Shv}_\mathrm{Nis}(\mathrm{Sm}_S)$ and $L_{\mathbb{A}^1}:\mathcal{P}(\mathrm{Sm}_S)\to\mathcal{P}_{\mathbb{A}^1}(\mathrm{Sm}_S)$ called the **Nisnevich localization** and the **$\mathbb{A}^1$-localization** functor.

>**Remark 2.** One reason to consider Nisnevich topology instead of étale is that the algebraic $K$-theory does not satisfy étale descent. Also, Zariski is too coarse to have a nice homotopy theory in algebraic geometry.

>**Definition 3.** The $\infty$-category of **motivic spaces** over $S$ is
>
>$$
>\mathrm{Spc}(S):=\mathcal{P}_{\mathbb{A}^1}(\mathrm{Sm}_S)\cap\mathrm{Shv}_\mathrm{Nis}(\mathrm{Sm}_S).
>$$

Let $L_\mathrm{mot}:\mathcal{P}(\mathrm{Sm}_S)\to\mathrm{Spc}(S)$ be the left adjoint of the natural inclusion which will be referred as the **motivic localization**.

>**Remark 4.** To get a motivic space from a presheaf it does not suffice to $\mathbb{A}^1$-localize and then Nisnevich localize, since $\mathbb{A}^1$-localization might break Nisnevich descent and Nisnevich localization might break $\mathbb{A}^1$-invariance. However, it holds that
>
>$$
>L_\mathrm{mot}\mathcal{F}\simeq\varinjlim_{n\geq 0}(L_{\mathbb{A}^1}L_\mathrm{Nis})^n\mathcal{F}\simeq\varinjlim_{n\geq 0}(L_\mathrm{Nis}L_{\mathbb{A}^1})^n\mathcal{F}.
>$$

Here are some examples of motivic spaces.

>**Example 5.**
>
>1. Under the composition of the motivic localization and the Yoneda embdding $\mathrm{Sm}_S\hookrightarrow\mathcal{P}(\mathrm{Sm}_S)$, any smooth scheme $X$ over $S$ can be viewed as a motivic space which we write this $X$ by abusing notation.
>2. Any $S\in\mathrm{Ani}$ gives rise to a constant presheaf, whose motivic localization we also call $S$.

In a similar way, any simplicial variety, (derived) stack, etc gives rise to motivic spaces.

Let $\mathrm{Spc}(S)_*$ denote the category of pointed motivic spaces, with smash product $\wedge$. Recall that we have two types of motivic spheres, arising from topology (simplicial spheres) and algebraic geometry ($\mathbb{G}_m$ or $\mathbb{P}^1$ for example). This is the source of the bigrading in motivic homotopy theory.

>**Proposition 6.** In $\mathrm{Spc}(S)_*$, there is an equivalence
>
>$$
>\mathbb{P}^1\simeq S^1\wedge\mathbb{G}_m,\quad \mathbb{A}^n-0\simeq S^{n-1}\wedge\mathbb{G}_m^{\wedge n}
>$$
>$$
>Q_{2n-1}\simeq S^{n-1}\wedge\mathbb{G}_m^{\wedge n},\quad Q_{2n}\simeq S^n\wedge\mathbb{G}_m^{\wedge n}
>$$
>
>for $n\geq 1$.

<details>
<summary>Proof.</summary>

(i) Consider the standard affine cover of $\mathbb{P}^1$ gives a pushout $\mathbb{P}^1\simeq\mathbb{A}^1\coprod_{\mathbb{G}_m}\mathbb{A}^1$ in motivic spaces by Zariski descent. Because affine lines are $\mathbb{A}^1$-contractible, $\mathbb{P}^1\simeq S^1\wedge\mathbb{G}_m$.

(ii) For the second equivalence, the case $n=1$ is immediate. For $n\geq 2$, let $U=\mathbb{A}^{n-1}-0$. Cover $\mathbb{A}^n-0$ by $U\times\mathbb{A}^1$ and $\mathbb{A}^{n-1}\times\mathbb{G}_m$ which has intersection $U\times\mathbb{G}_m$. By Zariski descent, this gives a pushout square in motivic spaces and induction gives the equivalence.

(iii) Projecting the odd quadric $\sum_ix_iy_i=1$ to the $x$-coordinates is a Zariski-locally trivial $\mathbb{A}^{n-1}$-bundle over $\mathbb{A}^n-0$. Therefore we have the desired equivalence.

(iv) For the last, we have $Q_{2n}\simeq(\mathbb{P}^1)^{\wedge n}$ by [[ADF14, Theorem 2.2.5]](https://arxiv.org/abs/1408.0413) and now use $\mathbb{P}^1\simeq S^1\wedge\mathbb{G}_m$.<span class='qed'>$\square$</span>

</details>

This computation justifies the following definition.

>**Definition 7.** The **motivic sphere** in bidgree $(p,q)$ is the object
>
>$$
>S^{p,q}:=S^{p-q}\wedge\mathbb{G}_m^{\wedge q}.
>$$

The motivic sphere gives rise to the analogous suspension-loop adjunction in $\mathrm{Spc}(S)_*$. Let $\Sigma^{p,q}:=S^{p,q}\wedge-$. Then, we have an adjunction

$$
\Sigma^{p,q}:\mathrm{Spc}(S)_*\leftrightarrows\mathrm{Spc}(S)_*:\Omega^{p,q}.
$$


## Motivic stable homotopy theory

We briefly recall the definition of the stable $\infty$-category of spectra $\mathrm{Sp}$. 

>**Proposition 8.** ([[AI25, Proposition 1.2.2]](https://arxiv.org/pdf/2204.03434)) Let $\mathcal{C}\in\mathrm{CAlg}(\mathrm{Pr}^L)$ and $X\in\mathcal{C}$. If $\mathrm{Mod}_\mathcal{C}(\mathrm{Pr}^L)[X^{-1}]$ is the full subcategory of $\mathrm{Mod}_\mathcal{C}(\mathrm{Pr}^L)$ spanned by $\mathcal{C}$-modules $\mathcal{D}$ such that $-\otimes X:\mathcal{D}\xrightarrow{\sim}\mathcal{D}$ is an equivalence, then the inclusion functor
>
>$$
>\mathrm{Mod}_\mathcal{C}(\mathrm{Pr}^L)[X^{-1}]\hookrightarrow\mathrm{Mod}_\mathcal{C}(\mathrm{Pr}^L)
>$$
>
>admits a left adjoint $(-)[X^{-1}]$ which is a smashing localization, i.e., there is an equivalence of $\infty$-categories
>
>$$
>\mathrm{Mod}_\mathcal{C}(\mathrm{Pr}^L)[X^{-1}]\simeq\mathrm{Mod}_{\mathcal{C}[X^{-1}]}(\mathrm{Pr}^L).
>$$


>**Definition 9.** For $\mathcal{D}\in\mathrm{Mod}_\mathcal{C}(\mathrm{Pr}^L)$, the **formal inversion** of $X\in\mathcal{C}$ in $\mathcal{D}$ is $\mathcal{D}[X^{-1}]$.

The $\infty$-category of spectra is defined as the formal inversion

$$
\mathrm{Sp}:=\mathrm{Ani}_*[(S^1)^{-1}].
$$

More generally, if $\mathcal{D}$ is presentable $\infty$-category, then $\mathcal{D}_*$ is presentably tensored over $\mathrm{Ani}_*$ and there is an equivalence

$$
\mathrm{Sp}(\mathcal{D})\simeq\mathcal{D}_*[(S^1)^{-1}]\simeq\mathrm{Sp}\otimes_{\mathrm{Ani}}\mathcal{D}.
$$

However, it is hard to explicitly describe the elements in the formal inversion, so we will use an alternative approach, using telescopes.

>**Proposition 10.** There is an equivalence of $\infty$-categories
>
>$$
>\mathrm{Sp}\simeq\varinjlim(\cdots\xrightarrow{\Sigma}\mathrm{Ani}_*\xrightarrow{\Sigma}\mathrm{Ani}_*\xrightarrow{\Sigma}\mathrm{Ani}_*).
>$$

This holds because the cyclic permutation $\tau:(S^1)^{\otimes 3}\to(S^1)^{\otimes 3}$ is homotopic to the identity. See [[AI25, Section 1]](https://arxiv.org/pdf/2204.03434) for more details. Now we move to the motivic picture.

>**Definition 11.** The stable $\infty$-category of **motivic spectra** is
>
>$$
>\mathrm{SH}(S):=\mathrm{Spc}(S)_*[(\mathbb{P}^1)^{-1}].
>$$

Similarly, the cyclic permutation $\tau:(\mathbb{P}^1)^{\otimes 3}\to(\mathbb{P}^1)^{\otimes 3}$ is homotopic to the identity, and we have

$$
\mathrm{SH}(S)\simeq\varinjlim(\cdots\xrightarrow{\Sigma_{\mathbb{P}^1}}\mathrm{Spc}(S)_*\xrightarrow{\Sigma_{\mathbb{P}^1}}\mathrm{Spc}(S)_*\xrightarrow{\Sigma_{\mathbb{P}^1}}\mathrm{Spc}(S)_*).
$$

Analogous to the ordinary homotopy theory, it comes with an adjunction

$$
\Sigma^\infty_{\mathbb{P}^1}:\mathrm{Spc}(S)_*\leftrightarrows\mathrm{SH}(S)_*:\Omega^\infty_{\mathbb{P}^1}.
$$

>**Example 12.**
>
>1. The **motivic sphere spectrum** is the suspension spectrum $\mathbb{S}_\mathrm{mot}:=\Sigma^\infty S^0$.
>2. The **algebraic $K$-theory spectrum** is $\mathrm{KGL}_S:=(K,K,K,...)$.

Let $\xi:V\to X$ be an algebraic vector bundle and let $s:X\to V$ is the zero section, then the **Thom space** attatched to $V$ is

$$
\mathrm{Th}_X(\xi):=V/(V-s(V))
$$

which is an invertible object in $\mathrm{SH}(X)$.

>**Definition 13.** The **algebraic cobordism spectrum**
>
>$$
>\mathrm{MGL}_S:=\varinjlim_{(X,\xi)}\mathrm{Th}_X(\xi)
>$$
>
>where the colimit is over all $X\in\mathrm{Sm}_S$ and $\xi\in K(X)$ such that $\mathrm{rk}(\xi)=0$.

The object $\mathrm{MGL}_S$ is an $E_\infty$-ring object in $\mathrm{SH}(S)$ and is *universal* along oriented motivic ring spectrum.

>**Remark 14.** If $E\in\mathrm{SH}(S)$ is a motivic spectrum, then there is a cohomology theory associated to $E$. For any motivic space $X$, the **motivic $E$-cohomology groups** of $X$ is
>
>$$
>E^{p,q}(X)=\pi_{2p-q}\mathrm{Map}(\Sigma_{\mathbb{P}^1}^{\infty-q} X_+,E),\quad 2p-q\geq 0.
>$$
>
>One can extend this to all $p,q\in\mathbb{Z}$ by Bass construction.




If $k\subseteq\mathbb{C}$ is a subfield then there is a Betti realization functor

$$
\mathrm{Re}_\mathbb{C}:\mathrm{Sm}_k\to\mathrm{Top}
$$

which extends to a functor

$$
\mathrm{Re}_\mathbb{C}:\mathrm{SH}(k)\to\mathrm{Sp}.
$$

In particular, we have

$$
\mathrm{Re}_\mathbb{C}(\mathbb{S}_\mathrm{mot})=\mathbb{S},\quad \mathrm{Re}_\mathbb{C}(\mathrm{MGL})=\mathrm{MU},\quad \mathrm{Re}_\mathbb{C}(\mathrm{KGL})=\mathrm{KU}
$$

and one can similarly define the real realization functor with the analogous realizations.



## Motivic cohomology

To simplify the exposition we will work over a field, i.e., $S=\mathrm{Spec}\,k$. We want to construct a cohomology theory that is $R$-linear and and functorial. To do this, we define elementary finite correspondence between smooth schemes.

>**Definition 15.** Let $X,Y\in\mathrm{Sm}_k$. An **elementary finite correspondence** from $X$ to $Y$ is an integral closed subscheme $Z\subseteq X\times_kY$ whose projection to $X$ is finite surjective over $X$. For a ring $R$, we let $\mathrm{Corr}_k^R(X,Y)$ to be the free $R$-module generated by elementary finite correspondences.

>**Definition/Proposition 16.** There is an $\infty$-category $\mathrm{Corr}(\mathrm{Sm}_k;R)$ whose objects are smooth $k$-schemes $X\in\mathrm{Sm}_k$ and morphisms are isomorphism classes of $R$-linear elementary finite correspondence, with composition given by pullback.

There is a **graph functor**

$$
\gamma:\mathrm{Sm}_k\to\mathrm{Corr}(\mathrm{Sm}_k;R)
$$

that sends a morphism $X\to Y$ to an elementary finite correspondence $X\xleftarrow{\mathrm{id}}X\to Y$.

>**Proposition 17.** The $\infty$-category $\mathrm{Corr}(\mathrm{Sm}_k;R)$ admits a unique symmetric monoidal structure such that $\gamma$ is symmetric monoidal.

>**Definition 18.** The $\infty$-category of $R$-linear $\Sigma$-presheaf with transfers is the full subcategory
>
>$$
>\mathcal{P}_\Sigma(\mathrm{Corr}(\mathrm{Sm}_k;R))\subseteq\mathcal{P}(\mathrm{Corr}(\mathrm{Sm}_k;R))
>$$
>
>which sends finite coproducts to products.

The graph functor preserves finite coproducts, restriction along $\gamma$ defines a functor

$$
\gamma^*:\mathcal{P}_\Sigma(\mathrm{Corr}(\mathrm{Sm}_k;R))\to\mathcal{P}_\Sigma(\mathrm{Sm}_k)
$$

which admits a left adjoint

$$
R_\mathrm{tr}:\mathcal{P}_\Sigma(\mathrm{Sm}_k)\leftrightarrows\mathcal{P}_\Sigma(\mathrm{Corr}(\mathrm{Sm}_k;R)):\gamma^*
$$

Taking motivic localization of the left-hand side we obtain motivic spaces. Doing analogous process for the right-hand side gives the $\infty$-category of **$R$-linear motivic spaces with transfers**

$$
\mathrm{Spc}_\mathrm{tr}(k;R).
$$

>**Remark 19.** In the literature, $\mathrm{Spc}_\mathrm{tr}(k;R)$ is referred as **effective bounded below Voevodsky motives** $\mathrm{DM}^\mathrm{eff}_{\geq 0}(k;R)$.

The image of the motivic sphere $S^{p,q}$ under $R_\mathrm{tr}$ is denoted

$$
R(q)[p]:=R_\mathrm{tr}(S^{p,q}).
$$

In particular, $R(1)[2]$ is referred as the **Tate motive**. Taking the formal inversion with respect to the Tate motive gives us Voevodsky's construction of motives.

>**Definition 20.** The $\infty$-category of **motivic spectra with transfers** is the formal inversion
>
>$$
>\mathrm{SH}_\mathrm{tr}(k;R):=\mathrm{Spc}_\mathrm{tr}(k;R)[(R_\mathrm{tr}(\mathbb{P}^1))^{-1}].
>$$

In the literature, this is often referred as the $\infty$-category of **Voevodsky motives** $\mathrm{DM}(k;R)$. The functor $\gamma$ induces an adjunction

$$
R_\mathrm{tr}:\mathrm{SH}(k)\leftrightarrows\mathrm{SH}_\mathrm{tr}(k;R):\gamma^*
$$

where $R_\mathrm{tr}$ is symmetric monoidal, so $\gamma^*$ is lax symmetric monoidal.

>**Theorem 21.** If $k$ is perfect, then the transfer infinite suspension
>
>$$
>\Sigma^\infty_\mathrm{tr}:\mathrm{Spc}_\mathrm{tr}(k;R)\to\mathrm{SH}_\mathrm{tr}(k;R)
>$$
>
>is fully faithful.

Now we can define the motivic cohomology in this setup.

>**Definition 22.** The **motivic Eilenberg-MacLane spectrum** is defined as
>
>$$
>HR_\mathrm{mot}:=\gamma^*R_\mathrm{tr}(S^0).
>$$

The associated motivic cohomology for $HR_\mathrm{mot}$ is denoted by

$$
HR^{p,q}(X)=H^p_\mathrm{mot}(X,R(q)):=\pi_{2p-q}\mathrm{Map}(\Sigma^{\infty-q}_{\mathbb{P}^1}X_+,HR_\mathrm{mot})
$$

and called the **motivic cohomology** in bidegree $(p,q)$ with coefficients in $R$.

## Some examples of motivic cohomology

In this section we state some features of the motivic cohomology.

>**Example 23.** We have
>
>1. $H^{p,q}(X,R)=0$ for all $q<0$.
>2. If $X$ is irreducible, then $H^p(X,R(0))=H^p(X,R)$.
>3. We have
>
>$$
>H^0(X,\mathbb{Z}(1))=0,\quad H^1(X,\mathbb{Z}(1))=\mathcal{O}^\times(X),\quad H^2(X,\mathbb{Z}(1))=\mathrm{Pic}(X)
>$$
>
>4. We have $\mathbb{Z}/\ell(1)_\mathrm{\acute{e}t}\simeq\mu_\ell$ and
>
>$$
>H^1(X,\mathbb{Z}/\ell(1))\simeq H^1_\mathrm{\acute{e}t}(X,\mu_\ell).
>$$

In fact, the motivic cohomology groups agree with higher Chow groups.

>**Theorem 24 (Voevodsky).** Let $X$ be a smooth variety. Then,
>
>$$
>H^p(X,\mathbb{Z}(q))=\begin{cases}\mathrm{CH}^q(X,2q-p) & q\geq 0\text{ and }2q-p\geq 0\\0 & \text{otherwise}\end{cases}
>$$
>
>where $\mathrm{CH}^p(X,q)$ denotes the Bloch's higher Chow groups.

In particular, if $p=2q$ then it recovers the ordinary Chow groups

$$
H^{2q,q}(X,A)\cong\mathrm{CH}^q(X)\otimes A.
$$

>**Theorem 25 (Vanishing theorem, [[MVC06, Theorem 3.6, Theorem 19.3]](https://www.claymath.org/library/monographs/cmim02.pdf)).** If $X$ is smooth, then
>
>$$
>H^{p,q}(X,A)=0
>$$
>
>for $p>q+\dim X$ or $p>2q$.



>**Theorem 26 (Bloch-Kato).** Let $X$ be a smooth scheme over $k$, and let $\ell$ be an invertible element in $k$. Then the natural map
>
>$$
>H^p_\mathrm{mot}(X,\mathbb{Z}/\ell(q))\to H^p_\mathrm{\acute{e}t}(X,\mathbb{Z}/\ell(q))
>$$
>
>is an isomorphism for $q\geq p$ and injective for $q= p-1$, c.f. [[Hai17]](https://math.berkeley.edu/~phaine/files/Motivic_Overview.pdf).
