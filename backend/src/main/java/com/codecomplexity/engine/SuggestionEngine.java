package com.codecomplexity.engine;

import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

/**
 * Generates actionable optimization suggestions based on the detected
 * signals, DSA pattern, and derived time complexity.
 *
 * Each suggestion is a concrete, actionable hint that a developer can apply
 * to improve their code's performance or readability.
 */
@Component
public class SuggestionEngine {

    public List<String> suggest(AnalysisSignals s, String pattern, String timeComplexity) {
        List<String> suggestions = new ArrayList<>();

        // ── Exponential recursion ────────────────────────────────────────────
        if (s.hasRecursionExponential) {
            suggestions.add("🔴 CRITICAL: Exponential recursion detected. Add memoization (HashMap cache) to reduce to O(n).");
            suggestions.add("💡 Consider converting to bottom-up DP with a dp[] array to avoid recursion overhead.");
        }

        // ── O(n³) brute force ────────────────────────────────────────────────
        if (s.maxLoopDepth >= 3) {
            suggestions.add("🔴 Triple nested loop = O(n³). Look for DP or divide-and-conquer alternatives.");
            suggestions.add("💡 For 3-sum style problems, sort first + two-pointer reduces to O(n²).");
        }

        // ── O(n²) brute force ────────────────────────────────────────────────
        if (s.maxLoopDepth == 2 && !s.hasDPTable && !s.has2DArray) {
            suggestions.add("⚠️  Nested loops = O(n²). Consider using a HashMap for O(1) lookup to reduce to O(n).");
            suggestions.add("💡 Sorting + two-pointer can often replace O(n²) pair-finding with O(n log n).");
        }

        // ── Linear recursion without tail optimization ───────────────────────
        if (s.hasRecursionLinear && !s.hasDPTable) {
            suggestions.add("⚠️  Linear recursion uses O(n) stack space. Consider an iterative approach to save space.");
            suggestions.add("💡 If subproblems overlap, add a memo Map<Integer, Result> to cache results.");
        }

        // ── Sorting suggestions ──────────────────────────────────────────────
        if (s.hasSorting) {
            suggestions.add("✅ Sort-based approach is clean. If values are bounded integers, consider Counting Sort for O(n).");
            suggestions.add("💡 If you only need the k-th element, use a min-heap (O(n log k)) instead of full sort.");
        }

        // ── 2D DP space optimization ─────────────────────────────────────────
        if (s.has2DArray || s.hasDPTable) {
            if (timeComplexity.contains("n·m")) {
                suggestions.add("💡 If DP transitions only use the previous row, optimize space from O(n·m) to O(n) using a 1D rolling array.");
            }
            suggestions.add("✅ DP solution is correct. Verify base cases and transition function edge cases.");
        }

        // ── BFS ──────────────────────────────────────────────────────────────
        if (s.hasBFS) {
            suggestions.add("✅ BFS is optimal for shortest path in unweighted graphs.");
            suggestions.add("💡 For weighted graphs, use Dijkstra's algorithm with a priority queue: O((V+E) log V).");
        }

        // ── DFS ──────────────────────────────────────────────────────────────
        if (s.hasDFS) {
            suggestions.add("✅ DFS is optimal for connectivity, topological sort, and cycle detection.");
            suggestions.add("💡 For very deep graphs, convert recursive DFS to iterative (explicit stack) to avoid StackOverflowError.");
        }

        // ── Binary search ────────────────────────────────────────────────────
        if (s.hasBinarySearch) {
            suggestions.add("✅ Binary search is optimal at O(log n). Ensure the search space is monotonic.");
            suggestions.add("💡 Use lo + (hi - lo) / 2 instead of (lo + hi) / 2 to prevent integer overflow.");
        }

        // ── Hash map already used ────────────────────────────────────────────
        if (s.hasHashMap || s.hasHashSet) {
            suggestions.add("✅ HashMap/HashSet used — good for O(1) average lookup. Watch for worst-case O(n) due to hash collisions.");
            suggestions.add("💡 Pre-size HashMap with initialCapacity = n * 4/3 to reduce rehashing.");
        }

        // ── Priority Queue ───────────────────────────────────────────────────
        if (s.hasPriorityQueue) {
            suggestions.add("✅ PriorityQueue gives O(log n) insert/extract. Ensure correct Comparator for min vs max heap.");
        }

        // ── Sliding window ───────────────────────────────────────────────────
        if (s.hasSlidingWindow) {
            suggestions.add("✅ Sliding window is already O(n) — near-optimal. Verify window shrink logic is correct.");
        }

        // ── Two pointers ─────────────────────────────────────────────────────
        if (s.hasTwoPointers) {
            suggestions.add("✅ Two-pointer is O(n) — efficient. Ensure input is sorted if algorithm requires it.");
        }

        // ── Fallback if no suggestions ───────────────────────────────────────
        if (suggestions.isEmpty()) {
            suggestions.add("✅ No major optimizations identified. The algorithm appears well-suited for this complexity class.");
            suggestions.add("💡 Consider edge cases: empty input, single element, integer overflow for large n.");
            suggestions.add("💡 Measure performance with profiling before optimizing prematurely.");
        }

        return suggestions;
    }
}
