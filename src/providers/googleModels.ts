import {
  DEFAULT_MODEL_CAPABILITIES,
  ModelCapabilities,
  ModelEntry,
  ModelProvider,
  ReasoningEffort,
} from '../ModelConfig';

/**
 * Default capabilities for Google Gemini models.
 * Features native PDF, vision, and audio support with 75% cache cost savings.
 *
 * Note: Native web search is disabled because Google's content generation API
 * doesn't support combining googleSearch with functionDeclarations
 * (this is a Live API only feature).
 */
const GOOGLE_DEFAULT_CAPABILITIES: ModelCapabilities = {
  ...DEFAULT_MODEL_CAPABILITIES,
  cacheDiscountFactor: 0.25,
  supportsNativePdf: true,
  supportsVision: true,
  supportsNativeAudio: true,
  supportsNativeMCPServer: false,
  supportsNativeWebSearch: false,
};

/** Gemini 3.x thinking levels (thinking cannot be turned off on 3.x). */
const LOW_TO_HIGH_EFFORTS = [ReasoningEffort.LOW, ReasoningEffort.MEDIUM, ReasoningEffort.HIGH] as const;
const MINIMAL_TO_HIGH_EFFORTS = [ReasoningEffort.MINIMAL, ...LOW_TO_HIGH_EFFORTS] as const;
const LOW_TO_XHIGH_EFFORTS = [...LOW_TO_HIGH_EFFORTS, ReasoningEffort.XHIGH] as const;

/**
 * Google Gemini model configurations.
 * Includes Gemini Helium, Gemini 4 Carbon, Neon, Hydrogen and Argon, Gemini 3.x and 2.5 Pro/Flash variants.
 */
