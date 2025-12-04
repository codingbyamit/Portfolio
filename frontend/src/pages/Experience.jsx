import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaBriefcase, FaBuilding } from "react-icons/fa";

export default function Experience() {
    const [experience, setExperience] = useState([]);

    useEffect(() => {
        axiosClient
            .get("/resume")
            .then(({ data }) => setExperience(data.experience || []))
            .catch(console.error);

        AOS.init({ duration: 900, once: true });
    }, []);

    if (!experience.length) {
        return (
            <div className="text-gray-400 py-10 text-center">
                No Experience Available
            </div>
        );
    }

    return (
        <section className="py-20 bg-[#05080f] text-white relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.06] bg-[url('/pattern.svg')] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-20">
                {/* Heading */}

                <h2
                    className="text-3xl font-bold mt-20 mb-6 tracking-wide flex items-center gap-3"
                    data-aos="fade-up"
                >
                    <FaBriefcase className="text-red-500" /> Experience
                </h2>

                {/* TIMELINE CONTAINER */}
                <div className="relative pl-10 md:pl-14">
                    {/* Vertical Red Line */}
                    <div className="absolute top-0 bottom-0 left-4 md:left-5 w-[3px] bg-red-600/40 rounded-full"></div>

                    {experience.map((exp, i) => (
                        <div
                            key={i}
                            data-aos="fade-up"
                            data-aos-delay={i * 150}
                            className="relative mb-12"
                        >
                            {/* Timeline Red Node */}
                            <div
                                className="
                                    absolute -left-[10px] md:-left-[12px]
                                    w-5 h-5 md:w-6 md:h-6 
                                    bg-red-600 border-4 border-[#05080f]
                                    rounded-full 
                                    shadow-[0_0_12px_#ef4444]
                                "
                            ></div>

                            {/* Card */}
                            <div
                                className="
                                    ml-8 md:ml-12 p-8 rounded-xl 
                                    bg-white/5 border border-white/10 
                                    shadow-lg backdrop-blur-sm
                                    hover:border-red-500 hover:shadow-red-500/30
                                    transition-all duration-300
                                    hover:-translate-y-2
                                "
                            >
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-600/20 border border-red-600/40">
                                        <FaBuilding className="text-red-400 text-xl" />
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-semibold">
                                            {exp.company}
                                        </h3>
                                        <p className="text-gray-400 text-sm">
                                            {exp.role} — {exp.from}
                                        </p>
                                    </div>
                                </div>

                                <ul className="list-disc ml-8 text-gray-300 space-y-2 text-sm">
                                    {exp.highlights.map((h, idx) => (
                                        <li key={idx}>{h}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
