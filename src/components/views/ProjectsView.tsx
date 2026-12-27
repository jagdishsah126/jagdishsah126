"use client";

import React, { useState } from "react";
import { ProjectBody } from "../../types";
import ProjectsTab from "../tabs/ProjectsTab";
import ProjectModal from "../ui/ProjectModal";

export default function ProjectsView() {
  const [selectedProject, setSelectedProject] = useState<ProjectBody | null>(null);

  return (
    <>
      <ProjectsTab onSelectProject={setSelectedProject} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
