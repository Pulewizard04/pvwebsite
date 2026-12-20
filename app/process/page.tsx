import Navbar from "@/components/layout/Navbar";
import ProcessPage from "@/components/process/ProcessPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Process | Pule Visuals",
  description: "Explore the strategic, collaborative process Pule Visuals uses to move projects from discovery to launch and growth.",
};

export default function ProcessRoute() {
  return <>
    <Navbar />
    <ProcessPage />
  </>;
}
