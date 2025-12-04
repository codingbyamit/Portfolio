import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import ProjectCard from "../components/ProjectCard";
import AOS from "aos";
import "aos/dist/aos.css";
import { FiX, FiExternalLink, FiGithub } from "react-icons/fi";

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        axiosClient.get("/projects").then(({ data }) => setProjects(data));
        AOS.init({ duration: 900, once: true });
    }, []);

    const closePopup = () => setSelectedProject(null);

    return (
        <section className="bg-[#05080f] text-white pt-32 pb-20 px-6 relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.05] bg-[url('/pattern.svg')] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-20">
                <h1 className="text-4xl font-extrabold" data-aos="fade-up">
                    My Projects
                </h1>
                <p className="text-gray-400 mt-2" data-aos="fade-up">
                    Here are some of my featured works:
                </p>

                {/* PROJECT GRID */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
                    {projects.map((p, index) => (
                        <div
                            key={p.id}
                            data-aos="fade-up"
                            data-aos-delay={index * 120}
                        >
                            <ProjectCard
                                project={p}
                                onOpen={setSelectedProject}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* POPUP MODAL */}
            {selectedProject && (
                <div
                    className="
                    fixed inset-0 bg-black/70 backdrop-blur-md 
                    flex justify-center items-center z-50 animate-fadein
                "
                >
                    <div
                        className="
                        w-[90%] max-w-2xl bg-[#0d0f16] 
                        p-8 rounded-2xl border border-white/10 shadow-lg 
                        relative animate-popup
                    "
                    >
                        {/* Close Button */}
                        <button
                            onClick={closePopup}
                            className="absolute top-4 right-4 text-gray-300 text-2xl hover:text-white transition"
                        >
                            <FiX />
                        </button>

                        {/* TITLE */}
                        <h2 className="text-3xl font-bold">
                            {selectedProject.title}
                        </h2>

                        {/* DESCRIPTION */}
                        {selectedProject.desc && (
                            <p className="text-gray-400 mt-3">
                                {selectedProject.desc}
                            </p>
                        )}

                        {/* TECH STACK */}
                        {selectedProject.tech?.length > 0 && (
                            <>
                                <h3 className="text-lg font-semibold mt-6">
                                    Tech Stack
                                </h3>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {selectedProject.tech.map((t, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 text-xs bg-white/10 border border-white/10 rounded-md"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </>
                        )}

                        <div className="flex gap-10 items-center mt-4">
                            {/* LIVE LINK */}
                            {selectedProject.link && (
                                <a
                                    href={selectedProject.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className=" inline-flex items-center gap-2 text-red-400 hover:text-red-300 transition text-lg"
                                >
                                    Visit Project <FiExternalLink />
                                </a>
                            )}

                            {/* GITHUB LINK */}
                            {selectedProject.github && (
                                <a
                                    href={selectedProject.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition text-lg"
                                >
                                    View Code <FiGithub />
                                </a>
                            )}
                        </div>

                        {/* IMAGES PREVIEW (Optional - For future slider) */}
                        {selectedProject.images?.length > 0 && (
                            <div className="mt-6">
                                <h3 className="text-lg font-semibold mb-3">
                                    Preview
                                </h3>

                                <div className="grid grid-cols-2 gap-3">
                                    {selectedProject.images.map((img, i) => (
                                        <img
                                            key={i}
                                            src={img}
                                            alt="project preview"
                                            className="rounded-lg border border-white/10 object-cover"
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Animations */}
            <style>{`
                .animate-fadein {
                    animation: fadein .3s ease forwards;
                }
                @keyframes fadein {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                .animate-popup {
                    animation: popup .35s ease forwards;
                }
                @keyframes popup {
                    from { opacity: 0; transform: scale(.8); }
                    to { opacity: 1; transform: scale(1); }
                }
            `}</style>
        </section>
    );
}
