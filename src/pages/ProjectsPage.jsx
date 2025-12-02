import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data/projects";

export const ProjectsPage = () => {
    return (
        <div className="grid gap-8 p-8 bg-gray-900 text-gray-100 min-h-screen">
            {/* Título */}
            <div className="flex justify-center items-center w-full max-w-4xl mx-auto">
                <h1 className="text-[60px] font-bold">Proyectos</h1>
            </div>

            {/* Lista de proyectos */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {projects.map(project => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </div>
    );
};
