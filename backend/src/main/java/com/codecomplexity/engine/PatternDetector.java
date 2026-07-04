package com.codecomplexity.engine;

import org.springframework.stereotype.Component;

/**
 * Maps a set of AnalysisSignals to a human-readable DSA pattern category.
 *
 * Priority order (highest specificity first):
 *  1. Graph BFS / DFS
 *  2. Dynamic Programming
 *  3. Binary Search
 *  4. Divide & Conquer
 *  5. Sorting
 *  6. Heap / Priority Queue
 *  7. Sliding Window
 *  8. Two Pointers
 *  9. Hash Map
 * 10. Recursion
 * 11. Nested Loops (Brute Force)
 * 12. Linear Scan
 * 13. Constant / Unknown
 */
@Component
public class PatternDetector {

    public String detect(AnalysisSignals s) {

        // ── Graph ────────────────────────────────────────────────────────────
        if (s.hasBFS && s.hasDFS) return "Graph Traversal (BFS + DFS)";
        if (s.hasBFS)             return "Breadth-First Search (BFS)";
        if (s.hasDFS)             return "Depth-First Search (DFS)";

        // ── DP ───────────────────────────────────────────────────────────────
        if (s.hasDPTable || s.has2DArray) {
            if (s.has2DArray) return "Dynamic Programming (2D DP Table)";
            return "Dynamic Programming (1D DP)";
        }

        // ── Binary Search ────────────────────────────────────────────────────
        if (s.hasBinarySearch) {
            if (s.maxLoopDepth >= 1) return "Binary Search on Answer";
            return "Binary Search";
        }

        // ── Divide & Conquer ─────────────────────────────────────────────────
        if (s.hasRecursionDivide && !s.hasSorting) return "Divide & Conquer";

        // ── Sorting ──────────────────────────────────────────────────────────
        if (s.hasSorting) {
            if (s.hasHashMap || s.hasTwoPointers) return "Sorting + Hash Map";
            return "Sorting";
        }

        // ── Heap ─────────────────────────────────────────────────────────────
        if (s.hasPriorityQueue) return "Heap / Priority Queue";

        // ── Sliding Window ───────────────────────────────────────────────────
        if (s.hasSlidingWindow)  return "Sliding Window";

        // ── Two Pointers ─────────────────────────────────────────────────────
        if (s.hasTwoPointers)    return "Two Pointers";

        // ── Hash Map / Set ───────────────────────────────────────────────────
        if (s.hasHashMap && s.hasHashSet) return "Hash Map + Hash Set";
        if (s.hasHashMap)  return "Hash Map";
        if (s.hasHashSet)  return "Hash Set";
        if (s.hasTreeMap)  return "Balanced BST (Tree Map/Set)";

        // ── Recursion ────────────────────────────────────────────────────────
        if (s.hasRecursionExponential) return "Recursion (Exponential — needs memoization)";
        if (s.hasRecursionLinear)      return "Recursion (Linear)";

        // ── Loop-based ───────────────────────────────────────────────────────
        return switch (s.maxLoopDepth) {
            case 3  -> "Brute Force (Triple Loop)";
            case 2  -> "Brute Force (Nested Loop)";
            case 1  -> "Linear Scan";
            default -> "Constant Time / Simple Logic";
        };
    }
}
