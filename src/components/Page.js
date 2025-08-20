import React, { useState, useEffect, useRef } from "react";
import {
    FaJava, FaPhp, FaJs, FaReact, FaLaravel, FaNodeJs,
    FaGraduationCap, FaProjectDiagram, FaBriefcase,
    FaEnvelope, FaPhone, FaWhatsapp,
} from "react-icons/fa";
import { FaFacebook, FaInstagram,FaLinkedin, FaGithub } from "react-icons/fa";
import { SiSpringboot, SiMongodb, SiMysql } from "react-icons/si";

import Photography from "./Photography";

import Navbar from "./Navbar";
import Footer from "./Footer";

// Counter Component with Intersection Observer
function Counter({ target, label, icon: Icon }) {
    
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const counterRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (entry.isIntersecting && !hasAnimated) {
                    let start = 0;
                    const end = parseInt(target);
                    let duration = 2000;
                    let stepTime = 30;
                    let increment = Math.ceil((end / duration) * stepTime);

                    let timer = setInterval(() => {
                        start += increment;
                        if (start >= end) {
                            start = end;
                            clearInterval(timer);
                        }
                        setCount(start);
                    }, stepTime);

                    setHasAnimated(true);
                }
            },
            { threshold: 0.5 }
        );
        const currentElement = counterRef.current;
        if (currentElement) observer.observe(currentElement);
        return () => {
            if (currentElement) observer.unobserve(currentElement);
        };
    }, [target, hasAnimated]);

    return (
        <div ref={counterRef} className="text-center flex flex-col items-center">
            {Icon && <Icon className="text-5xl text-indigo-600 dark:text-indigo-400 mb-2" />}
            <h3 className="text-5xl font-bold text-indigo-600 dark:text-indigo-400">{count}+</h3>
            <p className="mt-2 text-lg">{label}</p>
        </div>
    );
}

