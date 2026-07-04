package com.codecomplexity.engine;

import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

/**
 * Builds a 10–20 line human-readable explanation of the complexity analysis.
 *
 * Each explanation is assembled from:
 *  1. A pattern-specific template (the core insight)
 *  2. Signal-specific bullet lines (what was detected)
 *  3. Complexity derivation lines (how the Big-O was calculated)
 */
@Component
public class ExplanationBuilder {

    public List<String> build(AnalysisSignals s, String pattern,
                              String timeComplexity, String spaceComplexity) {
        List<String> lines = new ArrayList<>();

        // ── Opening context ──────────────────────────────────────────────────
        lines.add("📊 Pattern Detected: " + pattern);
        lines.add("⏱  Time Complexity : " + timeComplexity);
        lines.add("💾 Space Complexity: " + spaceComplexity);
        lines.add("─────────────────────────────────────");

        // ── Pattern-specific explanation ─────────────────────────────────────
        lines.addAll(getPatternExplanation(pattern, s));

        // ── Signal breakdown ─────────────────────────────────────────────────
        lines.add("─────────────────────────────────────");
        lines.add("🔍 Signals found in code:");
        lines.addAll(buildSignalLines(s));

        // ── Complexity derivation ────────────────────────────────────────────
        lines.add("─────────────────────────────────────");
        lines.addAll(buildDerivationLines(s, timeComplexity, spaceComplexity));

        // Ensure 10–20 lines
        while (lines.size() < 10) lines.add("");
        if (lines.size() > 20) lines = lines.subList(0, 20);

        return lines;
    }

    // ── Pattern explanations ─────────────────────────────────────────────────

    private List<String> getPatternExplanation(String pattern, AnalysisSignals s) {
        if (pattern.contains("BFS")) return bfsExplanation();
        if (pattern.contains("DFS")) return dfsExplanation();
        if (pattern.contains("2D DP")) return dp2DExplanation();
        if (pattern.contains("Dynamic Programming")) return dp1DExplanation();
        if (pattern.contains("Binary Search on Answer")) return bsAnswerExplanation();
        if (pattern.contains("Binary Search")) return binarySearchExplanation();
        if (pattern.contains("Divide & Conquer")) return divideConquerExplanation();
        if (pattern.contains("Sorting")) return sortingExplanation();
        if (pattern.contains("Heap")) return heapExplanation();
        if (pattern.contains("Sliding Window")) return slidingWindowExplanation();
        if (pattern.contains("Two Pointers")) return twoPointersExplanation();
        if (pattern.contains("Hash Map")) return hashMapExplanation();
        if (pattern.contains("Exponential")) return exponentialExplanation();
        if (pattern.contains("Recursion")) return linearRecursionExplanation();
        if (pattern.contains("Triple")) return tripleLoopExplanation();
        if (pattern.contains("Nested")) return nestedLoopExplanation();
        if (pattern.contains("Linear Scan")) return linearScanExplanation();
        return constantExplanation();
    }

    private List<String> bfsExplanation() {
        return List.of(
            "BFS (Breadth-First Search) explores nodes level by level.",
            "A queue is used to process each node exactly once.",
            "Each vertex V is enqueued and dequeued exactly once → O(V).",
            "Each edge E is examined at most twice (for undirected graphs) → O(E).",
            "Total time complexity: O(V + E)."
        );
    }

    private List<String> dfsExplanation() {
        return List.of(
            "DFS (Depth-First Search) explores as deep as possible before backtracking.",
            "Each vertex is visited exactly once, costing O(V).",
            "Every edge is traversed at most twice → O(E).",
            "Recursive DFS uses O(V) call stack space in the worst case.",
            "Total time: O(V + E), Space: O(V) for visited and stack."
        );
    }

    private List<String> dp2DExplanation() {
        return List.of(
            "A 2D DP table dp[i][j] is used to store subproblem solutions.",
            "There are n × m unique subproblems to fill in.",
            "Each cell is computed in O(1) amortized time.",
            "This yields a time complexity of O(n·m).",
            "The table itself requires O(n·m) space to store all states.",
            "This is a classic bottom-up tabulation DP approach."
        );
    }

