import React, { useEffect } from 'react'
import { m, useAnimation } from "framer-motion"
import Container from '../src/components/structure/container';
import Section from "../src/components/structure/section"
import { useInView } from 'react-intersection-observer'
import css from '../assets/styles/scss/sections/projects/featured.module.scss'
import about from '../assets/styles/scss/sections/index/about.module.scss';
import cN from "classnames"
import Badges from "../src/components/utils/badge.list"
import { AiFillApi, AiFillGithub, AiFillHtml5, AiFillDatabase } from 'react-icons/ai'
import { FaCss3Alt } from "react-icons/fa";
import { SiMysql, SiPython, SiNextdotjs, SiReact, SiMagento, SiPwa } from "react-icons/si"
import { TbAugmentedReality } from "react-icons/tb";

const container = {
    hidden: {
        transition: {
            delayChildren: 0.125,
            staggerChildren: 0.0625
        }
    },
    visible: {
        transition: {
            delayChildren: 0.125,
            staggerChildren: 0.25,
        }
    },
    rest: {
        transition: {
            delayChildren: 0,
            staggerChildren: 0,
        }
    },
    hover: {
        transition: {
            delayChildren: 0,
            staggerChildren: 0,
        }
    }
}

const sharedCodilarSkills = [
    { "key": "javascript", "name": "Javascript", "type": "devicon" },
    { "key": "html", "name": "HTML", "type": "devicon", icon: AiFillHtml5 },
    { "key": "css", "name": "CSS", "type": "devicon", icon: FaCss3Alt },
    { "key": "git", "name": "Git", "type": "devicon" },
    { "name": "Github", icon: AiFillGithub },
    { "key": "linux", "name": "Linux", "type": "devicon" },
    { "key": "jira", "name": "Jira", "type": "devicon" },
    { "name": "Millennium", "type": "devicon", icon: AiFillApi },
    { "name": "Next.js", "type": "devicon", icon: SiNextdotjs },
    { "name": "React", "type": "devicon", icon: SiReact },
    { "name": "Adobe Commerce", "type": "devicon", icon: SiMagento },
    { "name": "React Native", "type": "devicon", icon: SiReact },
    { "name": "PWA", "type": "devicon", icon: SiPwa },
    { "name": "AR", "type": "devicon", icon: TbAugmentedReality, color: "white" },
]

