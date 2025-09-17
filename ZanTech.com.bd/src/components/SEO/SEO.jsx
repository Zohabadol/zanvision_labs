"use client";
import Head from "next/head";
import React from "react";
const SEO = ({
  title = "Zan Vision Labs",
  description = "Zan Vision Labs is a leading technology company in Bangladesh, providing innovative solutions and services to businesses.",
  og_title = "Zan Vision Labs",
  og_description = "ZanVision Labs is a leading technology company in Bangladesh, providing innovative solutions and services to businesses.",
  og_image = "",
  canonical_tags = "/[...slug]",
  meta_robots = "index, follow",
}) => {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={og_title} />
      <meta property="og:description" content={og_description} />
      <meta property="og:image" content={og_image} />
      <meta name="robots" content={meta_robots} />
      <link rel="canonical" href={canonical_tags} />
    </Head>
  );
};

export default SEO;
