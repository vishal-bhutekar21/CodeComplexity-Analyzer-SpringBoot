package com.codecomplexity.service;

import com.codecomplexity.engine.ComplexityEngine;
import com.codecomplexity.model.AnalyzeRequest;
import com.codecomplexity.model.AnalyzeResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

/**
 * Service layer that delegates to the ComplexityEngine.
 * Handles any top-level error wrapping and fallback responses.
 */
@Service
public class AnalyzerService {

    private static final Logger log = LoggerFactory.getLogger(AnalyzerService.class);

    private final ComplexityEngine complexityEngine;

    public AnalyzerService(ComplexityEngine complexityEngine) {
        this.complexityEngine = complexityEngine;
    }

    /**
     * Orchestrates the full analysis pipeline for the given code request.
     *
     * @param request the incoming analysis request
     * @return fully populated AnalyzeResponse
     */
    public AnalyzeResponse analyze(AnalyzeRequest request) {
        try {
            return complexityEngine.analyze(request.language(), request.code());
        } catch (Exception e) {
            log.error("Unexpected error during analysis", e);
            return new AnalyzeResponse(
                    "O(?)",
                    "O(?)",
                    "Unknown",
                    java.util.List.of(
                            "An error occurred while parsing the code.",
                            "Please ensure the code is syntactically valid.",
                            "Error details: " + e.getMessage()
                    ),
                    java.util.List.of("Check code syntax and try again.")
            );
        }
    }
}
