package com.codecomplexity.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

/**
 * Request payload for the /analyze endpoint.
 */
public record AnalyzeRequest(

        @NotNull(message = "Language must be specified")
        @Pattern(regexp = "java|cpp", flags = Pattern.Flag.CASE_INSENSITIVE,
                 message = "Language must be 'java' or 'cpp'")
        String language,

        @NotBlank(message = "Code must not be empty")
        String code
) {}
