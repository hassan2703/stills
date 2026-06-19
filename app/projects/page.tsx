import type { Metadata } from "next";
import ProjectsGallery from "@/components/ProjectsGallery";

export const metadata: Metadata = {
  title: "Projects",
  description: "Hassan Badawy — series and bodies of photographic work.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-intro">
        <h1>Projects</h1>
        <p>Series and bodies of work. Click an album to view its frames.</p>
      </section>
      <ProjectsGallery />
    </>
  );
}
