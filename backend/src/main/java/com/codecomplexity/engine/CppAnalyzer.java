package com.codecomplexity.engine;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.regex.Pattern;

/**
 * Regex-based static analyzer for C++ source code.
 *
 * Since there is no lightweight C++ parser available on the JVM comparable
 * to JavaParser, we use a comprehensive set of regex patterns to detect
 * algorithmic signals directly from source text.
 *
 * Rules applied:
 *  - Loop nesting depth: count for/while/do blocks
 *  - std::sort / sort(  → sorting
 *  - Binary search: lo <= hi + mid pattern
 *  - Recursion: function calls itself (same name in body)
 *  - unordered_map / unordered_set → O(1) hash structures
 *  - priority_queue → heap
 *  - map / set (ordered) → tree structure O(log n)
 *  - dp[i][j] → DP pattern
 *  - BFS: queue + visited
 *  - DFS: recursion + visited or stack
 *  - Sliding window / two-pointer heuristics
 */
@Component
public class CppAnalyzer {

    private static final Logger log = LoggerFactory.getLogger(CppAnalyzer.class);

    // ── Compiled patterns ────────────────────────────────────────────────────

    private static final Pattern LOOP_PATTERN =
            Pattern.compile("\\b(for|while|do)\\s*[\\({]", Pattern.MULTILINE);

    private static final Pattern SORT_PATTERN =
            Pattern.compile("\\b(sort|stable_sort|std::sort|std::stable_sort)\\s*\\(");

    private static final Pattern BINARY_SEARCH_PATTERN =
            Pattern.compile(
                "(lo|low|left|l|start)\\s*<=\\s*(hi|high|right|r|end)" +
                "|\\bmid\\s*=\\s*.*(lo|low|left|l|start).*(hi|high|right|r|end)" +
                "|std::binary_search\\s*\\(",
                Pattern.CASE_INSENSITIVE
            );

    private static final Pattern UNORDERED_MAP_PATTERN =
            Pattern.compile("\\bunordered_map\\s*<|\\bunordered_set\\s*<");

    private static final Pattern ORDERED_MAP_PATTERN =
            Pattern.compile("\\bmap\\s*<|\\bset\\s*<|\\bmultimap\\s*<|\\bmultiset\\s*<");

    private static final Pattern PRIORITY_QUEUE_PATTERN =
            Pattern.compile("\\bpriority_queue\\s*<");

    private static final Pattern DP_2D_PATTERN =
            Pattern.compile("\\b(dp|memo|cache)\\s*\\[.*?\\]\\s*\\[");

    private static final Pattern DP_1D_PATTERN =
            Pattern.compile("\\b(dp|memo|cache)\\s*\\[");

    private static final Pattern QUEUE_PATTERN =
            Pattern.compile("\\bqueue\\s*<|\\bdeque\\s*<");

    private static final Pattern STACK_PATTERN =
            Pattern.compile("\\bstack\\s*<");

    private static final Pattern VISITED_PATTERN =
            Pattern.compile("\\bvisited\\b");

    private static final Pattern TWO_POINTER_PATTERN =
            Pattern.compile(
                "(\\bleft\\b.*\\bright\\b|\\bslow\\b.*\\bfast\\b|\\blo\\b.*\\bhi\\b)",
                Pattern.DOTALL
            );

    // Function name pattern: captures C++ function definitions
    private static final Pattern FUNC_DEF_PATTERN =
            Pattern.compile("\\b([a-zA-Z_][a-zA-Z0-9_]*)\\s*\\([^)]*\\)\\s*\\{");

    // ── Public API ───────────────────────────────────────────────────────────

    public AnalysisSignals analyze(String code) {
        AnalysisSignals signals = new AnalysisSignals();

        detectLoopDepth(code, signals);
        detectSorting(code, signals);
        detectBinarySearch(code, signals);
        detectDataStructures(code, signals);
        detectDP(code, signals);
        detectGraphPatterns(code, signals);
        detectRecursion(code, signals);
        detectWindowAndPointer(code, signals);

        log.debug("C++ regex analysis complete: {}", signals);
        return signals;
    }

