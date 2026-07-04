package com.codecomplexity.engine;

import com.github.javaparser.JavaParser;
import com.github.javaparser.ParseResult;
import com.github.javaparser.ast.CompilationUnit;
import com.github.javaparser.ast.body.MethodDeclaration;
import com.github.javaparser.ast.expr.MethodCallExpr;
import com.github.javaparser.ast.expr.ObjectCreationExpr;
import com.github.javaparser.ast.stmt.*;
import com.github.javaparser.ast.visitor.VoidVisitorAdapter;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Optional;
import java.util.Set;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Analyzes Java source code using the JavaParser AST.
 *
 * Detection rules:
 *  - Loop nesting depth (ForStmt, WhileStmt, DoStmt, ForEachStmt)
 *  - Sorting: Arrays.sort, Collections.sort, .sort(...)
 *  - Binary search: mid = (lo + hi) / 2 pattern, Arrays.binarySearch
 *  - Recursion: method calls itself → linear (n-1) or divide (n/2)
 *  - Data structures: HashMap, HashSet, PriorityQueue, TreeMap, ArrayDeque
 *  - DP: variable named "dp" or 2D array access
 *  - Graph: BFS via Queue, DFS via recursion+visited/stack
 *  - Sliding window / two-pointer variable name heuristics
 */
@Component
public class JavaAnalyzer {

    private static final Logger log = LoggerFactory.getLogger(JavaAnalyzer.class);

    private final JavaParser javaParser = new JavaParser();

    public AnalysisSignals analyze(String code) {
        AnalysisSignals signals = new AnalysisSignals();

        // Wrap loose method code in a class if needed for parsing
        String parseable = ensureParseable(code);

        ParseResult<CompilationUnit> result = javaParser.parse(parseable);
        if (!result.isSuccessful()) {
            log.warn("JavaParser reported parse errors — falling back to regex analysis");
            // Fallback: still try regex on the raw code
            applyRegexFallback(code, signals);
            return signals;
        }

        CompilationUnit cu = result.getResult().orElse(null);
        if (cu == null) {
            applyRegexFallback(code, signals);
            return signals;
        }

        // ── Collect all method names for recursion detection ────────────────
        Set<String> methodNames = new HashSet<>();
        cu.findAll(MethodDeclaration.class).forEach(m ->
                methodNames.add(m.getNameAsString()));

        // ── Walk the AST ────────────────────────────────────────────────────
        cu.accept(new AstVisitor(signals, methodNames), null);

        // ── Apply additional regex signals on top ───────────────────────────
        applyRegexFallback(code, signals);

        log.debug("Java AST analysis complete: {}", signals);
        return signals;
    }

    // ── AST Visitor ─────────────────────────────────────────────────────────

    private static class AstVisitor extends VoidVisitorAdapter<Void> {

        private final AnalysisSignals signals;
        private final Set<String> methodNames;
        private int currentLoopDepth = 0;

        AstVisitor(AnalysisSignals signals, Set<String> methodNames) {
            this.signals = signals;
            this.methodNames = methodNames;
        }

        // ── Loop visitors ────────────────────────────────────────────────────

        @Override
        public void visit(ForStmt n, Void arg) {
            enterLoop();
            super.visit(n, arg);
            exitLoop();
        }

        @Override
        public void visit(WhileStmt n, Void arg) {
            enterLoop();
            super.visit(n, arg);
            exitLoop();
        }

        @Override
        public void visit(DoStmt n, Void arg) {
            enterLoop();
            super.visit(n, arg);
            exitLoop();
        }

        @Override
        public void visit(ForEachStmt n, Void arg) {
            enterLoop();
            super.visit(n, arg);
            exitLoop();
        }

        private void enterLoop() {
            currentLoopDepth++;
            if (currentLoopDepth > signals.maxLoopDepth) {
                signals.maxLoopDepth = currentLoopDepth;
            }
        }

        private void exitLoop() {
            currentLoopDepth--;
        }

        // ── Method call visitors ─────────────────────────────────────────────

