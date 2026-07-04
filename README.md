# CodeComplexity Analyzer

<div align="center">

![CodeComplexity Analyzer](https://img.shields.io/badge/CodeComplexity-Analyzer-f59e0b?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTIgMkwyIDdsOCA1IDEwLTVMLTEwLTVaIiBzdHJva2U9IiNmNTllMGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2.5-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)

**A production-quality, fully offline LeetCode-style static code complexity analyzer.**  
Analyzes Java and C++ code with zero AI, zero cloud, zero internet dependency.

[Features](#features) · [Architecture](#architecture) · [How It Works](#how-it-works) · [Getting Started](#getting-started) · [API Reference](#api-reference)

</div>

---

## Overview

CodeComplexity Analyzer is a full-stack web application that performs **rule-based static analysis** on Java and C++ source code. It detects algorithmic patterns, computes Big-O time and space complexity, and provides human-readable explanations and optimization suggestions — all entirely offline.

> No AI APIs. No cloud services. No network calls to external services.  
> Pure deterministic rule engine backed by JavaParser AST + regex analysis.

---

## Features

| Feature | Description |
|---|---|
| **Time Complexity** | Big-O notation: O(1) to O(2ⁿ) with color-coded severity |
| **Space Complexity** | Auxiliary memory analysis based on data structures and recursion depth |
| **DSA Pattern Detection** | 15+ categories: BFS, DFS, DP, Binary Search, Sliding Window, Two Pointers, etc. |
| **10–20 Line Explanation** | Human-readable derivation of how the complexity was computed |
| **Optimization Suggestions** | Actionable hints: memoization, HashMap substitution, space optimization |
| **Monaco Editor** | VS Code-quality code editor with Java/C++ syntax highlighting |
| **Dark / Light Theme** | Professional toggle between dark and light UI modes |
| **Fully Offline** | Runs entirely on localhost — no external dependencies |

---

## Tech Stack

### Backend
| Technology | Version | Purpose |
|---|---|---|
| **Java** | 21 (OpenJDK) | Runtime — uses modern records, sealed classes, switch expressions |
| **Spring Boot** | 3.2.5 | REST API framework, auto-configuration, embedded Tomcat |
| **JavaParser** | 3.25.10 | AST-based Java source code analysis |
| **Lombok** | Latest | Reduces boilerplate (logging, constructors) |
| **Maven** | 3.9.8 | Build tool and dependency management |

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **React** | 18 | UI component framework |
| **TypeScript** | 5 | Type safety across all components |
| **Vite** | 6 | Next-generation bundler and dev server |
| **Tailwind CSS** | v4 | Utility-first CSS (via `@tailwindcss/vite` plugin) |
| **Monaco Editor** | Latest | VS Code editor embedded in browser |
| **Axios** | Latest | HTTP client for REST API calls |
| **Space Grotesk** | — | Primary UI font (Google Fonts) |
| **JetBrains Mono** | — | Monospace font for code and values |

---

## Architecture

```
codeoptmizer/
├── backend/                                  Spring Boot 3 API
│   ├── pom.xml
│   └── src/main/java/com/codecomplexity/
│       ├── CodeComplexityApplication.java    Entry point
│       ├── config/
│       │   └── CorsConfig.java               CORS for localhost:5173
│       ├── controller/
│       │   └── AnalyzerController.java       POST /analyze, GET /health
│       ├── model/
│       │   ├── AnalyzeRequest.java           Input: language + code
│       │   └── AnalyzeResponse.java          Output: complexities + explanation
│       ├── service/
│       │   └── AnalyzerService.java          Orchestration + error handling
│       └── engine/
│           ├── AnalysisSignals.java          Shared signal DTO
│           ├── ComplexityEngine.java         Main orchestrator
│           ├── JavaAnalyzer.java             AST-based Java analysis
│           ├── CppAnalyzer.java              Regex-based C++ analysis
│           ├── PatternDetector.java          DSA category mapper
│           ├── ExplanationBuilder.java       10–20 line templates
│           └── SuggestionEngine.java         Optimization hints
│
└── frontend/                                 React + Vite SPA
    ├── vite.config.ts                        Vite + Tailwind + proxy config
    ├── index.html                            Entry HTML with SEO meta
    └── src/
        ├── App.tsx                           Root: theme + layout + state
        ├── main.tsx                          React DOM entry
        ├── types/analysis.ts                 TypeScript interfaces
        ├── api/analyzerApi.ts                Axios API client
        ├── styles/index.css                  Design tokens + global styles
        └── components/
            ├── Header.tsx                    Nav: language toggle, theme, analyze
            ├── CodeEditor.tsx                Monaco Editor wrapper
            ├── AnalysisPanel.tsx             Right panel orchestrator
            ├── ComplexityBadge.tsx           Big-O badge with color coding
            ├── PatternCard.tsx               DSA pattern with SVG icon
            ├── ExplanationBlock.tsx          Collapsible explanation
            ├── SuggestionsCard.tsx           Severity-coded suggestions
            └── LoadingSpinner.tsx            Progress bar with percentage
```

---

## How It Works

### Analysis Pipeline

```
User submits code
       │
       ▼
POST /analyze  (Spring Boot REST)
       │
       ▼
AnalyzerService
       │
       ▼
ComplexityEngine.analyze(language, code)
       │
       ├──► JavaAnalyzer (for Java)
       │       Uses JavaParser to build AST
       │       Visits: ForStmt, WhileStmt, MethodCallExpr, ObjectCreationExpr
       │       Detects: loops, sorting, recursion, data structures
       │
       ├──► CppAnalyzer (for C++)
       │       Regex patterns on raw source text
       │       Brace-aware loop depth counter
       │       Detects: sort(), binary search, unordered_map, dp[][], DFS/BFS
       │
       ├──► PatternDetector
       │       Maps AnalysisSignals → DSA category string
       │       Priority-ordered (Graph > DP > Binary Search > Sorting > ...)
       │
       ├──► ComplexityEngine (derivation)
       │       Rules: recursion depth, loop nesting, data structure presence
       │       Returns: timeComplexity, spaceComplexity strings
       │
       ├──► ExplanationBuilder
       │       Pattern-specific 10–20 line template text
       │       + signal breakdown lines
       │       + derivation summary
       │
       └──► SuggestionEngine
               Severity-coded actionable hints
               Based on: pattern + complexity + signals
```

### Rule Table

| Code Signal | Time | Space | Pattern |
|---|---|---|---|
| No loops, no recursion | O(1) | O(1) | Constant |
| Single `for`/`while` loop | O(n) | O(1) | Linear Scan |
| Two nested loops | O(n²) | O(1) | Brute Force |
| Three nested loops | O(n³) | O(1) | Brute Force |
| `Arrays.sort` / `std::sort` | O(n log n) | O(log n) | Sorting |
| Binary search pattern (`mid = lo+hi/2`) | O(log n) | O(1) | Binary Search |
| Linear recursion `f(n-1)` | O(n) | O(n) | Recursion |
| Divide recursion `f(n/2)` | O(log n) | O(log n) | Divide & Conquer |
| Two recursive calls `f(n-1)+f(n-1)` | O(2ⁿ) | O(n) | Exponential Recursion |
| `HashMap` / `unordered_map` | O(n) | O(n) | Hash Map |
| `dp[i][j]` 2D array | O(n·m) | O(n·m) | Dynamic Programming |
| `Queue` + `visited` | O(V+E) | O(V) | BFS |
| DFS function + `visited` | O(V+E) | O(V) | DFS |
| `PriorityQueue` / `priority_queue` | O(n log n) | O(n) | Heap |
| `left`/`right` + `while` | O(n) | O(1) | Sliding Window / Two Pointers |

---

## Getting Started

### Prerequisites

| Tool | Minimum Version | Check |
|---|---|---|
| Java (OpenJDK) | 21 | `java --version` |
| Node.js | 18+ | `node --version` |
| npm | 8+ | `npm --version` |
| Git | Any | `git --version` |

> **Note:** Maven is bundled locally at `codeoptmizer/maven/apache-maven-3.9.8/`.  
> You do **not** need Maven installed globally.

---

### 1. Clone the Repository

```bash
git clone https://github.com/vishal-bhutekar21/CodeComplexity-Analyzer-SpringBoot.git
cd CodeComplexity-Analyzer-SpringBoot
```

---

### 2. Start the Backend (Spring Boot)

Open a terminal and run:

```bash
cd backend

# Windows
set JAVA_HOME=C:\Program Files\Microsoft\jdk-21.0.9.10-hotspot
..\maven\apache-maven-3.9.8\bin\mvn.cmd spring-boot:run

# macOS / Linux (if Maven is installed globally)
mvn spring-boot:run
```

**Verify backend is running:**

```bash
curl http://localhost:8080/health
# Expected: CodeComplexity Analyzer is running
```

Backend starts on **http://localhost:8080**

---

### 3. Start the Frontend (React + Vite)

Open a **second terminal** and run:

```bash
cd frontend
npm install
npm run dev
```

Frontend starts on **http://localhost:5173**

Open your browser and navigate to: **http://localhost:5173**

---

### 4. Use the Application

1. Select language: **Java** or **C++**
2. Paste your code into the Monaco editor (or use the pre-loaded example)
3. Click **Analyze Code**
4. View results in the right panel:
   - Time & Space Complexity badges
   - Detected DSA Pattern
   - 10–20 line explanation
   - Optimization suggestions

---

## API Reference

### `POST /analyze`

Analyzes code and returns complexity report.

**Request:**
```json
{
  "language": "java",
  "code": "class Solution { ... }"
}
```

| Field | Type | Values |
|---|---|---|
| `language` | string | `"java"` or `"cpp"` |
| `code` | string | Source code (any length) |

**Response:**
```json
{
  "timeComplexity":  "O(n)",
  "spaceComplexity": "O(n)",
  "pattern":         "Hash Map",
  "explanation": [
    "Pattern Detected: Hash Map",
    "Time Complexity : O(n)",
    "A hash map stores key-value pairs with O(1) average operations.",
    "Building the map by scanning n elements costs O(n) total.",
    "..."
  ],
  "suggestions": [
    "HashMap/HashSet used — good for O(1) average lookup...",
    "Pre-size HashMap with initialCapacity = n * 4/3 to reduce rehashing."
  ]
}
```

**Example with cURL:**

```bash
curl -X POST http://localhost:8080/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "language": "java",
    "code": "class S { void solve(int n) { for(int i=0;i<n;i++) for(int j=0;j<n;j++) {} } }"
  }'
```

**Expected output:** `O(n²)` · Brute Force (Nested Loop)

---

### `GET /health`

Simple health check.

```bash
curl http://localhost:8080/health
# Response: CodeComplexity Analyzer is running
```

---

## Example Snippets to Test

### Java — Two Sum (HashMap → O(n))

```java
import java.util.HashMap;
class Solution {
    public int[] twoSum(int[] nums, int target) {
        HashMap<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int comp = target - nums[i];
            if (map.containsKey(comp)) return new int[]{map.get(comp), i};
            map.put(nums[i], i);
        }
        return new int[]{};
    }
}
```
**Expected:** Time `O(n)` · Space `O(n)` · Pattern `Hash Map`

---

### Java — Merge Sort (Recursion → O(n log n))

```java
class MergeSort {
    void sort(int[] arr, int l, int r) {
        if (l < r) {
            int mid = l + (r - l) / 2;
            sort(arr, l, mid);
            sort(arr, mid + 1, r);
            merge(arr, l, mid, r);
        }
    }
}
```
**Expected:** Time `O(n log n)` · Pattern `Sorting`

---

### C++ — Binary Search (O(log n))

```cpp
int binarySearch(vector<int>& nums, int target) {
    int lo = 0, hi = nums.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}
```
**Expected:** Time `O(log n)` · Pattern `Binary Search`

---

### Java — Fibonacci (Exponential → O(2ⁿ))

```java
class Fib {
    int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }
}
```
**Expected:** Time `O(2ⁿ)` · Pattern `Recursion (Exponential — needs memoization)`

---

## Project Status & Ports

| Service | Port | URL |
|---|---|---|
| Spring Boot API | 8080 | http://localhost:8080 |
| Vite Dev Server | 5173 | http://localhost:5173 |

Check if ports are in use (Windows):

```powershell
# Check port 8080
netstat -ano | findstr :8080

# Check port 5173
netstat -ano | findstr :5173
```

---

## Build for Production

### Backend JAR

```bash
cd backend
..\maven\apache-maven-3.9.8\bin\mvn.cmd package -DskipTests
# Output: target/code-complexity-analyzer-1.0.0.jar

# Run the JAR directly
java -jar target/code-complexity-analyzer-1.0.0.jar
```

### Frontend Static Bundle

```bash
cd frontend
npm run build
# Output: dist/ folder — deploy to any static host
```

---

## Troubleshooting

| Problem | Solution |
|---|---|
| `JAVA_HOME not set` | Set `JAVA_HOME` to your JDK 21 path before running Maven |
| `Port 8080 already in use` | Kill existing process or change `server.port` in `application.properties` |
| `CORS error in browser` | Ensure backend is running on exactly `http://localhost:8080` |
| `Monaco editor not loading` | Run `npm install` in the `frontend/` directory |
| `Analysis returns O(?)` | Code syntax error — backend fell back to safe defaults |
| Frontend shows "Analysis Failed" | Spring Boot is not running — start it first |

---

## Supported Patterns

| Pattern | Java Detection | C++ Detection |
|---|---|---|
| Linear Scan | `for`/`while` (depth 1) | `for`/`while` (depth 1) |
| Brute Force (n²) | Nested `for`/`while` | Nested `for`/`while` |
| Sorting | `Arrays.sort`, `Collections.sort` | `std::sort`, `sort(` |
| Binary Search | `binarySearch()`, `while(lo<=hi)+mid` | `lo<=hi` + `mid` pattern |
| Dynamic Programming | `dp[]` variable + loops | `dp[][]` pattern |
| BFS | `Queue` + `visited` | `queue<>` + `visited` |
| DFS | `dfs()` call or `Stack`+`visited` | `dfs(` function name |
| Hash Map | `new HashMap<>()` | `unordered_map<>` |
| Hash Set | `new HashSet<>()` | `unordered_set<>` |
| Priority Queue | `new PriorityQueue<>()` | `priority_queue<>` |
| Tree Map/Set | `new TreeMap<>()` | `map<>`, `set<>` |
| Sliding Window | `left`+`right` pointers + `while` | Same heuristic |
| Divide & Conquer | Recursion with `n/2` or `mid` args | Recursion with `/2` |
| Exponential Recursion | 2+ self-calls in method body | 2+ recursive calls |

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## Author

**Vishal Bhutekar**  
GitHub: [@vishal-bhutekar21](https://github.com/vishal-bhutekar21)

---

## License

This project is licensed under the MIT License.

```
MIT License — free to use, modify, and distribute.
```

---

<div align="center">
Built with Java 21 · Spring Boot 3 · React 18 · TypeScript · Monaco Editor
</div>