    // ── Detection methods ────────────────────────────────────────────────────

    private void detectLoopDepth(String code, AnalysisSignals signals) {
        // We count loop keywords within increasingly nested blocks.
        // Simple approach: track brace depth at each loop occurrence.
        int maxDepth = 0;
        int currentDepth = 0;
        int loopDepthAtEntry = 0;
        int braceDepth = 0;
        int[] loopBraceEntry = new int[10]; // max 10 nesting levels tracked
        int loopCount = 0;

        char[] chars = code.toCharArray();
        int i = 0;
        while (i < chars.length) {
            // Skip string literals
            if (chars[i] == '"') {
                i++;
                while (i < chars.length && chars[i] != '"') {
                    if (chars[i] == '\\') i++;
                    i++;
                }
                i++;
                continue;
            }
            // Skip char literals
            if (chars[i] == '\'') {
                i++;
                while (i < chars.length && chars[i] != '\'') {
                    if (chars[i] == '\\') i++;
                    i++;
                }
                i++;
                continue;
            }
            // Skip line comments
            if (i + 1 < chars.length && chars[i] == '/' && chars[i+1] == '/') {
                while (i < chars.length && chars[i] != '\n') i++;
                continue;
            }
            // Skip block comments
            if (i + 1 < chars.length && chars[i] == '/' && chars[i+1] == '*') {
                i += 2;
                while (i + 1 < chars.length && !(chars[i] == '*' && chars[i+1] == '/')) i++;
                i += 2;
                continue;
            }

            if (chars[i] == '{') {
                braceDepth++;
            } else if (chars[i] == '}') {
                // Check if a loop just exited
                if (currentDepth > 0 && loopCount > 0 &&
                    braceDepth == loopBraceEntry[currentDepth - 1]) {
                    currentDepth--;
                    loopCount--;
                }
                braceDepth--;
            }

            // Detect loop keywords
            if (isLoopKeyword(chars, i)) {
                currentDepth++;
                if (currentDepth > maxDepth) maxDepth = currentDepth;
                if (currentDepth - 1 < loopBraceEntry.length) {
                    loopBraceEntry[currentDepth - 1] = braceDepth + 1; // anticipate next {
                }
                loopCount++;
                // Skip keyword
                while (i < chars.length && chars[i] != '{' && chars[i] != ';') i++;
                continue;
            }

            i++;
        }

        signals.maxLoopDepth = Math.min(maxDepth, 3);
    }

    private boolean isLoopKeyword(char[] chars, int i) {
        return matchesKeyword(chars, i, "for") ||
               matchesKeyword(chars, i, "while") ||
               matchesKeyword(chars, i, "do");
    }

    private boolean matchesKeyword(char[] chars, int i, String keyword) {
        if (i + keyword.length() >= chars.length) return false;
        for (int k = 0; k < keyword.length(); k++) {
            if (chars[i + k] != keyword.charAt(k)) return false;
        }
        char after = chars[i + keyword.length()];
        return !Character.isLetterOrDigit(after) && after != '_';
    }

    private void detectSorting(String code, AnalysisSignals signals) {
        if (SORT_PATTERN.matcher(code).find()) {
            signals.hasSorting = true;
        }
    }

    private void detectBinarySearch(String code, AnalysisSignals signals) {
        if (BINARY_SEARCH_PATTERN.matcher(code).find() &&
            (code.contains("mid") || code.contains("binary_search"))) {
            signals.hasBinarySearch = true;
        }
    }

    private void detectDataStructures(String code, AnalysisSignals signals) {
        if (UNORDERED_MAP_PATTERN.matcher(code).find()) {
            // Distinguish map vs set
            if (code.contains("unordered_map")) signals.hasHashMap = true;
            if (code.contains("unordered_set")) signals.hasHashSet = true;
        }
        if (ORDERED_MAP_PATTERN.matcher(code).find()) {
            signals.hasTreeMap = true;
        }
        if (PRIORITY_QUEUE_PATTERN.matcher(code).find()) {
            signals.hasPriorityQueue = true;
        }
        if (QUEUE_PATTERN.matcher(code).find()) {
            signals.hasQueue = true;
        }
        if (STACK_PATTERN.matcher(code).find()) {
            signals.hasStack = true;
        }
    }

