import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function Contact() {
    useEffect(() => {
        AOS.init({ duration: 900, once: true });
    }, []);

    return (
        <section className="bg-[#05080f] text-white pt-32 pb-20 px-6">
            <div className="max-w-6xl mx-auto" data-aos="fade-up">
                <h1 className="text-4xl font-extrabold">Contact</h1>
                <p className="text-gray-400 mt-2">
                    Let's build something together.
                </p>

                <form className="mt-10 grid gap-6 max-w-xl">
                    <input
                        className="px-4 py-3 bg-white/10 border border-white/20 rounded-md"
                        placeholder="Your Name"
                    />
                    <input
                        className="px-4 py-3 bg-white/10 border border-white/20 rounded-md"
                        placeholder="Your Email"
                    />
                    <textarea
                        rows="5"
                        className="px-4 py-3 bg-white/10 border border-white/20 rounded-md"
                        placeholder="Your Message"
                    ></textarea>

                    <button className="px-6 py-3 bg-red-600 hover:bg-red-700 transition font-semibold rounded-md w-fit">
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
}