    private List<String> dp1DExplanation() {
        return List.of(
            "A 1D DP array stores solutions to overlapping subproblems.",
            "Each of the n subproblems is solved exactly once.",
            "Time complexity is O(n) if transitions are O(1) each.",
            "Space complexity is O(n) for the DP array.",
            "This avoids exponential recomputation via memoization/tabulation."
        );
    }

    private List<String> binarySearchExplanation() {
        return List.of(
            "Binary search divides the search space in half each iteration.",
            "Starting with n elements, after k steps only n/2^k remain.",
            "The search terminates when the space reduces to 1: k = log₂(n).",
            "Time complexity is O(log n) — extremely efficient on sorted data.",
            "Space complexity is O(1) for the iterative version."
        );
    }

    private List<String> bsAnswerExplanation() {
        return List.of(
            "Binary search is applied on the answer space, not an array.",
            "A check function validates whether a mid value is feasible.",
            "The answer space is halved each iteration → O(log(range)).",
            "If the check function runs in O(n), total is O(n log n).",
            "This is a powerful technique for optimization problems."
        );
    }

    private List<String> divideConquerExplanation() {
        return List.of(
            "The problem is split into subproblems of half size recursively.",
            "Each division takes O(1) or O(n) work to split/merge.",
            "By Master Theorem: T(n) = 2T(n/2) + O(n) → O(n log n).",
            "If no merge work is needed: T(n) = T(n/2) → O(log n).",
            "Recursion depth is O(log n), defining the space complexity."
        );
    }

    private List<String> sortingExplanation() {
        return List.of(
            "A comparison-based sort (e.g., Arrays.sort, std::sort) is used.",
            "The optimal comparison sort runs in O(n log n) time.",
            "Java's Arrays.sort uses Dual-Pivot Quicksort for primitives.",
            "For objects, TimSort (stable) is used — also O(n log n).",
            "Sorting typically uses O(log n) auxiliary stack space."
        );
    }

    private List<String> heapExplanation() {
        return List.of(
            "A priority queue (min-heap or max-heap) is used.",
            "Each insertion or deletion takes O(log n) time.",
            "Building a heap from n elements takes O(n) time.",
            "Repeatedly extracting min/max k times costs O(k log n).",
            "Heap stores up to n elements → O(n) space."
        );
    }

    private List<String> slidingWindowExplanation() {
        return List.of(
            "A sliding window of variable or fixed size traverses the array.",
            "The right pointer advances one step per iteration: O(n).",
            "The left pointer also advances at most n times total: O(n).",
            "Each element is entered and exited the window at most once.",
            "Total time is O(n); space is O(1) or O(k) for window contents."
        );
    }

    private List<String> twoPointersExplanation() {
        return List.of(
            "Two pointers (left/right or slow/fast) traverse the array.",
            "Both pointers move in one direction without backtracking.",
            "Total pointer movements ≤ 2n → linear time O(n).",
            "No auxiliary data structure needed → O(1) space.",
            "Common uses: pair sums, palindrome check, cycle detection."
        );
    }

    private List<String> hashMapExplanation() {
        return List.of(
            "A hash map stores key-value pairs with O(1) average operations.",
            "Building the map by scanning n elements costs O(n) total.",
            "Each lookup, insert, or delete is O(1) amortized.",
            "The map can hold up to n entries → O(n) space.",
            "Trading O(n) space for faster O(1) per-query time."
        );
    }

    private List<String> exponentialExplanation() {
        return List.of(
            "The function makes 2+ recursive calls per invocation.",
            "This creates a binary recursion tree of depth n.",
            "Total nodes in the tree: 2^n → time complexity O(2ⁿ).",
            "This is highly inefficient for large inputs.",
            "Memoization can reduce this to O(n) by caching subproblems."
        );
    }

