import aiAgents from "@/assets/service-ai-agents.jpg";
import analytics from "@/assets/service-analytics.jpg";
import batch from "@/assets/service-batch.jpg";
import cloud from "@/assets/service-cloud.jpg";
import etl from "@/assets/service-etl.jpg";
import stream from "@/assets/service-stream.jpg";

export const SERVICES = [
  { slug: "ai-data-agents", title: "AI Data Agents", short: "Autonomous agents that orchestrate your data workflows.", image: aiAgents,
    long: "Deploy intelligent AI agents that observe, reason, and act on your data — automating ingestion, quality checks, transformations, and downstream activation across your stack." },
  { slug: "analytics-ready-data", title: "Analytics-Ready Data", short: "Clean, modeled datasets ready for BI and ML.", image: analytics,
    long: "We build curated, governed data products — modeled, documented, and tested — so analysts and ML teams can trust every number and ship insights faster." },
  { slug: "batch-data-processing", title: "Batch Data Processing", short: "Reliable large-scale batch pipelines on the cloud.", image: batch,
    long: "Process terabytes on a schedule with cost-optimized Spark, Airflow, and cloud-native batch jobs — built for reliability, observability, and predictable SLAs." },
  { slug: "bring-your-own-cloud", title: "Bring Your Own Cloud", short: "Deploy in your AWS, Azure, or GCP account — your data stays put.", image: cloud,
    long: "Run our solutions inside your own cloud account. You keep full control of data, networking, and compliance while we operate the platform." },
  { slug: "etl-as-a-service", title: "ETL as a Service", short: "Managed ingestion, transformation, and delivery pipelines.", image: etl,
    long: "Connect any source to any destination with managed ETL — from CDC and APIs to warehouses, lakes, and reverse-ETL into your business tools." },
  { slug: "stream-data-processing", title: "Stream Data Processing", short: "Real-time streaming with sub-second latency.", image: stream,
    long: "Build event-driven pipelines on Kafka, Flink, and Spark Streaming for fraud detection, personalization, IoT, and operational analytics in real time." },
] as const;

export type ServiceSlug = (typeof SERVICES)[number]["slug"];
