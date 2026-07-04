package com.codecomplexity.engine;

/**
 * Shared data class carrying all signals detected during static analysis.
 * Passed between analysis phases (loop detection, pattern detection, etc.)
 */
public class AnalysisSignals {

    // ── Loop signals ──────────────────────────────────────────────────────────
    public int maxLoopDepth = 0;           // 0=none, 1=single, 2=nested, 3=triple

    // ── Algorithm signals ─────────────────────────────────────────────────────
    public boolean hasSorting = false;
    public boolean hasBinarySearch = false;
    public boolean hasRecursionLinear = false;   // f(n-1) style
    public boolean hasRecursionDivide = false;   // f(n/2) style
    public boolean hasRecursionExponential = false; // two recursive calls (e.g., fib)

    // ── Data structure signals ────────────────────────────────────────────────
    public boolean hasHashMap = false;
    public boolean hasHashSet = false;
    public boolean hasPriorityQueue = false;
    public boolean hasTreeMap = false;
    public boolean has2DArray = false;       // dp[i][j] tables

    // ── Graph signals ─────────────────────────────────────────────────────────
    public boolean hasBFS = false;
    public boolean hasDFS = false;

    // ── Pattern signals ───────────────────────────────────────────────────────
    public boolean hasSlidingWindow = false;
    public boolean hasTwoPointers = false;
    public boolean hasDPTable = false;       // explicit dp[] usage

    // ── Stack / Queue signals ─────────────────────────────────────────────────
    public boolean hasStack = false;
    public boolean hasQueue = false;

    // ── String / char operations ──────────────────────────────────────────────
    public boolean hasStringBuilding = false;

    @Override
    public String toString() {
        return "AnalysisSignals{" +
               "maxLoopDepth=" + maxLoopDepth +
               ", hasSorting=" + hasSorting +
               ", hasBinarySearch=" + hasBinarySearch +
               ", hasRecursionLinear=" + hasRecursionLinear +
               ", hasRecursionDivide=" + hasRecursionDivide +
               ", hasRecursionExponential=" + hasRecursionExponential +
               ", hasHashMap=" + hasHashMap +
               ", hasPriorityQueue=" + hasPriorityQueue +
               ", has2DArray=" + has2DArray +
               ", hasBFS=" + hasBFS +
               ", hasDFS=" + hasDFS +
               ", hasSlidingWindow=" + hasSlidingWindow +
               ", hasDPTable=" + hasDPTable +
               '}';
    }
}