    private List<String> linearRecursionExplanation() {
        return List.of(
            "The function recurses with n-1 (or similar linear reduction).",
            "This creates a call chain of depth n.",
            "Each call does O(1) work → total time O(n).",
            "The call stack holds n frames simultaneously → O(n) space.",
            "Iterative rewrite can reduce space to O(1)."
        );
    }

    private List<String> nestedLoopExplanation() {
        return List.of(
            "Two nested loops, each iterating up to n times, are detected.",
            "The outer loop runs n times; for each iteration, the inner runs n times.",
            "Total iterations: n × n = n² → O(n²) time.",
            "No significant auxiliary space is used → O(1) space.",
            "For large n, this is slow. Consider hash maps or sorting to reduce to O(n log n)."
        );
    }

    private List<String> tripleLoopExplanation() {
        return List.of(
            "Three nested loops each iterating up to n times are detected.",
            "Total iterations: n × n × n = n³ → O(n³) time.",
            "Extremely slow for n > 1000. Avoid unless n is very small.",
            "Look for DP or divide-and-conquer approaches to reduce complexity.",
            "No significant auxiliary space is used → O(1) space."
        );
    }

    private List<String> linearScanExplanation() {
        return List.of(
            "A single loop iterates through the input once.",
            "Each element is processed exactly once → O(n) time.",
            "No auxiliary data structures → O(1) space.",
            "This is the most efficient non-constant algorithm possible.",
            "Common patterns: max/min finding, prefix sums, linear search."
        );
    }

    private List<String> constantExplanation() {
        return List.of(
            "No loops or recursive calls were detected.",
            "The algorithm performs a fixed number of operations.",
            "Time complexity is O(1) — constant time regardless of input size.",
            "Space complexity is O(1) — no dynamic allocations.",
            "This is optimal complexity."
        );
    }

    // ── Signal lines ─────────────────────────────────────────────────────────

    private List<String> buildSignalLines(AnalysisSignals s) {
        List<String> lines = new ArrayList<>();
        if (s.maxLoopDepth > 0) lines.add("  • Loop nesting depth: " + s.maxLoopDepth);
        if (s.hasSorting)            lines.add("  • Sort call detected (Arrays.sort / std::sort)");
        if (s.hasBinarySearch)       lines.add("  • Binary search pattern detected");
        if (s.hasRecursionExponential) lines.add("  • Exponential recursion (2+ recursive calls)");
        if (s.hasRecursionDivide)    lines.add("  • Divide-and-conquer recursion (n/2)");
        if (s.hasRecursionLinear)    lines.add("  • Linear recursion (n-1)");
        if (s.hasHashMap)            lines.add("  • HashMap / unordered_map usage");
        if (s.hasHashSet)            lines.add("  • HashSet / unordered_set usage");
        if (s.hasPriorityQueue)      lines.add("  • PriorityQueue / priority_queue usage");
        if (s.hasTreeMap)            lines.add("  • TreeMap / ordered map usage");
        if (s.has2DArray)            lines.add("  • 2D array (dp[i][j]) detected");
        if (s.hasDPTable)            lines.add("  • DP table (dp[]) variable detected");
        if (s.hasBFS)                lines.add("  • BFS pattern (queue + visited)");
        if (s.hasDFS)                lines.add("  • DFS pattern (recursion + visited)");
        if (s.hasSlidingWindow)      lines.add("  • Sliding window pattern");
        if (s.hasTwoPointers)        lines.add("  • Two-pointer technique");
        if (lines.isEmpty())         lines.add("  • No significant algorithmic patterns found");
        return lines;
    }

    // ── Derivation lines ─────────────────────────────────────────────────────

    private List<String> buildDerivationLines(AnalysisSignals s,
                                               String time, String space) {
        List<String> lines = new ArrayList<>();
        lines.add("📐 Derivation:");
        lines.add("  Time  → " + time + " (see pattern explanation above)");
        lines.add("  Space → " + space + " (auxiliary memory for data structures/stack)");
        return lines;
    }
}
