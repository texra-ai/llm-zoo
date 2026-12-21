import {
  DEFAULT_MODEL_CAPABILITIES,
  ModelCapabilities,
  ModelEntry,
  ModelProvider,
  ReasoningEffort,
} from '../ModelConfig';

/**
 * Default capabilities for Alibaba DashScope (Qwen) models.
 */
const DASHSCOPE_DEFAULT_CAPABILITIES: ModelCapabilities = {
  ...DEFAULT_MODEL_CAPABILITIES,
  supportsPromptCaching: false,
  supportsVision: true,
  supportsSystemPrompt: true,
};

/**
 * Alibaba DashScope (Qwen) model configurations.
 * Prices are the Singapore (International) list prices.
 */
export const DASHSCOPE_MODELS: readonly ModelEntry[] = [
  // qwen4-max: Qwen4 flagship with image/video input. 1,000,000-token context,
  // 131,072 max output without thinking (thinking + answer up to 262,144).
  // Single price tier: $1.5 input / $0.075 implicit- or explicit-cache read /
  // $4.5 output.
  // Sources: https://www.alibabacloud.com/help/en/model-studio/qwen4-max and
  // https://www.alibabacloud.com/help/en/model-studio/model-pricing
  {
    label: 'Qwen4 Max',
    id: 'qwen4-max',
    shortName: 'qwen4-max',
    openrouterFullName: 'qwen/qwen4-max',
    provider: ModelProvider.DASHSCOPE,
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    inputPrice: 1.5,
    outputPrice: 4.5,
    capabilities: {
      ...DASHSCOPE_DEFAULT_CAPABILITIES,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      // Cache read $0.075 / 1M vs $1.5 / 1M input.
      cacheDiscountFactor: 0.075 / 1.5,
    },
    // Thinking on by default: enable_thinking: false turns it off;
    // thinking_budget caps its length. reasoning_effort low | high | xhigh,
    // default high (minimal, medium and max are aliases of those three).
    reasoning: {
      efforts: [ReasoningEffort.LOW, ReasoningEffort.HIGH, ReasoningEffort.XHIGH],
      off: [],
      budget: true,
      providerDefault: ReasoningEffort.HIGH,
    },
    source: { url: 'https://www.alibabacloud.com/help/en/model-studio/qwen4-max', verified: '2026-11-16' },
    openRouterOnly: false,
  },
  {
    label: 'Qwen4 35B A3B',
    id: 'qwen4-35b-a3b',
    shortName: 'qwen4-35b-a3b',
    provider: ModelProvider.DASHSCOPE,
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    inputPrice: 0.06,
    outputPrice: 0.36,
    capabilities: {
      ...DASHSCOPE_DEFAULT_CAPABILITIES,
      supportsNativeWebSearch: true,
      supportsPromptCaching: true,
      supportsAutoPromptCaching: true,
      cacheDiscountFactor: 0.003 / 0.06,
      cacheWriteFactors: { '5m': 0.075 / 0.06, '1h': 0.12 / 0.06 },
    },
    // The DashScope reference lists the same effort mapping for both Qwen4 models.
    reasoning: {
      efforts: [ReasoningEffort.LOW, ReasoningEffort.HIGH, ReasoningEffort.XHIGH],
      off: [],
      budget: true,
      providerDefault: ReasoningEffort.HIGH,
    },
    // Limits, capabilities, and rates: https://www.alibabacloud.com/help/en/model-studio/qwen4-35b-a3b
    source: { url: 'https://docs.modelstudio.console.alibabacloud.com/en/model-studio/qwen-api-via-dashscope', verified: '2026-12-11' },
    openRouterOnly: false,
  },
  {
    label: 'Qwen 3.8 Omni Flash',
    id: 'qwen3.8-omni-flash',
    shortName: 'qwen3.8-omni-flash',
    provider: ModelProvider.DASHSCOPE,
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    // https://docs.modelstudio.console.alibabacloud.com/en/model-studio/model-pricing
    inputPrice: 0.15,
    outputPrice: 0.47,
    capabilities: {
      ...DASHSCOPE_DEFAULT_CAPABILITIES,
      supportsNativeAudio: true,
      supportsNativeWebSearch: true,
      supportsAutoPromptCaching: true,
      cacheDiscountFactor: 0.016 / 0.15,
    },
    reasoning: {
      efforts: [ReasoningEffort.LOW, ReasoningEffort.MEDIUM, ReasoningEffort.XHIGH],
      off: [],
      budget: true,
      providerDefault: ReasoningEffort.XHIGH,
    },
    source: { url: 'https://docs.modelstudio.console.alibabacloud.com/en/model-studio/qwen3-8-omni-flash', verified: '2026-12-11' },
    openRouterOnly: false,
  },
  // qwen3.8-max: 2.4T-parameter MoE flagship with native image/video input.
  // 1,000,000-token context, 131,072 max output. $2 input / $0.25
  // implicit-cache input / $6 output.
  // Sources: https://www.alibabacloud.com/help/en/model-studio/qwen3-8-max and
  // https://www.alibabacloud.com/help/en/model-studio/model-pricing
  {
    label: 'Qwen 3.8 Max',
    id: 'qwen3.8-max',
    shortName: 'qwen3.8-max',
    provider: ModelProvider.DASHSCOPE,
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    inputPrice: 2,
    outputPrice: 6,
    capabilities: {
      ...DASHSCOPE_DEFAULT_CAPABILITIES,
      supportsAutoPromptCaching: true,
      // Implicit-cache input $0.25 / 1M vs $2 / 1M input.
      cacheDiscountFactor: 0.25 / 2,
    },
    // `reasoning.effort` takes none, low, medium and xhigh (the default); high
    // and max map to xhigh.
    reasoning: {
      efforts: [ReasoningEffort.LOW, ReasoningEffort.MEDIUM, ReasoningEffort.XHIGH],
      off: [],
      budget: true,
      providerDefault: ReasoningEffort.XHIGH,
    },
    source: { url: 'https://www.alibabacloud.com/help/en/model-studio/qwen-api-via-openai-responses', verified: '2026-12-21' },
    openRouterOnly: false,
  },
  // qwen3.7-plus (= qwen3.7-plus-2026-05-26): image/video input.
  // 1,000,000-token context, 131,072 max output. Prices are the <=256K-input
  // tier: $0.4 input / $0.08 implicit-cache input / $1.6 output (256K-1M tier:
  // $1.2 / $0.24 / $4.8).
  // Source: https://www.alibabacloud.com/help/en/model-studio/qwen3-7-plus
  {
    label: 'Qwen 3.7 Plus',
    id: 'qwen3.7-plus',
    shortName: 'qwen3.7-plus',
    openrouterFullName: 'qwen/qwen3.7-plus',
    provider: ModelProvider.DASHSCOPE,
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    inputPrice: 0.4,
    outputPrice: 1.6,
    // Prompts above 256K bill the whole request at the tier (alibabacloud.com/help/en/model-studio/qwen3-7-plus).
    longContextPricing: {
      aboveInputTokens: 256_000,
      inputPrice: 1.2,
      outputPrice: 4.8,
      cacheDiscountFactor: 0.24 / 1.2,
    },
    capabilities: {
      ...DASHSCOPE_DEFAULT_CAPABILITIES,
      supportsAutoPromptCaching: true,
      // Implicit-cache input $0.08 / 1M vs $0.4 / 1M input.
      cacheDiscountFactor: 0.08 / 0.4,
    },
    // Hybrid thinking, on by default: enable_thinking: false turns it off;
    // thinking_budget caps its length. No effort parameter.
    reasoning: { efforts: [], off: [], budget: true },
    source: { url: 'https://www.alibabacloud.com/help/en/model-studio/deep-thinking', verified: '2026-09-30' },
    openRouterOnly: false,
  },
  // qwen3.8-flash: image/video input. 1,000,000-token context, 131,072 max
  // output. $0.15 input / $0.016 implicit-cache input / $0.47 output.
  // Source: https://www.alibabacloud.com/help/en/model-studio/qwen3-8-flash
  {
    label: 'Qwen 3.8 Flash',
    id: 'qwen3.8-flash',
    shortName: 'qwen3.8-flash',
    openrouterFullName: 'qwen/qwen3.8-flash',
    provider: ModelProvider.DASHSCOPE,
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    inputPrice: 0.15,
    outputPrice: 0.47,
    capabilities: {
      ...DASHSCOPE_DEFAULT_CAPABILITIES,
      supportsAutoPromptCaching: true,
      // Implicit-cache input $0.016 / 1M vs $0.15 / 1M input.
      cacheDiscountFactor: 0.016 / 0.15,
    },
    // `reasoning.effort` takes none, low, medium and xhigh (the default); high
    // and max map to xhigh.
    reasoning: {
      efforts: [ReasoningEffort.LOW, ReasoningEffort.MEDIUM, ReasoningEffort.XHIGH],
      off: [],
      budget: true,
      providerDefault: ReasoningEffort.XHIGH,
    },
    source: { url: 'https://www.alibabacloud.com/help/en/model-studio/qwen-api-via-openai-responses', verified: '2026-12-21' },
    openRouterOnly: false,
  },
  {
    label: 'Qwen 3 Max',
    id: 'qwen3-max',
    shortName: 'qwen3-max',
    openrouterFullName: 'qwen/qwen-max',
    provider: ModelProvider.DASHSCOPE,
    maxOutputTokens: 65536,
    contextWindow: 262144,
    inputPrice: 1.2,
    outputPrice: 6,
    capabilities: {
      ...DASHSCOPE_DEFAULT_CAPABILITIES,
      supportsVision: false,
    },
    // Hybrid thinking: enable_thinking toggles it (off by default); thinking_budget caps its length.
    reasoning: { efforts: [], off: [], budget: true },
    source: { url: 'https://help.aliyun.com/en/model-studio/model-depreciation', verified: '2026-12-11' },
    openRouterOnly: false,
    deprecated: true,
    retired: true,
  },
  {
    label: 'Qwen Plus',
    id: 'qwen-plus',
    shortName: 'qwen-plus',
    openrouterFullName: 'qwen/qwen-plus',
    provider: ModelProvider.DASHSCOPE,
    maxOutputTokens: 32768,
    contextWindow: 1000000,
    inputPrice: 0.4,
    outputPrice: 1.2,
    capabilities: {
      ...DASHSCOPE_DEFAULT_CAPABILITIES,
      supportsVision: false,
    },
    // Hybrid thinking: enable_thinking toggles it (off by default); thinking_budget caps its length.
    reasoning: { efforts: [], off: [], budget: true },
    source: { url: 'https://www.alibabacloud.com/help/en/model-studio/deep-thinking', verified: '2026-09-30' },
    openRouterOnly: false,
    deprecated: true,
  },
  {
    label: 'Qwen Turbo',
    id: 'qwen-turbo-latest',
    shortName: 'qwen-turbo-latest',
    openrouterFullName: 'qwen/qwen-turbo',
    provider: ModelProvider.DASHSCOPE,
    maxOutputTokens: 8192,
    contextWindow: 131072,
    inputPrice: 0.05,
    outputPrice: 0.5,
    capabilities: {
      ...DASHSCOPE_DEFAULT_CAPABILITIES,
      supportsVision: false,
    },
    // Hybrid thinking: enable_thinking toggles it (off by default); thinking_budget caps its length.
    reasoning: { efforts: [], off: [], budget: true },
    source: { url: 'https://www.alibabacloud.com/help/en/model-studio/deep-thinking', verified: '2026-09-30' },
    openRouterOnly: false,
    // "Qwen-Turbo will no longer be updated. We recommend switching to
    // Qwen-Flash." (model-studio/model-pricing)
    deprecated: true,
  },
];
