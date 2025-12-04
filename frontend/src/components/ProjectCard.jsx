import { FiExternalLink } from "react-icons/fi";

export default function ProjectCard({ project, onOpen }) {
    return (
        <div
            onClick={() => onOpen(project)}
            className="
                group relative p-6 rounded-xl bg-white/5 border border-white/10 
                backdrop-blur-md shadow-lg transition-all duration-300 
                hover:-translate-y-2 hover:border-red-500 hover:shadow-red-500/30
                overflow-hidden cursor-pointer
            "
        >
            {/* Glow */}
            <div className="absolute inset-0 bg-red-500 opacity-0 group-hover:opacity-10 blur-2xl transition duration-300"></div>

            <div className="relative z-10">
                <h3 className="text-xl font-semibold tracking-wide">
                    {project.title}
                </h3>

                <p className="text-gray-400 text-sm mt-3">{project.desc}</p>

                <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech?.map((t, i) => (
                        <span
                            key={i}
                            className="px-3 py-1 text-xs bg-white/10 border border-white/10 rounded-md"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                {/* {project.link && (
                    <p className="flex items-center gap-2 text-red-400 mt-4 text-sm">
                        Visit Project <FiExternalLink />
                    </p>
                )} */}
            </div>
        </div>
    );
}