    private void detectDP(String code, AnalysisSignals signals) {
        if (DP_2D_PATTERN.matcher(code).find()) {
            signals.has2DArray = true;
            signals.hasDPTable = true;
        } else if (DP_1D_PATTERN.matcher(code).find()) {
            signals.hasDPTable = true;
        }
    }

    private void detectGraphPatterns(String code, AnalysisSignals signals) {
        boolean hasVisited = VISITED_PATTERN.matcher(code).find();

        // BFS: queue + visited
        boolean hasQueueUsage = QUEUE_PATTERN.matcher(code).find() ||
                                code.contains(".push(") || code.contains(".front()");
        if (hasVisited && hasQueueUsage) {
            signals.hasBFS = true;
        }

        // DFS: recursion + visited, or explicit dfs function name
        boolean hasDfsFuncName = code.toLowerCase().contains("dfs(") ||
                                 code.toLowerCase().contains("void dfs");
        boolean hasStackUsage  = STACK_PATTERN.matcher(code).find();
        if (hasDfsFuncName || (hasVisited && hasStackUsage)) {
            signals.hasDFS = true;
        }
    }

    private void detectRecursion(String code, AnalysisSignals signals) {
        // Find all function definitions
        var matcher = FUNC_DEF_PATTERN.matcher(code);
        while (matcher.find()) {
            String funcName = matcher.group(1);
            if (isReservedKeyword(funcName)) continue;

            // Check if body contains call to itself
            // Rough body extraction: from { to balanced }
            int bodyStart = matcher.end() - 1; // points to '{'
            String body = extractBody(code, bodyStart);

            if (body == null) continue;

            // Count self-calls in body
            Pattern selfCall = Pattern.compile("\\b" + Pattern.quote(funcName) + "\\s*\\(");
            var callMatcher = selfCall.matcher(body);
            int callCount = 0;
            while (callMatcher.find()) callCount++;

            if (callCount == 0) continue;

            if (callCount >= 2) {
                signals.hasRecursionExponential = true;
            } else {
                // Determine linear vs divide
                if (body.contains(funcName + "(") &&
                    (body.contains("/ 2") || body.contains("/2") ||
                     body.contains("mid") || body.contains(">> 1"))) {
                    signals.hasRecursionDivide = true;
                } else if (body.contains("-1") || body.contains("- 1") ||
                           body.contains("n-1") || body.contains("n - 1")) {
                    signals.hasRecursionLinear = true;
                } else {
                    signals.hasRecursionLinear = true;
                }
            }
        }
    }

    private void detectWindowAndPointer(String code, AnalysisSignals signals) {
        if (TWO_POINTER_PATTERN.matcher(code).find()) {
            signals.hasTwoPointers = true;

            // Sliding window: right pointer advancing, window size maintained
            if ((code.contains("right") || code.contains("end")) &&
                (code.contains("left") || code.contains("start")) &&
                code.contains("while")) {
                signals.hasSlidingWindow = true;
            }
        }
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    /**
     * Extracts the body of a function starting at the opening brace index.
     * Returns null if braces are unbalanced.
     */
    private String extractBody(String code, int openBrace) {
        if (openBrace >= code.length() || code.charAt(openBrace) != '{') return null;
        int depth = 0;
        int start = openBrace;
        for (int i = openBrace; i < code.length(); i++) {
            if (code.charAt(i) == '{') depth++;
            else if (code.charAt(i) == '}') {
                depth--;
                if (depth == 0) return code.substring(start + 1, i);
            }
        }
        return null;
    }

    private boolean isReservedKeyword(String name) {
        return switch (name) {
            case "if", "else", "for", "while", "do", "switch", "case",
                 "return", "break", "continue", "class", "struct",
                 "namespace", "void", "int", "long", "double", "float",
                 "char", "bool", "auto", "const", "static" -> true;
            default -> false;
        };
    }
}