export default function Experience() {
    const controls = useAnimation();
    const { ref, inView } = useInView({
        "threshold": 0.25,
        "triggerOnce": false
    })

    useEffect(() => {
        if (inView) { controls.start("visible") }
        if (!inView) { controls.start("hidden") }
    }, [controls, inView])

    return (
        <Section classProp={about.section}>
            <Container spacing={['verticalXXLrg']}>
                <Container spacing={['verticalLrg']} classProp={about.experienceContainer}>
                    <m.section
                        key="acs"
                        className={css.project}
                        ref={ref}
                        variants={container}
                        initial={["rest", "hidden"]}
                        whileHover="hover"
                        animate={controls}>
                        <div className={css.experience}>
                            <div className={css.projectHeader}>
                                <div className={css.header}>
                                    <h3 className="highlight">Senior Software Engineer</h3><span className={css.privateOr}>April 2026 – Present</span>
                                </div>
                                <div className={cN(css.description)}>
                                    <p><strong>ACS | Bengaluru, India</strong></p>
                                </div>
                                <div className={css.stackContainer}>
                                    <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 ml-2 md:ml-8">
                                        <li>Contributing to EY Bengaluru, Microsoft POC, and Mazda projects, developing and maintaining AEM-based eCommerce frontend applications using AEM Assets, Adobe Commerce Cloud Services (ACCS), and Magento Admin.</li>
                                        <li>Maintaining production applications by investigating complex frontend issues, debugging defects, and implementing corrective fixes while ensuring application stability.</li>
                                        <li>Identifying and resolving issues in AEM eCommerce boilerplate implementations, including filtering, faceting, filter rendering, frontend state management, and backend service integration.</li>
                                        <li>Collaborating with AEM and backend developers to troubleshoot integration issues, resolve defects, and deliver reliable frontend solutions.</li>
                                        <li>Contributing to CI/CD activities, including pipeline configuration, triggering and monitoring deployments, and troubleshooting deployment failures.</li>
                                        <li>Participating in Agile/Scrum ceremonies, technical discussions, and collaborative problem-solving to support sprint planning and timely delivery.</li>
                                    </ul>
                                </div>
                                <Badges list={[
                                    ...sharedCodilarSkills,
                                    { "name": "AEM" },
                                    { "name": "AEM Assets" },
                                    { "name": "ACCS" },
                                    { "name": "Magento Admin" },
                                ]} block="stack" fullContainer={false} color={false} />
                            </div>
                        </div>
                    </m.section>

                    <m.section
                        key="codilar"
                        className={css.project}
                        ref={ref}
                        variants={container}
                        initial={["rest", "hidden"]}
                        whileHover="hover"
                        animate={controls}>
                        <div className={css.experience}>
                            <div className={css.projectHeader}>
                                <div className={css.header}>
                                    <h3 className="highlight">Senior Software Engineer</h3><span className={css.privateOr}>March 2024 – April 2026</span>
                                </div>
                                <div className={cN(css.description)}>
                                    <p><strong>Codilar Technologies | Bengaluru, India</strong></p>
                                </div>
                                <div className={css.stackContainer}>
                                    <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 ml-2 md:ml-8">
                                        <li><strong>Lulu Hypermarket:</strong> Visited Lulu’s Dubai office and collaborated with the local team, explaining application architecture, project structure, technical implementation, and business workflows.</li>
                                        <li>Developed scalable eCommerce frontend functionality, including product listing pages (PLP), lazy loading, infinite scrolling, store-specific dynamic banners, and reusable UI components.</li>
                                        <li>Contributed to checkout functionality and Tabby and Tamara payment gateway integrations, quick commerce features, and cookie-based user workflows.</li>
                                        <li>Investigated and resolved application defects, performed production bug fixing and maintenance, and enhanced existing functionality while ensuring stability and minimizing regressions.</li>
                                        <li>Implemented SEO enhancements and responsive UI, and optimized frontend performance using Lighthouse analysis.</li>
                                        <li><strong>Southsmoke:</strong> Developed Adobe Commerce (Magento) storefronts with Pylot, a proprietary Next.js framework; implemented SSR, Google Analytics, and customized checkout workflows.</li>
                                        <li>Developed Custom Kit UI for product personalization and a dynamic coupon progress bar, optimized mini-cart recommendations, and resolved PLP, PDP, and mobile UI/UX issues.</li>
                                        <li><strong>Veppy:</strong> Implemented Redux state management and Multi Label functionality for product cards.</li>
                                        <li>Worked on the PowerListing search plugin with Elasticsearch, GraphQL, and Adobe Commerce indexing; standardized data fetching, converted GraphQL requests from POST to GET, and optimized PLP queries with query hashing and browser caching.</li>
                                    </ul>
                                </div>
                                <Badges list={[
                                    ...sharedCodilarSkills,
                                    { "name": "Magento" },
                                    { "name": "Pylot" },
                                    { "name": "Redux" },
                                    { "name": "Elasticsearch" },
                                    { "name": "GraphQL" },
                                    { "name": "Lighthouse" },
                                ]} block="stack" fullContainer={false} color={false} />
                            </div>
                        </div>
                    </m.section>

                    <m.section
                        key="oracle"
                        className={css.project}
                        ref={ref}
                        variants={container}
                        initial={["rest", "hidden"]}
                        whileHover="hover"
                        animate={controls}>
                        <div className={css.experience}>
                            <div className={css.projectHeader}>
                                <div className={css.header}>
                                    <h3 className="highlight">Software Engineer</h3><span className={css.privateOr}>August 2021 – March 2024</span>
                                </div>
                                <div className={cN(css.description)}>
                                    <p><strong>Oracle Cerner | Bengaluru, India</strong></p>
                                </div>
                                <div className={css.stackContainer}>
                                    <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 ml-2 md:ml-8">
                                        <li>Developed a dynamic web application for performance analysis using JavaScript and modern frontend development techniques.</li>
                                        <li>Implemented application state management using Redux and Context API to support predictable data flow across UI components.</li>
                                        <li>Integrated external APIs to retrieve, process, and display application data, contributing to frontend functionality and data integration.</li>
                                        <li>Used Babel and modern JavaScript tooling; contributed to application deployment, debugging, and functionality improvements.</li>
                                        <li>Participated in a React Native workshop covering cross-platform mobile development and application upgrade workflows, and developed a basic native app as a hands-on learning experience.</li>
                                    </ul>
                                </div>
                                <Badges list={[
                                    { "key": "javascript", "name": "Javascript", "type": "devicon" },
                                    { "key": "html", "name": "HTML", "type": "devicon", icon: AiFillHtml5 },
                                    { "key": "css", "name": "CSS", "type": "devicon", icon: FaCss3Alt },
                                    { "key": "git", "name": "Git", "type": "devicon" },
                                    { "name": "Github", icon: AiFillGithub },
                                    { "key": "linux", "name": "Linux", "type": "devicon" },
                                    { "key": "python", "name": "Python", icon: SiPython },
                                    { "key": "jira", "name": "Jira", "type": "devicon" },
                                    { "name": "Millennium", "type": "devicon", icon: AiFillApi }
                                ]} block="stack" fullContainer={false} color={false} />
                            </div>
                        </div>
                    </m.section>

                    <m.section
                        key="dell"
                        className={css.project}
                        ref={ref}
                        variants={container}
                        initial={["rest", "hidden"]}
                        whileHover="hover"
                        animate={controls}>
                        <div className={css.experience}>
                            <div className={css.projectHeader}>
                                <div className={css.header}>
                                    <h3 className="highlight">Graduate Intern</h3><span className={css.privateOr}>July 2020 – July 2021</span>
                                </div>
                                <div className={cN(css.description)}>
                                    <p><strong>Dell EMC | Bengaluru, India</strong></p>
                                </div>
                                <div className={css.stackContainer}>
                                    <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 ml-2 md:ml-8">
                                        <li>Developed web application UI functionality using JavaScript, HTML, and CSS, including navigation menus, banners, and cart-related components.</li>
                                        <li>Worked with React routing, component lifecycle concepts, and dynamic rendering to develop interactive user interfaces.</li>
                                        <li>Gained foundational exposure to Python and machine learning algorithms.</li>
                                    </ul>
                                </div>
                                <Badges list={[
                                    { "key": "javascript", "name": "Javascript", "type": "devicon" },
                                    { "key": "html", "name": "HTML", "type": "devicon", icon: AiFillHtml5 },
                                    { "key": "css", "name": "CSS", "type": "devicon", icon: FaCss3Alt },
                                    { "key": "git", "name": "Git", "type": "devicon" },
                                    { "name": "Github", icon: AiFillGithub },
                                    { "name": "PwoerMax", icon: AiFillDatabase }
                                ]} block="stack" fullContainer={false} color={false} />
                            </div>
                        </div>
                    </m.section>

                    <m.section
                        key="for-ur-service"
                        className={css.project}
                        ref={ref}
                        variants={container}
                        initial={["rest", "hidden"]}
                        whileHover="hover"
                        animate={controls}>
                        <div className={css.experience}>
                            <div className={css.projectHeader}>
                                <div className={css.header}>
                                    <h3 className="highlight">Software Engineer Intern</h3>
                                </div>
                                <div className={cN(css.description)}>
                                    <p><strong>For Ur Service | Mysuru, India</strong></p>
                                </div>
                                <div className={css.stackContainer}>
                                    Learnt about DOM &amp; Web structure. Worked on modules using CSS and HTML and developed foundational skills in data analysis, Power BI, data extraction and transformation. Learnt Python and built applications with tkinter and MySQL, and created a portfolio using CSS and HTML.
                                </div>
                                <Badges list={[
                                    { "key": "javascript", "name": "Javascript", "type": "devicon" },
                                    { "key": "html", "name": "HTML", "type": "devicon", icon: AiFillHtml5 },
                                    { "key": "css", "name": "CSS", "type": "devicon", icon: FaCss3Alt },
                                    { "key": "git", "name": "MySQL", icon: SiMysql },
                                    { "name": "Github", icon: AiFillGithub },
                                ]} block="stack" fullContainer={false} color={false} />
                            </div>
                        </div>
                    </m.section>
                </Container>
            </Container>
        </Section>
    );
}
