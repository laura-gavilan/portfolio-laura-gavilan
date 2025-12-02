import { Link, useNavigate } from "react-router-dom";

export const ProjectCard = ({ project }) => {
    const navigate = useNavigate();

    return (
        <div className="max-w-sm mx-auto w-full flex flex-col bg-gray-800 border border-gray-700 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="w-full h-36">
                <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="p-4 flex flex-col justify-between text-sm text-gray-100">
                <div>
                    <h2 className="font-bold text-lg text-teal-400 mb-1">{project.name}</h2>
                    <p className="mb-2 line-clamp-2">{project.description}</p>
                </div>

                <div className="flex gap-3 mt-4">
                    <Link
                        to={`/projects/${project.id}`}
                        className="border border-gray-600 px-3 py-1.5 rounded-md hover:bg-gray-700 transition"
                    >
                        Ver más...
                    </Link>

                    <a
                        href={project.gitHub}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gray-900 text-white px-3 py-1.5 rounded-md hover:bg-gray-700 transition"
                    >
                        GitHub
                    </a>
                </div>
            </div>
        </div>
    );
};
