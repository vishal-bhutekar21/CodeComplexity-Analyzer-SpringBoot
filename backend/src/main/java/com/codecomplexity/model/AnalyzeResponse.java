package com.codecomplexity.model;

import java.util.List;

/**
 * Response payload returned by the /analyze endpoint.
 */
public record AnalyzeResponse(

        /** Big-O notation for time complexity, e.g., "O(n²)" */
        String timeComplexity,

        /** Big-O notation for space complexity, e.g., "O(n)" */
        String spaceComplexity,

        /** Detected DSA pattern, e.g., "Dynamic Programming" */
        String pattern,

        /** 10–20 line explanation of how the analysis was derived */
        List<String> explanation,

        /** Actionable optimization suggestions */
        List<String> suggestions
) {}