        @Override
        public void visit(MethodCallExpr n, Void arg) {
            String methodName = n.getNameAsString();
            String scopeName  = n.getScope().map(Object::toString).orElse("");

            // Sorting
            if (methodName.equals("sort") || methodName.equals("parallelSort")) {
                if (scopeName.contains("Arrays") || scopeName.contains("Collections") || scopeName.isEmpty()) {
                    signals.hasSorting = true;
                }
            }

            // Binary search
            if (methodName.equals("binarySearch")) {
                signals.hasBinarySearch = true;
            }

            // Queue operations → BFS hint
            if (methodName.equals("offer") || methodName.equals("poll") || methodName.equals("peek")) {
                if (!signals.hasPriorityQueue) { // not already classified as heap
                    signals.hasQueue = true;
                }
            }

            // Stack operations → DFS hint
            if (methodName.equals("push") || methodName.equals("pop")) {
                signals.hasStack = true;
            }

            // StringBuilder/StringBuffer → string building
            if (methodName.equals("append") && (scopeName.contains("sb") || scopeName.contains("builder"))) {
                signals.hasStringBuilding = true;
            }

            // Recursion detection — method calls itself
            if (methodNames.contains(methodName)) {
                // Check arguments for n-1 or n/2 patterns
                String argsStr = n.getArguments().toString();
                if (argsStr.contains("-1") || argsStr.contains("- 1") ||
                    argsStr.contains("n-1") || argsStr.contains("n - 1")) {
                    signals.hasRecursionLinear = true;
                } else if (argsStr.contains("/2") || argsStr.contains("/ 2") ||
                           argsStr.contains("mid") || argsStr.contains(">>1")) {
                    signals.hasRecursionDivide = true;
                } else {
                    // Count recursive calls to detect exponential (2+ self-calls)
                    AtomicInteger selfCallCount = new AtomicInteger(0);
                    n.getParentNode().ifPresent(parent ->
                            parent.findAll(MethodCallExpr.class).stream()
                                  .filter(c -> c.getNameAsString().equals(methodName))
                                  .forEach(c -> selfCallCount.incrementAndGet())
                    );
                    if (selfCallCount.get() >= 2) {
                        signals.hasRecursionExponential = true;
                    } else {
                        signals.hasRecursionLinear = true;
                    }
                }
            }

            super.visit(n, arg);
        }

        // ── Object creation → data structures ────────────────────────────────

        @Override
        public void visit(ObjectCreationExpr n, Void arg) {
            String typeName = n.getType().getNameAsString();
            switch (typeName) {
                case "HashMap", "LinkedHashMap"      -> signals.hasHashMap = true;
                case "HashSet", "LinkedHashSet"      -> signals.hasHashSet = true;
                case "PriorityQueue"                 -> signals.hasPriorityQueue = true;
                case "TreeMap", "TreeSet"            -> signals.hasTreeMap = true;
                case "ArrayDeque", "LinkedList"      -> { signals.hasQueue = true; signals.hasStack = true; }
                case "Stack"                         -> signals.hasStack = true;
                case "ArrayList"                     -> {} // O(n) space but not flagged specially
            }
            super.visit(n, arg);
        }
    }

    // ── Regex-based fallback / supplement ───────────────────────────────────

    private void applyRegexFallback(String code, AnalysisSignals signals) {
        // Binary search: while (lo <= hi) + mid computation
        if (code.matches("(?s).*while\\s*\\(.*<=.*\\).*") &&
            (code.contains("mid") || code.contains("/ 2") || code.contains("/2"))) {
            signals.hasBinarySearch = true;
        }

        // DP array: variable named dp
        if (code.matches("(?s).*\\bdp\\b.*") &&
            (code.contains("dp[") || code.contains("dp ="))) {
            signals.hasDPTable = true;
        }

        // 2D array: dp[i][j] or similar
        if (code.matches("(?s).*\\w+\\[\\w+\\]\\[\\w+\\].*")) {
            signals.has2DArray = true;
        }

        // BFS marker: Queue + visited
        if ((code.contains("Queue") || code.contains("LinkedList")) &&
            (code.contains("visited") || code.contains("level") || code.contains("BFS"))) {
            signals.hasBFS = true;
        }

        // DFS marker
        if (code.contains("dfs(") || code.contains("DFS") ||
            (code.contains("visited") && code.contains("Stack"))) {
            signals.hasDFS = true;
        }

        // Sliding window heuristic: two indices advancing together
        if (code.matches("(?s).*(left|right|start|end|slow|fast|l,\\s*r).*") &&
            code.matches("(?s).*while.*")) {
            signals.hasSlidingWindow = true;
        }

        // Two pointers
        if ((code.contains("left") && code.contains("right")) ||
            (code.contains("slow") && code.contains("fast"))) {
            signals.hasTwoPointers = true;
        }
    }

    // ── Parser helpers ───────────────────────────────────────────────────────

    /**
     * If the code doesn't start with class/interface/enum, wrap it so JavaParser
     * can handle bare methods or code snippets.
     */
    private String ensureParseable(String code) {
        String trimmed = code.strip();
        if (trimmed.startsWith("class ")     ||
            trimmed.startsWith("interface ") ||
            trimmed.startsWith("enum ")      ||
            trimmed.startsWith("public class") ||
            trimmed.startsWith("import ")    ||
            trimmed.startsWith("package ")) {
            return code;
        }
        // Wrap bare methods / snippets
        return "class _Wrapper {\n" + code + "\n}";
    }
}
