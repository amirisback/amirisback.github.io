import type { Metadata } from "next";
import { readContent } from "@/lib/content";
import { CmsDashboard } from "./cms-dashboard";

export const metadata: Metadata = {
  title: "CMS Dashboard — Muhammad Faisal Amir",
  robots: { index: false, follow: false },
};

export default async function CmsPage() {
  const initialContent = await readContent();

  return <CmsDashboard initialContent={initialContent} />;
}
