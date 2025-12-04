import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaUser, FaGraduationCap } from "react-icons/fa";
import Experience from "./Experience";

export default function About() {
    const [resume, setResume] = useState(null);

    useEffect(() => {
        axiosClient.get("/resume").then(({ data }) => setResume(data));
        AOS.init({ duration: 900, once: true });
    }, []);

    if (!resume)
        return (
            <div className="min-h-screen flex justify-center items-center text-gray-400">
                Loading...
            </div>
        );

    return (
        <div className="bg-[#05080f] text-white pt-32 pb-20 px-6 relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.06] bg-[url('/pattern.svg')] pointer-events-none"></div>

            <div className="max-w-6xl mx-auto relative z-20">
                {/* TITLE */}
                <h1
                    className="text-4xl font-extrabold tracking-wide mb-10 flex items-center gap-4"
                    data-aos="fade-up"
                >
                    <FaUser className="text-red-500 text-3xl" /> About Me
                </h1>

                {/* SUMMARY CARD */}
                <div
                    className="
                        p-8 bg-white/5 border border-white/10 rounded-2xl 
                        shadow-lg backdrop-blur-md 
                        hover:border-red-500 hover:shadow-red-500/20 
                        transition-all duration-300
                    "
                    data-aos="fade-up"
                >
                    <p className="text-gray-300 text-lg leading-relaxed">
                        {resume.summary}
                    </p>
                </div>

                {/* EXPERIENCE SECTION */}

                <Experience />

                {/* EDUCATION SECTION */}
                <h2
                    className="text-3xl font-bold mt-20 mb-6 tracking-wide flex items-center gap-3"
                    data-aos="fade-up"
                >
                    <FaGraduationCap className="text-red-500" /> Education
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                    {resume.education.map((ed, i) => (
                        <div
                            key={i}
                            className="
                                p-6 rounded-xl bg-white/5 border border-white/10 shadow-lg 
                                hover:border-red-500 hover:shadow-red-500/20
                                transition-all duration-300 hover:-translate-y-2
                            "
                            data-aos="fade-up"
                        >
                            <p className="text-xl font-semibold text-white">
                                {ed.degree}
                            </p>
                            <p className="text-gray-400 text-sm mt-1">
                                {ed.school}
                            </p>
                            <p className="text-gray-500">{ed.years}</p>
                            {ed.percentage && (
                                <p className="text-gray-300 mt-2 font-medium">
                                    Percentage: {ed.percentage}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
