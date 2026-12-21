import {
  DEFAULT_MODEL_CAPABILITIES,
  ModelCapabilities,
  ModelEntry,
  ModelProvider,
  ReasoningEffort,
} from '../ModelConfig';

/**
 * Default capabilities for MiniMax models.
 * MiniMax M-series models support function calling, auto prompt caching,
 * and reasoning via interleaved thinking. Multimodal entries enable vision.
 */
const MINIMAX_DEFAULT_CAPABILITIES: ModelCapabilities = {
  ...DEFAULT_MODEL_CAPABILITIES,
  supportsFunctionCalling: true,
  supportsAutoPromptCaching: true,
  cacheDiscountFactor: 0.1,
  supportsVision: false,
  supportsAssistantPrefill: true,
  supportsSystemPrompt: true,
  supportsInterleavedThinking: true,
};

/**
 * MiniMax model configurations.
 * Includes M4, M4 Highspeed, M3.1 Flash, M3, and earlier MiniMax models.
 */
export const MINIMAX_MODELS: readonly ModelEntry[] = [
  {
    label: 'MiniMax M4',
    id: 'MiniMax-M4',
    shortName: 'MiniMax-M4',
    openrouterFullName: 'minimax/minimax-m4',
    provider: ModelProvider.MINIMAX,
    // max_completion_tokens maximum 262144 (recommended 131072).
    maxOutputTokens: 262144,
    contextWindow: 1000000,
    // https://platform.minimax.io/docs/pricing/overview
    inputPrice: 0.8,
    outputPrice: 3.1,
    capabilities: {
      ...MINIMAX_DEFAULT_CAPABILITIES,
      supportsVision: true,
      // Cache read $0.05 / 1M vs $0.80 / 1M input.
      cacheDiscountFactor: 0.05 / 0.8,
    },
    // Thinking is always on. Sending effort 'none' returns HTTP 400.
    reasoning: {
      efforts: [
        ReasoningEffort.LOW,
        ReasoningEffort.MEDIUM,
        ReasoningEffort.HIGH,
        ReasoningEffort.XHIGH,
        ReasoningEffort.MAX,
      ],
      providerDefault: ReasoningEffort.MAX,
    },
    source: {
      url: 'https://platform.minimax.io/docs/api-reference/text-chat-openai',
      verified: '2026-12-11',
    },
    openRouterOnly: false,
  },
  // The same model as MiniMax M4 at twice the price, served faster.
  {
    label: 'MiniMax M4 Highspeed',
    id: 'MiniMax-M4-Highspeed',
    shortName: 'MiniMax-M4-Highspeed',
    provider: ModelProvider.MINIMAX,
    maxOutputTokens: 262144,
    contextWindow: 1000000,
    inputPrice: 1.6,
    outputPrice: 6.2,
    capabilities: {
      ...MINIMAX_DEFAULT_CAPABILITIES,
      supportsVision: true,
      // Cache read $0.10 / 1M vs $1.60 / 1M input.
      cacheDiscountFactor: 0.1 / 1.6,
    },
    // Thinking is always on.
    reasoning: {
      efforts: [
        ReasoningEffort.LOW,
        ReasoningEffort.MEDIUM,
        ReasoningEffort.HIGH,
        ReasoningEffort.XHIGH,
        ReasoningEffort.MAX,
      ],
      providerDefault: ReasoningEffort.MAX,
    },
    source: { url: 'https://platform.minimax.io/docs/guides/text-models-matrix.md', verified: '2026-12-21' },
    openRouterOnly: false,
  },
  {
    label: 'MiniMax M3.1 Flash',
    id: 'MiniMax-M3.1-Flash',
    shortName: 'MiniMax-M3.1-Flash',
    openrouterFullName: 'minimax/minimax-m3.1-flash',
    provider: ModelProvider.MINIMAX,
    // max_completion_tokens maximum 524288 (recommended 131072).
    maxOutputTokens: 524288,
    contextWindow: 1000000,
    // Pay-as-you-go: $0.15 / $0.015 cache read / $0.60, one rate at any input
    // length (platform.minimax.io/docs/guides/pricing-paygo).
    inputPrice: 0.15,
    outputPrice: 0.6,
    capabilities: {
      ...MINIMAX_DEFAULT_CAPABILITIES,
      // Text, image and video input.
      supportsVision: true,
      // Cache read $0.015 / 1M vs $0.15 / 1M input.
      cacheDiscountFactor: 0.015 / 0.15,
    },
    // Always thinks (thinking: {type: 'disabled'} returns 400);
    // reasoning_effort low | medium | high | xhigh | max, default max.
    reasoning: {
      efforts: [
        ReasoningEffort.LOW,
        ReasoningEffort.MEDIUM,
        ReasoningEffort.HIGH,
        ReasoningEffort.XHIGH,
        ReasoningEffort.MAX,
      ],
      providerDefault: ReasoningEffort.MAX,
    },
    source: { url: 'https://platform.minimax.io/docs/guides/text-generation', verified: '2026-11-16' },
    openRouterOnly: false,
  },
  {
    label: 'MiniMax M3',
    id: 'MiniMax-M3',
    shortName: 'MiniMax-M3',
    openrouterFullName: 'minimax/minimax-m3',
    provider: ModelProvider.MINIMAX,
    // max_completion_tokens maximum 524288 for M3; 204800 for M2.x.
    maxOutputTokens: 524288,
    contextWindow: 1000000,
    inputPrice: 0.3,
    outputPrice: 1.2,
    // Standard tier above 512K input tokens: $0.60 / $0.12 cache read / $2.40
    // (platform.minimax.io/docs/pricing/overview; both tiers carry the
    // "permanent 50% off" rates).
    longContextPricing: {
      aboveInputTokens: 512_000,
      inputPrice: 0.6,
      outputPrice: 2.4,
      cacheDiscountFactor: 0.2,
    },
    capabilities: {
      ...MINIMAX_DEFAULT_CAPABILITIES,
      supportsVision: true,
      // Cache read $0.06 / 1M vs $0.30 / 1M input (<= 512K input tier).
      cacheDiscountFactor: 0.2,
    },
    // thinking: {type: 'disabled'} skips thinking; reasoning_effort is ignored
    // (only M3.1-Flash tunes depth). M2.x always think.
    reasoning: { efforts: [], off: [] },
    source: { url: 'https://platform.minimax.io/docs/guides/text-generation', verified: '2026-11-19' },
    openRouterOnly: false,
  },
  {
    label: 'MiniMax M2.7',
    id: 'MiniMax-M2.7',
    shortName: 'MiniMax-M2.7',
    openrouterFullName: 'minimax/minimax-m2.7',
    provider: ModelProvider.MINIMAX,
    // MiniMax documents no max output; keep headroom for the prompt in the
    // 204,800-token context.
    maxOutputTokens: 196608,
    contextWindow: 204800,
    inputPrice: 0.3,
    outputPrice: 1.2,
    capabilities: {
      ...MINIMAX_DEFAULT_CAPABILITIES,
      // Cache read $0.06 / 1M vs $0.30 / 1M input.
      cacheDiscountFactor: 0.2,
    },
    reasoning: { efforts: [] },
    source: { url: 'https://platform.minimax.io/docs/guides/models-intro', verified: '2026-10-25' },
    openRouterOnly: false,
    // Dropped from MiniMax's API model list, pay-as-you-go pricing and chat
    // API reference (only M3 and M3.1-Flash remain).
    deprecated: true,
  },
  // M2.7 at ~100 tps, same limits; $0.60 / $0.06 cache read / $2.40
  // (platform.minimax.io/docs/guides/pricing-paygo).
  {
    label: 'MiniMax M2.7 Highspeed',
    id: 'MiniMax-M2.7-highspeed',
    shortName: 'MiniMax-M2.7-highspeed',
    provider: ModelProvider.MINIMAX,
    // MiniMax documents no max output; keep headroom for the prompt in the
    // 204,800-token context.
    maxOutputTokens: 196608,
    contextWindow: 204800,
    inputPrice: 0.6,
    outputPrice: 2.4,
    capabilities: {
      ...MINIMAX_DEFAULT_CAPABILITIES,
      // Cache read $0.06 / 1M vs $0.60 / 1M input.
      cacheDiscountFactor: 0.1,
    },
    reasoning: { efforts: [] },
    source: { url: 'https://platform.minimax.io/docs/guides/models-intro', verified: '2026-10-25' },
    openRouterOnly: false,
    // Dropped from MiniMax's API model list, pay-as-you-go pricing and chat
    // API reference (only M3 and M3.1-Flash remain).
    deprecated: true,
  },
  {
    label: 'MiniMax M2.5',
    id: 'MiniMax-M2.5',
    shortName: 'MiniMax-M2.5',
    openrouterFullName: 'minimax/minimax-m2.5',
    provider: ModelProvider.MINIMAX,
    maxOutputTokens: 196608,
    contextWindow: 196608,
    // Legacy table of the pricing overview: $0.30 / $0.03 cache read / $1.20.
    inputPrice: 0.3,
    outputPrice: 1.2,
    capabilities: {
      ...MINIMAX_DEFAULT_CAPABILITIES,
    },
    reasoning: { efforts: [] },
    source: { url: 'https://platform.minimax.io/docs/pricing/overview', verified: '2026-10-16' },
    openRouterOnly: false,
    deprecated: true,
  },
  {
    label: 'MiniMax M2.1',
    id: 'MiniMax-M2.1',
    shortName: 'MiniMax-M2.1',
    openrouterFullName: 'minimax/minimax-m2.1',
    provider: ModelProvider.MINIMAX,
    maxOutputTokens: 65536,
    contextWindow: 196608,
    inputPrice: 0.27,
    outputPrice: 0.95,
    capabilities: {
      ...MINIMAX_DEFAULT_CAPABILITIES,
    },
    reasoning: { efforts: [] },
    source: { url: 'https://platform.minimax.io/docs/faq/models', verified: '2026-10-16' },
    openRouterOnly: false,
    deprecated: true,
    // Listed as Retired in MiniMax's model list; OpenRouter's only route for
    // it is MiniMax itself.
    retired: true,
  },
  {
    label: 'MiniMax M2',
    id: 'MiniMax-M2',
    shortName: 'MiniMax-M2',
    openrouterFullName: 'minimax/minimax-m2',
    provider: ModelProvider.MINIMAX,
    maxOutputTokens: 196608,
    contextWindow: 196608,
    inputPrice: 0.255,
    outputPrice: 1.0,
    capabilities: {
      ...MINIMAX_DEFAULT_CAPABILITIES,
    },
    reasoning: { efforts: [] },
    source: { url: 'https://platform.minimax.io/docs/faq/models', verified: '2026-10-16' },
    // Listed as Retired in MiniMax's model list; OpenRouter still routes it
    // to a Google-hosted endpoint.
    openRouterOnly: true,
    deprecated: true,
  },
  {
    label: 'MiniMax M1',
    id: 'MiniMax-M1',
    shortName: 'MiniMax-M1',
    openrouterFullName: 'minimax/minimax-m1',
    provider: ModelProvider.MINIMAX,
    maxOutputTokens: 40000,
    contextWindow: 1000000,
    inputPrice: 0.4,
    outputPrice: 2.2,
    capabilities: {
      ...MINIMAX_DEFAULT_CAPABILITIES,
    },
    reasoning: { efforts: [] },
    source: { url: 'https://openrouter.ai/minimax/minimax-m1', verified: '2026-09-30' },
    // Not served on the vendor's own Responses API.
    openRouterOnly: true,
    deprecated: true,
  },
  {
    label: 'MiniMax-01',
    id: 'MiniMax-01',
    shortName: 'MiniMax-01',
    openrouterFullName: 'minimax/minimax-01',
    provider: ModelProvider.MINIMAX,
    maxOutputTokens: 1000192,
    contextWindow: 1000192,
    inputPrice: 0.2,
    outputPrice: 1.1,
    capabilities: {
      ...MINIMAX_DEFAULT_CAPABILITIES,
      supportsVision: true,
    },
    // Not a reasoning model: OpenRouter lists no reasoning parameter for it.
    source: { url: 'https://openrouter.ai/minimax/minimax-01', verified: '2026-09-30' },
    // Not served on the vendor's own Responses API.
    openRouterOnly: true,
    deprecated: true,
  },
];