export const GOOGLE_MODELS: readonly ModelEntry[] = [
  // Gemini 4 Carbon (GA 2026-11-10). $4 input / $0.20 cached / $20 output
  // per million tokens since December 1, 2026 (Google AI Studio pricing).
  // Implicit caching only (prompts >= 4,096 tokens, 95% off). Unified
  // 1,048,576-token window; synchronous output stops at 65,536, long decode
  // up to 1M needs `background: true`. thinking_level low / medium (default)
  // / high; temperature, top_p and top_k are ignored. Not on the Free tier.
  {
    label: 'Gemini 4 Carbon',
    id: 'gemini-4-carbon',
    shortName: 'gemini-4-carbon',
    openrouterFullName: 'google/gemini-4-carbon',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 4.0,
    outputPrice: 20.0,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.05,
      supportsPromptCaching: false,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    reasoning: { efforts: LOW_TO_HIGH_EFFORTS, providerDefault: ReasoningEffort.MEDIUM },
    source: { url: 'https://aistudio.google.com/docs/pricing#gemini-4-carbon', verified: '2026-12-11' },
    openRouterOnly: false,
  },
  // Gemini 4 Neon (stable, November 2026): sits between Carbon and Hydrogen
  // for complex, high-frequency work. $3 input / $0.15 cached / $15 output
  // (thinking billed as output), no introductory schedule; not on the Free
  // tier. Implicit caching only (prompts >= 4,096 tokens). Unified 1,048,576-
  // token window; synchronous output caps at 65,536, long decode needs
  // `background: true`. thinking_level low / medium / high (default) / xhigh;
  // `minimal` is rejected. Sampling parameters are ignored (out-of-range
  // values are a 400).
  {
    label: 'Gemini 4 Neon',
    id: 'gemini-4-neon',
    shortName: 'gemini-4-neon',
    openrouterFullName: 'google/gemini-4-neon',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 3.0,
    outputPrice: 15.0,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.05,
      supportsPromptCaching: false,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    reasoning: { efforts: LOW_TO_XHIGH_EFFORTS, providerDefault: ReasoningEffort.HIGH },
    source: { url: 'https://ai.google.dev/gemini-api/docs/models/gemini-4-neon', verified: '2026-11-19' },
    openRouterOnly: false,
  },
  // Gemini Helium (GA 2026-12-18). $1.50 input / $0.075 cached / $7.50 output
  // (thinking billed as output). Implicit caching only. Unified 1,048,576-token
  // window; a request defaults to at most 65,536 output tokens. thinking_level
  // minimal (near-off) / low / medium / high (default) / xhigh.
  {
    label: 'Gemini Helium',
    id: 'gemini-helium',
    shortName: 'gemini-helium',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 1.5,
    outputPrice: 7.5,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.05,
      supportsPromptCaching: false,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
    },
    reasoning: {
      efforts: [ReasoningEffort.MINIMAL, ...LOW_TO_XHIGH_EFFORTS],
      providerDefault: ReasoningEffort.HIGH,
    },
    source: { url: 'https://aistudio.google.com/docs/models/gemini-helium', verified: '2026-12-21' },
    openRouterOnly: false,
  },
  // Gemini 4 Hydrogen (GA 2026-11-12), adapted from Carbon for speed.
  // $1.50 input / $0.075 cached / $7.50 output (thinking billed as output),
  // no introductory schedule; free on the Free tier. Implicit caching only
  // (prompts >= 4,096 tokens). Unified 1,048,576-token window; synchronous
  // output caps at 65,536, long decode needs `background: true`.
  // thinking_level low / medium / high (default) / xhigh; `minimal` is a 400.
  // Sampling parameters are ignored (out-of-range values are a 400).
  {
    label: 'Gemini 4 Hydrogen',
    id: 'gemini-4-hydrogen',
    shortName: 'gemini-4-hydrogen',
    copilotFullName: 'gemini-4-hydrogen',
    openrouterFullName: 'google/gemini-4-hydrogen',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 1.5,
    outputPrice: 7.5,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.05,
      supportsPromptCaching: false,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    reasoning: { efforts: LOW_TO_XHIGH_EFFORTS, providerDefault: ReasoningEffort.HIGH },
    source: { url: 'https://ai.google.dev/gemini-api/docs/models/gemini-4-hydrogen', verified: '2026-11-16' },
    openRouterOnly: false,
  },
  // Gemini 4 Argon requests route to Gemini 4 Carbon at the same rates from
  // December 15, 2026. $4 input / $0.20 cached / $20 output since December 1.
  // Implicit caching only (explicit cachedContents is not supported), 95% off
  // cached input. Input, thinking and output share a unified 1,048,576-token
  // window; synchronous requests cap max_output_tokens at 65,536 (more is a
  // 400), and long decode up to 1,048,576 needs `background: true`.
  // thinking_level low / medium (default) / high; temperature, top_p and
  // top_k are ignored. Not on the Free tier.
  {
    label: 'Gemini 4 Argon',
    id: 'gemini-4-argon',
    shortName: 'gemini-4-argon',
    openrouterFullName: 'google/gemini-4-argon',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 4.0,
    outputPrice: 20.0,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.05,
      supportsPromptCaching: false,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    reasoning: { efforts: LOW_TO_HIGH_EFFORTS, providerDefault: ReasoningEffort.MEDIUM },
    source: { url: 'https://aistudio.google.com/docs/deprecations#gemini-4-models', verified: '2026-12-11' },
    openRouterOnly: false,
    deprecated: true,
  },
  {
    label: 'Gemini 3.8 Flash',
    id: 'gemini-3.8-flash',
    shortName: 'gemini-3.8-flash',
    openrouterFullName: 'google/gemini-3.8-flash',
    copilotFullName: 'gemini-3.8-flash',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 0.75,
    outputPrice: 3.75,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.1,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    reasoning: { efforts: LOW_TO_HIGH_EFFORTS, providerDefault: ReasoningEffort.MEDIUM },
    source: { url: 'https://ai.google.dev/gemini-api/docs/thinking', verified: '2026-09-30' },
    openRouterOnly: false,
  },
  {
    label: 'Gemini 3.7 Flash',
    id: 'gemini-3.7-flash',
    shortName: 'gemini-3.7-flash',
    copilotFullName: 'gemini-3.7-flash',
    openrouterFullName: 'google/gemini-3.7-flash',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 0.75,
    outputPrice: 3.75,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.1,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    reasoning: { efforts: LOW_TO_HIGH_EFFORTS, providerDefault: ReasoningEffort.MEDIUM },
    source: { url: 'https://ai.google.dev/gemini-api/docs/thinking', verified: '2026-09-30' },
    openRouterOnly: false,
    deprecated: true,
  },
  {
    label: 'Gemini 3.6 Flash',
    id: 'gemini-3.6-flash',
    shortName: 'gemini-3.6-flash',
    openrouterFullName: 'google/gemini-3.6-flash',
    vscodeLMFullName: 'gemini-3.6-flash',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    // Same rates as 3.7/3.8 Flash through 2026-12-31 ($0.75 / $0.075 cached /
    // $3.75); $1.50 / $0.15 / $7.50 from 2027-01-01 (ai.google.dev pricing).
    inputPrice: 0.75,
    outputPrice: 3.75,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.1,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    reasoning: { efforts: MINIMAL_TO_HIGH_EFFORTS, providerDefault: ReasoningEffort.MEDIUM },
    source: { url: 'https://ai.google.dev/gemini-api/docs/thinking', verified: '2026-09-30' },
    openRouterOnly: false,
    deprecated: true,
  },
  {
    label: 'Gemini 3.5 Flash-Lite',
    id: 'gemini-3.5-flash-lite',
    shortName: 'gemini-3.5-flash-lite',
    openrouterFullName: 'google/gemini-3.5-flash-lite',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 0.3,
    outputPrice: 2.5,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.1,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
    },
    reasoning: { efforts: MINIMAL_TO_HIGH_EFFORTS, providerDefault: ReasoningEffort.MINIMAL },
    source: { url: 'https://ai.google.dev/gemini-api/docs/thinking', verified: '2026-09-30' },
    openRouterOnly: false,
  },
  {
    label: 'Gemini 3.5 Flash',
    id: 'gemini-3.5-flash',
    shortName: 'gemini-3.5-flash',
    openrouterFullName: 'google/gemini-3.5-flash',
    vscodeLMFullName: 'gemini-3.5-flash',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 1.5,
    outputPrice: 9.0,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.1,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    reasoning: { efforts: MINIMAL_TO_HIGH_EFFORTS, providerDefault: ReasoningEffort.MEDIUM },
    source: { url: 'https://ai.google.dev/gemini-api/docs/thinking', verified: '2026-09-30' },
    openRouterOnly: false,
    deprecated: true,
  },
  {
    label: 'Gemini 3.1 Pro',
    id: 'gemini-3.1-pro-preview',
    shortName: 'gemini-3.1-pro-preview',
    openrouterFullName: 'google/gemini-3.1-pro-preview',
    vscodeLMFullName: 'gemini-3.1-pro-preview',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 2.0,
    outputPrice: 12.0,
    longContextPricing: {
      aboveInputTokens: 200_000,
      inputPrice: 4.0,
      outputPrice: 18.0,
      cacheDiscountFactor: 0.1,
    },
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.1,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    reasoning: { efforts: LOW_TO_HIGH_EFFORTS, providerDefault: ReasoningEffort.HIGH },
    source: { url: 'https://ai.google.dev/gemini-api/docs/thinking', verified: '2026-09-30' },
    openRouterOnly: false,
  },
  {
    label: 'Gemini 3.1 Flash-Lite',
    id: 'gemini-3.1-flash-lite',
    shortName: 'gemini-3.1-flash-lite',
    openrouterFullName: 'google/gemini-3.1-flash-lite',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 0.25,
    outputPrice: 1.5,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.1,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
    },
    // Not in the thinking-page table; the Gemini 3 guide lists minimal (default) to high.
    reasoning: { efforts: MINIMAL_TO_HIGH_EFFORTS, providerDefault: ReasoningEffort.MINIMAL },
    source: { url: 'https://ai.google.dev/gemini-api/docs/gemini-3', verified: '2026-09-30' },
    openRouterOnly: false,
    deprecated: true,
  },
  {
    label: 'Gemini 3 Pro',
    id: 'gemini-3-pro-preview',
    shortName: 'gemini-3-pro-preview',
    openrouterFullName: 'google/gemini-3-pro-preview',
    vscodeLMFullName: 'gemini-3-pro',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 2.0,
    outputPrice: 12.0,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    reasoning: { efforts: [ReasoningEffort.LOW, ReasoningEffort.HIGH], providerDefault: ReasoningEffort.HIGH },
    openRouterOnly: false,
    deprecated: true,
    retired: true,
  },
  {
    label: 'Gemini 3 Flash',
    id: 'gemini-3-flash-preview',
    shortName: 'gemini-3-flash-preview',
    openrouterFullName: 'google/gemini-3-flash-preview',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    // $0.50 / $0.05 cached / $3.00 (text/image/video; ai.google.dev pricing).
    inputPrice: 0.5,
    outputPrice: 3.0,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.1,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    reasoning: { efforts: MINIMAL_TO_HIGH_EFFORTS, providerDefault: ReasoningEffort.HIGH },
    source: { url: 'https://ai.google.dev/gemini-api/docs/thinking', verified: '2026-09-30' },
    openRouterOnly: false,
    // Still served as a preview; the deprecations page announces no shutdown
    // date (recommended replacement: gemini-3.6-flash), so not retired.
    deprecated: true,
  },
  {
    label: 'Gemini 2.5 Pro',
    id: 'gemini-2.5-pro',
    shortName: 'gemini-2.5-pro',
    openrouterFullName: 'google/gemini-2.5-pro',
    vscodeLMFullName: 'gemini-2.5-pro',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 1.25,
    outputPrice: 10.0,
    longContextPricing: {
      aboveInputTokens: 200_000,
      inputPrice: 2.5,
      outputPrice: 15.0,
      cacheDiscountFactor: 0.1,
    },
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.1,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    // 2.5 uses thinking_budget (tokens); thinking cannot be turned off for 2.5 Pro.
    reasoning: { efforts: [], budget: true },
    source: { url: 'https://ai.google.dev/gemini-api/docs/openai', verified: '2026-09-30' },
    openRouterOnly: false,
    deprecated: true,
  },
  {
    label: 'Gemini 2.5 Flash',
    id: 'gemini-flash-latest',
    shortName: 'gemini-flash-latest',
    openrouterFullName: 'google/gemini-2.5-flash-preview-09-2025',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 0.3,
    outputPrice: 2.5,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.1,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    // The alias has pointed to gemini-3.5-flash since 2026-05-19 (release notes).
    reasoning: { efforts: MINIMAL_TO_HIGH_EFFORTS, providerDefault: ReasoningEffort.MEDIUM },
    source: { url: 'https://ai.google.dev/gemini-api/docs/thinking', verified: '2026-09-30' },
    openRouterOnly: false,
    deprecated: true,
  },
  {
    label: 'Gemini 2.5 Flash (06-17)',
    id: 'gemini-2.5-flash',
    shortName: 'gemini-2.5-flash',
    openrouterFullName: 'google/gemini-2.5-flash',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 0.3,
    outputPrice: 2.5,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.1,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
      supportsNativeMCPServer: true,
    },
    // 2.5 uses thinking_budget (tokens); reasoning_effort 'none' turns thinking off.
    reasoning: { efforts: [], off: [], budget: true },
    source: { url: 'https://ai.google.dev/gemini-api/docs/openai', verified: '2026-09-30' },
    openRouterOnly: false,
    deprecated: true,
  },
  // Gemini 2.5 Flash-Lite (GA, released 2025-07-22). $0.10 / $0.01 cached /
  // $0.40 (text/image/video). Google limits 2.5 access to existing users and
  // points new projects at 3.5 Flash-Lite, so deprecated like its 2.5 siblings.
  {
    label: 'Gemini 2.5 Flash-Lite (07-22)',
    id: 'gemini-2.5-flash-lite',
    shortName: 'gemini-2.5-flash-lite',
    openrouterFullName: 'google/gemini-2.5-flash-lite',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    inputPrice: 0.1,
    outputPrice: 0.4,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      cacheDiscountFactor: 0.1,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: true,
    },
    // 2.5 uses thinking_budget (tokens); thinking is off by default ("Off" in
    // the thinking page's table) and reasoning_effort 'none' keeps it off.
    reasoning: { efforts: [], off: [], budget: true, providerDefault: ReasoningEffort.NONE },
    source: { url: 'https://ai.google.dev/gemini-api/docs/thinking', verified: '2026-09-30' },
    openRouterOnly: false,
    deprecated: true,
  },
  {
    label: 'Gemini 2.5 Flash Lite',
    id: 'gemini-2.5-flash-lite-preview-09-2025',
    shortName: 'gemini-2.5-flash-lite-preview',
    openrouterFullName: 'google/gemini-2.5-flash-lite-preview-09-2025',
    provider: ModelProvider.GOOGLE,
    maxOutputTokens: 32768,
    contextWindow: 65536,
    inputPrice: 0.1,
    outputPrice: 0.4,
    capabilities: {
      ...GOOGLE_DEFAULT_CAPABILITIES,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      supportsNativeCodeExecution: false,
    },
    reasoning: { efforts: [] },
    openRouterOnly: false,
    deprecated: true,
    retired: true,
  },
];
