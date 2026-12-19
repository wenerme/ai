import { createHash } from "node:crypto";
import type { OfficialFeedSource } from "./official-feeds";

// Topical selection on broad blogs only; a match is a lead, not an availability claim.
const aiTopics = /\b(?:AI|ML|LLMs?|machine learning|generative|foundation models?|models?|inference|reasoning|agents?|agentic|Gemini|Gemma|Vertex|TPUs?|GPUs?|Bedrock|SageMaker|SageMaker AI|Trainium|Inferentia|NeMo|Nemotron|NIM|vLLM|TensorRT|[Ll]ite[Rr][Tt]|accelerat\w*)\b/i;

type Registration = Pick<OfficialFeedSource, "url"> & Partial<Omit<OfficialFeedSource, "url">>;
const sources: readonly Registration[] = [
  { id: "openai-news", publisher: "OpenAI", url: "https://openai.com/news/rss.xml" },
  { id: "google-ai", publisher: "Google", url: "https://blog.google/technology/ai/rss/" },
  { id: "google-developers", publisher: "Google", url: "https://developers.googleblog.com/feeds/posts/default/", include: aiTopics },
  { id: "aws-whats-new", publisher: "AWS", url: "https://aws.amazon.com/about-aws/whats-new/recent/feed/", include: aiTopics },
  { id: "aws-ml-blog", publisher: "AWS", url: "https://aws.amazon.com/blogs/machine-learning/feed/" },
  {
    id: "google-cloud-gemini", publisher: "Google Cloud", kind: "atom",
    url: "https://cloud.google.com/feeds/gemini-enterprise-agent-platform-release-notes.xml",
    allowedOrigins: ["https://docs.cloud.google.com"],
    // Distinct dated release-log entries link to one page. Never collapse them into one URL.
    preserveFragment: /^(?:January|February|March|April|May|June|July|August|September|October|November|December)_\d{1,2}_\d{4}$/,
  },
  { id: "hugging-face-blog", publisher: "Hugging Face", url: "https://huggingface.co/blog/feed.xml" },
  { id: "nvidia-technical", publisher: "NVIDIA", url: "https://developer.nvidia.com/blog/feed/", include: aiTopics },
];

export const officialFeedSources: readonly OfficialFeedSource[] = sources.map((source) => {
  const { hostname } = new URL(source.url);
  const prefix = hostname.replace(/^www\./, "").replace(/[^a-z0-9-]/g, "-").slice(0, 54);
  return { ...source, publisher: source.publisher ?? prefix,
    id: source.id ?? `${prefix}-${createHash("sha256").update(source.url).digest("hex").slice(0, 10)}` };
});
