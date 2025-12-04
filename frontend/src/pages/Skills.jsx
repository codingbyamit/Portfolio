import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { skillIconMap, fallbackSkill } from "../utils/skillIconMap";

export default function Skills() {
    const [skills, setSkills] = useState([]);

    useEffect(() => {
        axiosClient
            .get("/resume")
            .then(({ data }) => setSkills(data.skills))
            .catch(console.error);
    }, []);

    return (
        <section className="py-20 bg-[#05080f] text-white relative">
            {/* Pattern background */}
            <div className="absolute inset-0 opacity-[0.06] bg-[url('/pattern.svg')]"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-20">
                <h2
                    className="text-4xl font-extrabold mb-10 tracking-wide"
                    data-aos="fade-up"
                >
                    Skills
                </h2>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {skills.map((skillName, i) => {
                        const mapped = skillIconMap[skillName] || fallbackSkill;
                        const Icon = mapped.icon;
                        const color = mapped.color;

                        return (
                            <div
                                key={i}
                                data-aos="fade-up"
                                className="
                                    group relative p-6 rounded-xl border border-white/10 
                                    bg-white/5 backdrop-blur-sm shadow-lg 
                                    hover:border-red-500 hover:shadow-red-500/30
                                    transform transition-all duration-300 
                                    hover:-translate-y-2 hover:scale-[1.04]
                                "
                            >
                                {/* Glow Animation */}
                                <div
                                    className="
                                    absolute inset-0 opacity-0 group-hover:opacity-20 
                                    bg-red-500 blur-2xl rounded-xl transition duration-300
                                "
                                ></div>

                                <div className="relative z-10 flex flex-col items-center gap-4">
                                    {/* COLORFUL ICON */}
                                    <div
                                        className="text-5xl drop-shadow-lg group-hover:scale-110 transition"
                                        style={{ color: color }}
                                    >
                                        <Icon />
                                    </div>

                                    <p className="text-lg font-semibold tracking-wide group-hover:text-red-400 transition">
                                        {skillName}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
