package com.codecomplexity.controller;

import com.codecomplexity.model.AnalyzeRequest;
import com.codecomplexity.model.AnalyzeResponse;
import com.codecomplexity.service.AnalyzerService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST controller exposing the code analysis API.
 *
 * Endpoints:
 *   POST /analyze  — analyze code and return complexity report
 *   GET  /health   — health check
 */
@RestController
@RequestMapping("/")
public class AnalyzerController {

    private static final Logger log = LoggerFactory.getLogger(AnalyzerController.class);

    private final AnalyzerService analyzerService;

    public AnalyzerController(AnalyzerService analyzerService) {
        this.analyzerService = analyzerService;
    }

    /**
     * Analyzes submitted code and returns Big-O complexity, DSA pattern,
     * explanation, and optimization suggestions.
     *
     * @param request contains {@code language} ("java" | "cpp") and {@code code}
     * @return structured analysis report
     */
    @PostMapping("/analyze")
    public ResponseEntity<AnalyzeResponse> analyze(@Valid @RequestBody AnalyzeRequest request) {
        log.debug("Received analyze request for language={}, codeLength={}",
                request.language(), request.code().length());

        AnalyzeResponse response = analyzerService.analyze(request);
        return ResponseEntity.ok(response);
    }

    /**
     * Simple health check endpoint.
     */
    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("CodeComplexity Analyzer is running");
    }
}
