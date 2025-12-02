import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

export const ProjectsInfoPage = () => {
    const { id } = useParams();
    const project = projects.find(p => p.id === parseInt(id));

    if (!project) {
        return <p className="p-8 text-gray-100">Proyecto no encontrado</p>;
    }

    return (
        <div className="p-4 max-w-4xl mx-auto text-gray-100">
            <Link
                to="/projects"
                className="inline-block mb-6 font-semibold hover:underline text-teal-800"
            >
                ← Volver a proyectos
            </Link>

            <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Imagen */}
                <img
                    src={project.image}
                    alt={project.name}
                    className="w-full md:w-1/3 h-auto rounded-lg object-cover shadow-lg"
                />

                {/* Contenido */}
                <div className="flex-1 flex flex-col gap-4">
                    <h1 className="text-3xl font-bold text-teal-800">{project.name}</h1>
                    <p className="text-base md:text-lg text-gray-800">{project.longDescription}</p>

                    {/* Tecnologías */}
                    <div>
                        <h2 className="text-xl font-semibold mb-2 text-gray-500">Tecnologías</h2>
                        <div className="flex flex-wrap gap-2 ">
                            {project.technologies?.map((tech, index) => (
                                <span
                                    key={index}
                                    className="bg-gray-700 text-gray-100 px-3 py-1 rounded-full text-sm"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Características */}
                    <div>
                        <h2 className="text-xl font-semibold mb-2 text-gray-500">Características</h2>
                        <ul className="list-disc list-inside space-y-1 text-gray-800">
                            {project.features.map((feature, index) => (
                                <li key={index}>{feature}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Botones */}
                    <div className="flex gap-4 mt-4">
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            className="border border-gray-600 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-700 transition"
                        >
                            Ver demo
                        </a>

                        <a
                            href={project.gitHub}
                            target="_blank"
                            className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
                        >
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
