export const realAnalysis = {
  title: "Real Analysis I",
  topics: [

    // =====================================================
    // CHAPTER 1 — COMPLETENESS OF ℝ
    // =====================================================

    {
      id: "completeness",
      title: "Completeness and the Supremum Property",
      sections: [

        {
          type: "definition",
          content: [
            { text: "Let E ⊆ ℝ, E ≠ ∅." },
            { text: "A number α ∈ ℝ is called the supremum of E if:" },
            { math: "1.\\ a \\le \\alpha \\quad \\forall a \\in E" },
            { math: "2.\\ \\text{If } \\gamma < \\alpha, \\text{ then } \\gamma \\text{ is not an upper bound of } E" }
          ]
        },

        {
          type: "definition",
          content: [
            { text: "ℝ satisfies the Least Upper Bound Property:" },
            { text: "Every nonempty subset of ℝ bounded above has a supremum in ℝ." }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "If ℝ has the least upper bound property, then it also has the greatest lower bound property." }
          ]
        },

        {
          type: "practice",
          questions: [
            {
              question: "Prove that ℚ does not satisfy the least upper bound property.",
              solution: [
                { text: "Let A = {q ∈ ℚ : q² < 2}." },
                { text: "A is nonempty and bounded above in ℚ." },
                { text: "If ℚ were complete, A would have a supremum in ℚ." },
                { text: "That supremum must be √2." },
                { text: "But √2 is irrational." },
                { text: "Hence √2 ∉ ℚ, contradiction." },
                { text: "Therefore ℚ is not complete." }
              ]
            }
          ]
        }

      ]
    },

    // =====================================================
    // CHAPTER 2 — SEQUENCES
    // =====================================================

    {
      id: "sequences",
      title: "Sequences and Convergence",
      sections: [

        {
          type: "definition",
          content: [
            { text: "A sequence (a_n) converges to L ∈ ℝ if:" },
            { math: "\\forall \\epsilon > 0, \\exists N \\in \\mathbb{N} \\text{ such that } n \\ge N \\Rightarrow |a_n - L| < \\epsilon" }
          ]
        },

        // -----------------------------------------
        // LIMIT LAWS
        // -----------------------------------------

        {
          type: "theorem",
          content: [
            { text: "Limit Laws:" },
            { text: "If a_n → L and b_n → M, then:" },
            { math: "1.\\ a_n + b_n → L + M" },
            { math: "2.\\ a_n b_n → LM" },
            { math: "3.\\ \\frac{a_n}{b_n} → \\frac{L}{M} \\text{ if } M ≠ 0" }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "Proof of sum rule:" },
            { text: "Let ε > 0." },
            { text: "Choose N₁, N₂ such that:" },
            { math: "|a_n - L| < ε/2, \\ |b_n - M| < ε/2" },
            { text: "Then:" },
            { math: "|(a_n + b_n) - (L+M)| ≤ |a_n-L| + |b_n-M|" },
            { math: "< ε" }
          ]
        },

        // -----------------------------------------
        // MONOTONE CONVERGENCE
        // -----------------------------------------

        {
          type: "theorem",
          content: [
            { text: "Monotone Convergence Theorem:" },
            { text: "Every bounded monotone sequence converges." }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "Assume (a_n) increasing and bounded above." },
            { text: "Let L = sup{a_n}." },
            { text: "Let ε > 0." },
            { text: "Since L − ε is not upper bound, ∃ N such that a_N > L − ε." },
            { text: "For n ≥ N:" },
            { math: "L - \\epsilon < a_n \\le L" },
            { math: "|a_n - L| < \\epsilon" },
            { text: "Hence a_n → L." }
          ]
        },

        // -----------------------------------------
        // BOLZANO–WEIERSTRASS
        // -----------------------------------------

        {
          type: "theorem",
          content: [
            { text: "Bolzano–Weierstrass Theorem:" },
            { text: "Every bounded sequence has a convergent subsequence." }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "Let (a_n) be bounded." },
            { text: "There exist m, M such that m ≤ a_n ≤ M." },
            { text: "Divide [m,M] into two halves." },
            { text: "At least one half contains infinitely many terms." },
            { text: "Repeat to obtain nested intervals." },
            { text: "Lengths → 0." },
            { text: "By completeness, intersection contains L." },
            { text: "Construct subsequence converging to L." }
          ]
        },

        // -----------------------------------------
        // CAUCHY SEQUENCES
        // -----------------------------------------

        {
          type: "definition",
          content: [
            { text: "A sequence (a_n) is Cauchy if:" },
            { math: "\\forall \\epsilon > 0, \\exists N \\text{ such that } m,n ≥ N ⇒ |a_n - a_m| < \\epsilon" }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "Every convergent sequence is Cauchy." }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "Assume a_n → L." },
            { text: "Let ε > 0." },
            { text: "Choose N such that |a_n-L| < ε/2 for n ≥ N." },
            { text: "Then for m,n ≥ N:" },
            { math: "|a_n-a_m| ≤ |a_n-L| + |a_m-L|" },
            { math: "< ε" }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "Every Cauchy sequence in ℝ converges." }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "A Cauchy sequence is bounded." },
            { text: "By Bolzano–Weierstrass, it has a convergent subsequence." },
            { text: "Let subsequence converge to L." },
            { text: "Use Cauchy property to show whole sequence converges to L." }
          ]
        }

      ]
    },
        // =====================================================
    // CHAPTER 3 — INFINITE SERIES
    // =====================================================

    {
      id: "series",
      title: "Infinite Series",
      sections: [

        {
          type: "definition",
          content: [
            { text: "Let (a_n) be a sequence." },
            { text: "The infinite series ∑ a_n converges if the sequence of partial sums:" },
            { math: "S_n = \\sum_{k=1}^{n} a_k" },
            { text: "converges." }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "Cauchy Criterion for Series:" },
            { text: "∑ a_n converges iff for every ε > 0, there exists N such that for m > n ≥ N:" },
            { math: "|a_{n+1} + ... + a_m| < \\epsilon" }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "Comparison Test:" },
            { text: "If 0 ≤ a_n ≤ b_n and ∑ b_n converges, then ∑ a_n converges." }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "Since ∑ b_n converges, partial sums are bounded." },
            { text: "Since a_n ≤ b_n, partial sums of ∑ a_n are bounded above." },
            { text: "Thus ∑ a_n converges by monotone convergence." }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "Ratio Test:" },
            { text: "If lim |a_{n+1}/a_n| = L < 1, then ∑ a_n converges absolutely." }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "Choose r such that L < r < 1." },
            { text: "Eventually |a_{n+1}| ≤ r|a_n|." },
            { text: "Hence |a_n| ≤ C r^n." },
            { text: "Compare with geometric series." }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "Root Test:" },
            { text: "If limsup |a_n|^{1/n} = L < 1, then ∑ a_n converges absolutely." }
          ]
        },

        {
          type: "practice",
          questions: [
            {
              question: "Show that ∑ 1/n diverges.",
              solution: [
                { text: "Consider harmonic series." },
                { text: "Use integral comparison:" },
                { math: "\\int_1^{\\infty} 1/x dx = ∞" },
                { text: "Hence diverges." }
              ]
            }
          ]
        }

      ]
    },

    // =====================================================
    // CHAPTER 4 — CONTINUITY
    // =====================================================

    {
      id: "continuity",
      title: "Continuity and Compactness",
      sections: [

        {
          type: "definition",
          content: [
            { text: "f is continuous at c if:" },
            { math: "\\forall \\epsilon > 0, \\exists \\delta > 0 \\text{ such that } |x-c|<\\delta ⇒ |f(x)-f(c)|<\\epsilon" }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "Intermediate Value Theorem:" },
            { text: "If f continuous on [a,b] and f(a)<k<f(b), then ∃ c ∈ (a,b) such that f(c)=k." }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "Define S = {x ∈ [a,b] : f(x) < k}." },
            { text: "Let c = sup S." },
            { text: "Use continuity to show f(c)=k." }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "Extreme Value Theorem:" },
            { text: "A continuous function on a closed interval is bounded and attains its maximum and minimum." }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "Uniform Continuity:" },
            { text: "If f is continuous on [a,b], then f is uniformly continuous." }
          ]
        }

      ]
    },

    // =====================================================
    // CHAPTER 5 — DIFFERENTIATION
    // =====================================================

    {
      id: "differentiation",
      title: "Differentiation",
      sections: [

        {
          type: "definition",
          content: [
            { math: "f'(c) = \\lim_{h→0} \\frac{f(c+h)-f(c)}{h}" }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "If f is differentiable at c, then f is continuous at c." }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "Assume derivative exists." },
            { text: "Rewrite:" },
            { math: "f(c+h)-f(c) = h \\cdot \\frac{f(c+h)-f(c)}{h}" },
            { text: "Take limit as h→0." },
            { text: "Hence f(x)→f(c)." }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "Rolle’s Theorem:" },
            { text: "If f(a)=f(b) and f continuous on [a,b], differentiable on (a,b), then ∃ c such that f'(c)=0." }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "Mean Value Theorem:" },
            { text: "∃ c such that f'(c)=(f(b)-f(a))/(b-a)." }
          ]
        }

      ]
    },
        // =====================================================
    // CHAPTER 6 — RIEMANN INTEGRAL (FULL RIGOR)
    // =====================================================

    {
      id: "riemann",
      title: "Riemann Integral (Rigorous Development)",
      sections: [

        // -----------------------------------------
        // PARTITIONS
        // -----------------------------------------

        {
          type: "definition",
          content: [
            { text: "A partition P of [a,b] is a finite ordered set:" },
            { math: "P = \\{x_0, x_1, ..., x_n\\}" },
            { math: "a = x_0 < x_1 < ... < x_n = b" }
          ]
        },

        {
          type: "definition",
          content: [
            { text: "The mesh (norm) of P is:" },
            { math: "\\|P\\| = \\max_{1 \\le i \\le n}(x_i - x_{i-1})" }
          ]
        },

        // -----------------------------------------
        // UPPER AND LOWER SUMS
        // -----------------------------------------

        {
          type: "definition",
          content: [
            { text: "For bounded f on [a,b], define on each subinterval:" },
            { math: "M_i = \\sup \\{ f(x) : x \\in [x_{i-1}, x_i] \\}" },
            { math: "m_i = \\inf \\{ f(x) : x \\in [x_{i-1}, x_i] \\}" }
          ]
        },

        {
          type: "definition",
          content: [
            { text: "Upper sum:" },
            { math: "U(P,f) = \\sum_{i=1}^{n} M_i (x_i - x_{i-1})" },
            { text: "Lower sum:" },
            { math: "L(P,f) = \\sum_{i=1}^{n} m_i (x_i - x_{i-1})" }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "If P* is a refinement of P, then:" },
            { math: "L(P,f) \\le L(P^*,f) \\le U(P^*,f) \\le U(P,f)" }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "Refinement splits intervals into smaller ones." },
            { text: "Infimum increases or stays same." },
            { text: "Supremum decreases or stays same." },
            { text: "Hence inequalities follow." }
          ]
        },

        // -----------------------------------------
        // INTEGRABILITY
        // -----------------------------------------

        {
          type: "definition",
          content: [
            { text: "Define:" },
            { math: "\\underline{\\int_a^b} f = \\sup_P L(P,f)" },
            { math: "\\overline{\\int_a^b} f = \\inf_P U(P,f)" },
            { text: "f is Riemann integrable if the two are equal." }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "Integrability Criterion:" },
            { text: "f is integrable iff for every ε > 0, there exists partition P such that:" },
            { math: "U(P,f) - L(P,f) < \\epsilon" }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "If integrable, upper and lower integrals equal I." },
            { text: "Choose partitions approximating sup and inf within ε/2." },
            { text: "Conversely, if difference can be made arbitrarily small," },
            { text: "upper and lower integrals coincide." }
          ]
        },

        // -----------------------------------------
        // CONTINUOUS FUNCTIONS ARE INTEGRABLE
        // -----------------------------------------

        {
          type: "theorem",
          content: [
            { text: "If f is continuous on [a,b], then f is Riemann integrable." }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "Since [a,b] is compact, f is uniformly continuous." },
            { text: "Given ε > 0, choose δ such that |x-y|<δ ⇒ |f(x)-f(y)| < ε/(b-a)." },
            { text: "Choose partition with mesh < δ." },
            { text: "Then M_i - m_i < ε/(b-a)." },
            { text: "Hence:" },
            { math: "U(P,f) - L(P,f) < ε" },
            { text: "Thus f is integrable." }
          ]
        },

        // -----------------------------------------
        // MONOTONE FUNCTIONS
        // -----------------------------------------

        {
          type: "theorem",
          content: [
            { text: "Every bounded monotone function on [a,b] is Riemann integrable." }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "Monotone functions have only jump discontinuities." },
            { text: "Oscillation can be made small by fine partition." },
            { text: "Hence U(P,f)-L(P,f)→0." }
          ]
        },

        // -----------------------------------------
        // FUNDAMENTAL THEOREM OF CALCULUS
        // -----------------------------------------

        {
          type: "theorem",
          content: [
            { text: "Fundamental Theorem of Calculus (Part I):" },
            { math: "F(x)=\\int_a^x f(t)dt" },
            { text: "If f continuous, then F'(x)=f(x)." }
          ]
        },

        {
          type: "proof",
          content: [
            { text: "Consider difference quotient:" },
            { math: "\\frac{F(x+h)-F(x)}{h}" },
            { math: "= \\frac{1}{h} \\int_x^{x+h} f(t) dt" },
            { text: "By Mean Value Theorem for integrals:" },
            { math: "= f(c)" },
            { text: "As h→0, c→x." },
            { text: "By continuity, limit equals f(x)." }
          ]
        },

        // -----------------------------------------
        // NON-INTEGRABLE EXAMPLE
        // -----------------------------------------

        {
          type: "practice",
          questions: [
            {
              question: "Prove the Dirichlet function is not Riemann integrable on [0,1].",
              solution: [
                { text: "Define f(x)=1 if x rational, 0 if irrational." },
                { text: "Every subinterval contains rationals and irrationals." },
                { text: "Thus for all partitions:" },
                { math: "M_i=1, m_i=0" },
                { math: "U(P,f)=1, L(P,f)=0" },
                { text: "Upper and lower integrals differ." },
                { text: "Hence not integrable." }
              ]
            }
          ]
        }

      ]
    },

    // =====================================================
    // CHAPTER 7 — IMPROPER INTEGRALS
    // =====================================================

    {
      id: "improper",
      title: "Improper Integrals",
      sections: [

        {
          type: "definition",
          content: [
            { text: "Improper integral of first kind:" },
            { math: "\\int_a^{\\infty} f(x) dx = \\lim_{b→\\infty} \\int_a^b f(x) dx" }
          ]
        },

        {
          type: "definition",
          content: [
            { text: "Improper integral of second kind:" },
            { math: "\\int_a^b f(x) dx = \\lim_{x→a^+} \\int_x^b f(t) dt" }
          ]
        },

        {
          type: "theorem",
          content: [
            { text: "p-Test for improper integrals:" },
            { math: "\\int_1^{\\infty} \\frac{1}{x^p} dx" },
            { text: "Converges iff p > 1." }
          ]
        },

        {
          type: "practice",
          questions: [
            {
              question: "Determine whether ∫₁^∞ 1/x^p dx converges.",
              solution: [
                { math: "\\int_1^b x^{-p} dx = \\frac{b^{1-p}-1}{1-p}" },
                { text: "If p > 1, limit finite." },
                { text: "If p ≤ 1, diverges." }
              ]
            }
          ]
        }

      ]
    }

  ]
};