import type { Metadata } from "next";

const SITE_URL = "https://boltekenterprise.com.np";

interface ToolMetadataInput {
  title: string;
  description: string;
  path: string;
}

export function createToolMetadata({ title, description, path }: ToolMetadataInput): Metadata {
  const url = new URL(path, SITE_URL).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: "BolteK Enterprise Pvt. Ltd.",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