function Page() {
const darkMode = true;

    return (
        <div className={darkMode ? "dark bg-gray-900 text-white" : "bg-white text-gray-900"}>
            {/* Navbar */}
            <Navbar />

            {/* Hero Section */}
            <section
                id="home"
                className="h-screen flex flex-col items-center justify-center  from-blue-500 to-indigo-600 text-white pt-16 text-center"
                style={{ backgroundImage: "url('/photos/bg.jpg')", backgroundSize: 'cover' }}
                data-aos="fade-up"
            >
                <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                <div className="relative z-10 flex flex-col items-center text-center">
                    <h1 className="text-5xl font-bold mb-4">Muthukumar A</h1>
                    <p className="text-xl mb-6">Web Developer</p>

                    <p className="text-lg mb-6 max-w-xl">
                        I am available for <span className="font-semibold">freelance projects</span>.
                        If you have an idea or project in mind, feel free to contact me!
                    </p>

                    <div className="flex gap-4">
                        <a
                            href="https://wa.me/919894732370"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg font-semibold shadow hover:bg-green-600 hover:scale-105 transform transition"
                        >
                            <FaWhatsapp className="text-2xl" /> Chat on WhatsApp
                        </a>
                    </div>
                </div>


            </section>


            {/* Counter Section */}
            <section className="py-16 px-6 bg-gray-100 dark:bg-gray-800" data-aos="zoom-in">
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 text-center">
                    <Counter target="2" label="Years of Experience" icon={FaBriefcase} />
                    <Counter target="10" label="Projects Completed" icon={FaProjectDiagram} />
                </div>
            </section>

            {/* About */}
            <section
                id="about"
                className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center"
                data-aos="fade-up"
            >
                {/* Left Side - About Me */}
                <div>
                    <h2 className="text-3xl font-semibold mb-4 flex items-center gap-2" data-aos="fade-up">
                        <FaGraduationCap /> About Me
                    </h2>
                    <p className="text-lg leading-relaxed" data-aos="fade-up">
                        I am a passionate Web Developer with experience in full-stack
                        development using React.js, Laravel, and Spring Boot. I enjoy
                        creating modern, scalable, and user-friendly web solutions.
                    </p>
                </div>

                {/* Right Side - Photography Card */}
                <div
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center"
                    data-aos="fade-up"
                >
                    <img
                        src="/photos/me.jpeg"
                        alt="Muthukumar Photography"
                        className="w-40 h-40 mx-auto rounded-full object-cover mb-4 border-4 border-indigo-600" data-aos="fade-up"
                    />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2" data-aos="fade-up">
                        📸 Photography
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4" data-aos="fade-up">
                        Apart from coding, I love capturing moments. I enjoy shooting
                        nature, streets, and candid portraits.
                    </p>
                    <a
                        href="#photography"
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition" data-aos="fade-up"
                    >
                        See My Photographs
                    </a>
                </div>
            </section>


            {/* Experience */}
            <section
                id="experience"
                className="py-16 px-6 bg-gray-100 dark:bg-gray-800 text-center"
                data-aos="fade-up"
            >
                <h2 className="text-4xl font-extrabold mb-12 text-indigo-600 dark:text-indigo-400">
                    <FaBriefcase className="inline mr-2" /> Experience
                </h2>

                {/* Grid Layout */}
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8" data-aos="fade-up">
                    <div
                        className="p-6 rounded-lg bg-white dark:bg-gray-700 shadow"
                        data-aos="fade-up"
                    >
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Trice Technologies

                        </h3>
                        <h5><span className="text-gray-600 dark:text-gray-300">PHP Developer</span></h5>
                        <p className="text-sm text-gray-500 dark:text-gray-300">
                            Mar 2024 - Current | Palakkad
                        </p>
                    </div>

                    <div
                        className="p-6 rounded-lg bg-white dark:bg-gray-700 shadow"
                        data-aos="fade-up"
                    >
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Prajaahita Foundation

                        </h3>
                        <h5><span className="text-gray-600 dark:text-gray-300">IT Executive</span></h5>
                        <p className="text-sm text-gray-500 dark:text-gray-300">
                            May 2023 - Feb 2024 | Ottapalam
                        </p>
                    </div>

                    <div
                        className="p-6 rounded-lg bg-white dark:bg-gray-700 shadow"
                        data-aos="fade-up"
                    >
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Vedhanthi Technologies

                        </h3>
                        <h5><span className="text-gray-600 dark:text-gray-300">
                            Junior Software Engineer
                        </span></h5>
                        <p className="text-sm text-gray-500 dark:text-gray-300">
                            Sep 2022 - Apr 2023 | Coimbatore
                        </p>
                    </div>
                </div>
            </section>


            {/* Skills */}
            <section id="skills" className="py-16 px-6 bg-white dark:bg-gray-900" data-aos="fade-up">
                <h2 className="text-3xl font-semibold mb-6 text-center">Skills</h2>
                <div className="grid md:grid-cols-3 gap-10">
                    <div className="p-6 rounded-lg shadow bg-gray-100 dark:bg-gray-700" data-aos="fade-up">
                        <h3 className="text-xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">Languages</h3>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2"><FaJava /> Java</li>
                            <li className="flex items-center gap-2"><FaPhp /> PHP</li>
                            <li className="flex items-center gap-2"><FaJs /> JavaScript</li>
                        </ul>
                    </div>
                    <div className="p-6 rounded-lg shadow bg-gray-100 dark:bg-gray-700" data-aos="fade-up">
                        <h3 className="text-xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">Frameworks</h3>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2"><FaReact /> React.js</li>
                            <li className="flex items-center gap-2"><FaLaravel /> Laravel</li>
                            <li className="flex items-center gap-2"><SiSpringboot /> Spring Boot</li>
                            <li className="flex items-center gap-2"><FaNodeJs /> Node.js</li>
                        </ul>
                    </div>
                    <div className="p-6 rounded-lg shadow bg-gray-100 dark:bg-gray-700" data-aos="fade-up">
                        <h3 className="text-xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">Databases</h3>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2"><SiMysql /> MySQL</li>
                            <li className="flex items-center gap-2"><SiMongodb /> MongoDB</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Projects */}
            <section id="projects" className="py-16 px-6 max-w-4xl mx-auto">
                <h2 className="text-3xl font-semibold mb-6 flex items-center gap-2"><FaProjectDiagram /> Projects</h2>
                <div className="space-y-6">
                    <div className="p-6 rounded-lg shadow bg-gray-100 dark:bg-gray-700" data-aos="fade-up" >
                        <h3 className="text-xl font-bold">Tamarind Tree School</h3>
                        <p className="opacity-70">Informational website for tuition center (social work initiative).</p>
                        <a href="https://schooltamarindtree.netlify.app" target="_blank" rel="noreferrer" className="text-indigo-400">View Project</a>
                    </div>

                </div>
            </section>

            <Photography />

            {/* Contact */}
            <section
                id="contact"
                className="py-16 px-6 bg-gray-900 text-white text-center"
                data-aos="fade-up"
            >
                <div className="space-y-4">
                    {/* Email */}
                    <p className="flex justify-center items-center gap-2">
                        <FaEnvelope />
                        <a
                            href="mailto:muthukumara9401@gmail.com"
                            className="underline hover:text-indigo-400"
                        >
                            muthukumara9401@gmail.com
                        </a>
                    </p>

                    {/* Phone */}
                    <p className="flex justify-center items-center gap-2">
                        <FaPhone /> 9894732370
                    </p>

                    {/* Social Links */}
                    <div className="flex justify-center gap-6 mt-6">
                        <a
                            href="https://www.facebook.com/sakthi.muthukumaran"
                            target="_blank"
                            rel="noreferrer"
                            className="text-2xl hover:text-indigo-400 transition"
                        >
                            <FaFacebook />
                        </a>
                        <a
                            href="https://www.instagram.com/muthu_hazel_eyes?igsh=MzFud3lzNmV1bnkx"
                            target="_blank"
                            rel="noreferrer"
                            className="text-2xl hover:text-pink-400 transition"
                        >
                            <FaInstagram />
                        </a>
                        <a
      href="https://www.linkedin.com/in/muthukumar-a-52106417a/"
      target="_blank"
      rel="noreferrer"
      className="text-2xl hover:text-blue-600 transition"
    >
      <FaLinkedin />
    </a>
    <a
      href="https://github.com/muthukumar-AM"
      target="_blank"
      rel="noreferrer"
      className="text-2xl hover:text-gray-800 transition"
    >
      <FaGithub />
    </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Page;
