import Navbar from "@/components/layout/Navbar";
import JournalPage from "@/components/journal/JournalPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal | Pule Visuals",
  description: "Ideas, design thinking, creative process and practical lessons from Pule Visuals.",
};

export default function BlogPage() {
  return <>
    <Navbar />
    <JournalPage />
  </>;
}
