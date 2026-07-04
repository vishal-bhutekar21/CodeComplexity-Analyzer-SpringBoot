package com.codecomplexity.engine;

import com.codecomplexity.model.AnalyzeResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Orchestrator for the complexity analysis pipeline.
 *
 * Pipeline:
 *   1. Language-specific analyzer (Java AST or C++ regex) → AnalysisSignals
 *   2. PatternDetector               → DSA category string
 *   3. Complexity derivation         → timeComplexity + spaceComplexity
 *   4. ExplanationBuilder            → 10–20 line explanation
 *   5. SuggestionEngine              → optimization hints
 */
@Component
public class ComplexityEngine {

    private static final Logger log = LoggerFactory.getLogger(ComplexityEngine.class);

    private final JavaAnalyzer javaAnalyzer;
    private final CppAnalyzer cppAnalyzer;
    private final PatternDetector patternDetector;
    private final ExplanationBuilder explanationBuilder;
    private final SuggestionEngine suggestionEngine;

    public ComplexityEngine(JavaAnalyzer javaAnalyzer,
                            CppAnalyzer cppAnalyzer,
                            PatternDetector patternDetector,
                            ExplanationBuilder explanationBuilder,
                            SuggestionEngine suggestionEngine) {
        this.javaAnalyzer = javaAnalyzer;
        this.cppAnalyzer = cppAnalyzer;
        this.patternDetector = patternDetector;
        this.explanationBuilder = explanationBuilder;
        this.suggestionEngine = suggestionEngine;
    }

    /**
     * Full pipeline: parse → detect → derive → explain → suggest.
     *
     * @param language "java" or "cpp"
     * @param code     source code string
     * @return complete analysis response
     */
    public AnalyzeResponse analyze(String language, String code) {

        // ── Step 1: Extract signals ─────────────────────────────────────────
        AnalysisSignals signals;
        if ("java".equalsIgnoreCase(language)) {
            signals = javaAnalyzer.analyze(code);
        } else {
            signals = cppAnalyzer.analyze(code);
        }
        log.debug("Signals extracted: {}", signals);

        // ── Step 2: Detect DSA pattern ──────────────────────────────────────
        String pattern = patternDetector.detect(signals);

        // ── Step 3: Derive complexities ─────────────────────────────────────
        String timeComplexity  = deriveTimeComplexity(signals);
        String spaceComplexity = deriveSpaceComplexity(signals);

        // ── Step 4: Build explanation ───────────────────────────────────────
        List<String> explanation = explanationBuilder.build(signals, pattern, timeComplexity, spaceComplexity);

        // ── Step 5: Generate suggestions ────────────────────────────────────
        List<String> suggestions = suggestionEngine.suggest(signals, pattern, timeComplexity);

        return new AnalyzeResponse(timeComplexity, spaceComplexity, pattern, explanation, suggestions);
    }

    // ── Time Complexity Derivation ──────────────────────────────────────────

    private String deriveTimeComplexity(AnalysisSignals s) {
        // Highest-priority patterns first

        // Exponential recursion (e.g., naive Fibonacci)
        if (s.hasRecursionExponential) return "O(2ⁿ)";

        // Graph traversal
        if (s.hasBFS || s.hasDFS) return "O(V + E)";

        // DP table — derives from loop depth over 2D array
        if (s.hasDPTable || s.has2DArray) {
            if (s.maxLoopDepth >= 2) return "O(n·m)";
            return "O(n)";
        }

        // Sorting dominates
        if (s.hasSorting) {
            if (s.maxLoopDepth >= 2) return "O(n² log n)";
            if (s.maxLoopDepth == 1) return "O(n log n)";
            return "O(n log n)";
        }

        // Binary search
        if (s.hasBinarySearch) {
            if (s.maxLoopDepth >= 1) return "O(n log n)"; // binary search in a loop
            return "O(log n)";
        }

        // Divide & conquer recursion
        if (s.hasRecursionDivide) return "O(log n)";

        // Linear recursion
        if (s.hasRecursionLinear) return "O(n)";

        // Loop-based
        return switch (s.maxLoopDepth) {
            case 3  -> "O(n³)";
            case 2  -> "O(n²)";
            case 1  -> "O(n)";
            default -> "O(1)";
        };
    }

    // ── Space Complexity Derivation ─────────────────────────────────────────

    private String deriveSpaceComplexity(AnalysisSignals s) {
        // Explicit 2D DP table
        if (s.hasDPTable || s.has2DArray) return "O(n·m)";

        // Recursive call stack
        if (s.hasRecursionExponential) return "O(n)"; // depth of recursion tree
        if (s.hasRecursionLinear)      return "O(n)"; // call stack depth
        if (s.hasRecursionDivide)      return "O(log n)";

        // Graph adjacency / visited structures
        if (s.hasBFS || s.hasDFS) return "O(V)";

        // Collections that grow with input
        if (s.hasHashMap || s.hasHashSet) return "O(n)";
        if (s.hasPriorityQueue)           return "O(n)";
        if (s.hasTreeMap)                 return "O(n)";
        if (s.hasStack || s.hasQueue)     return "O(n)";

        // Pure in-place algorithms
        if (s.hasSorting && s.maxLoopDepth <= 1) return "O(log n)"; // typical sort stack
        if (s.hasBinarySearch)                   return "O(1)";

        // Simple loops with no auxiliary structures
        return "O(1)";
    }
}
