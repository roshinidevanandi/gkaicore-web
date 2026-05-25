import React from "react";
import { Link } from "@tanstack/react-router";

export default function BatchDataPipelines() {
  return (
    <section className="w-full bg-[#071126] px-4 py-14 sm:px-6 lg:px-12 xl:px-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        
        {/* LEFT IMAGE */}
        <div className="relative overflow-hidden rounded-[28px] min-h-[300px] sm:min-h-[420px] lg:min-h-[500px]">
          <img
            src="/servicesImgs/Batch-Data.jpeg"
            alt="Batch Data Pipelines"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />

          {/* Glow Effect */}
          <div className="absolute inset-0 rounded-[28px] bg-cyan-500/10 blur-3xl" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col justify-center lg:max-w-[560px]">
          
          <p className="mb-5 text-[13px] leading-6 text-[#7D8FB3] sm:text-[14px] sm:leading-7 md:text-[15px] lg:text-[16px]">
            At GK AI Core, we design and manage batch data pipelines that
            process massive datasets with unmatched reliability, efficiency,
            and scalability. Batch processing allows your organization to
            collect, clean, and analyze data in scheduled intervals —
            making it ideal for business reporting, analytics, and data
            warehousing.
          </p>

          <p className="mb-8 text-[13px] leading-6 text-[#7D8FB3] sm:text-[14px] sm:leading-7 md:text-[15px] lg:text-[16px]">
            Our engineers build cloud-native batch pipelines using
            technologies like Apache Spark, AWS Glue, Databricks, and
            Airflow, ensuring cost-effective, high-performance processing
            aligned with your business cadence. Whether you need to handle
            terabytes of historical data or automate nightly
            transformations, we make sure your data is always accurate,
            optimized, and analytics-ready.
          </p>

          {/* BUTTON */}
          <div>
            <Link to="/contact">
              <button className="group relative overflow-hidden rounded-full border border-cyan-400 px-7 py-3 text-sm font-semibold text-white transition-all duration-300 cursor-pointer hover:scale-105 hover:bg-cyan-500 sm:px-8 sm:py-4 sm:text-base">
                
                <span className="relative z-10">
                  Get A Quote Now
                </span>

                <div className="absolute inset-0 -translate-x-full bg-cyan-400 transition-transform duration-500 group-hover:translate-x-0" />
              </button>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}