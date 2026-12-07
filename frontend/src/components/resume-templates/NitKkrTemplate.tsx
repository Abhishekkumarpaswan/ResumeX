import { ResumeContent, DEFAULT_SECTION_ORDER } from "./types"

function NitSectionHeader({ title }: { title: string }) {
    return (
        <div className="mt-4 mb-2">
            <h2 className="text-[15px] font-bold text-gray-900 leading-tight">{title}</h2>
            <div className="border-t border-gray-800 mt-0.5" />
        </div>
    )
}

function normalizeUrl(url: string): string {
    return url.startsWith("http") ? url : `https://${url}`
}

export default function NitKkrTemplate({
    content,
    sectionOrder = DEFAULT_SECTION_ORDER,
}: {
    content: ResumeContent
    sectionOrder?: string[]
}) {
    const hasSkills =
        content.skills.technical.length > 0 ||
        content.skills.frameworks.length > 0 ||
        content.skills.concepts.length > 0 ||
        content.skills.soft.length > 0

    const primaryEdu = content.education[0]

    const renderSection = (sectionId: string) => {
        switch (sectionId) {
            case "personal":
                return content.personal.summary ? (
                    <div key="personal">
                        <NitSectionHeader title="Summary" />
                        <p className="text-[12.5px] text-gray-900 leading-relaxed text-justify">
                            {content.personal.summary}
                        </p>
                    </div>
                ) : null

            case "skills":
                return hasSkills ? (
                    <div key="skills">
                        <NitSectionHeader title="Technical Skills" />
                        <ul className="list-disc ml-5 text-[12.5px] text-gray-900 space-y-1 leading-snug">
                            {content.skills.technical.length > 0 && (
                                <li>
                                    <span className="font-bold">Languages &amp; Technical:</span>{" "}
                                    {content.skills.technical.join(", ")}
                                </li>
                            )}
                            {content.skills.frameworks.length > 0 && (
                                <li>
                                    <span className="font-bold">Frameworks &amp; Tools:</span>{" "}
                                    {content.skills.frameworks.join(", ")}
                                </li>
                            )}
                            {content.skills.concepts.length > 0 && (
                                <li>
                                    <span className="font-bold">Core CS &amp; Concepts:</span>{" "}
                                    {content.skills.concepts.join(", ")}
                                </li>
                            )}
                            {content.skills.soft.length > 0 && (
                                <li>
                                    <span className="font-bold">Soft Skills &amp; Other:</span>{" "}
                                    {content.skills.soft.join(", ")}
                                </li>
                            )}
                        </ul>
                    </div>
                ) : null

            case "education":
                return content.education.length > 0 ? (
                    <div key="education">
                        <NitSectionHeader title="Education" />
                        <div className="space-y-2">
                            {content.education.map((edu, i) => (
                                <div key={i} className="text-[12.5px] leading-snug">
                                    <div className="flex justify-between items-baseline">
                                        <span className="font-bold text-gray-900">{edu.school}</span>
                                        <span className="text-gray-800">
                                            {edu.startYear}
                                            {edu.endYear ? ` – ${edu.endYear}` : ""}
                                        </span>
                                    </div>
                                    <div className="italic text-gray-800">
                                        {edu.degree}
                                        {edu.field ? ` — ${edu.field}` : ""}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : null

            case "projects":
                return content.projects.length > 0 ? (
                    <div key="projects">
                        <NitSectionHeader title="Projects" />
                        <div className="space-y-2.5">
                            {content.projects.map((project, i) => (
                                <div key={i} className="text-[12.5px] leading-snug">
                                    <div className="flex justify-between items-baseline gap-2">
                                        <span className="font-bold text-gray-900">{project.title}</span>
                                        {project.link && (
                                            <a
                                                href={normalizeUrl(project.link)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-700 hover:underline shrink-0"
                                            >
                                                {project.link.toLowerCase().includes("github") ? "GitHub" : "Live"}
                                            </a>
                                        )}
                                    </div>
                                    {project.technologies && (
                                        <div className="italic text-gray-800 mb-0.5">{project.technologies}</div>
                                    )}
                                    {project.description && (
                                        <ul className="ml-3 text-gray-900 space-y-0.5">
                                            {project.description
                                                .split("\n")
                                                .filter(Boolean)
                                                .map((line, j) => (
                                                    <li key={j} className="flex gap-1.5">
                                                        <span>−</span>
                                                        <span>{line.replace(/^[-•−]\s*/, "")}</span>
                                                    </li>
                                                ))}
                                        </ul>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ) : null

            case "experience":
                return content.experience.length > 0 ? (
                    <div key="experience">
                        <NitSectionHeader title="Experience" />
                        <div className="space-y-2.5">
                            {content.experience.map((exp, i) => (
                                <div key={i} className="text-[12.5px] leading-snug">
                                    <div className="flex justify-between items-baseline">
                                        <span className="font-bold text-gray-900">
                                            {exp.role}
                                            {exp.company ? `, ${exp.company}` : ""}
                                        </span>
                                        <span className="text-gray-800">
                                            {exp.startDate}
                                            {exp.endDate ? ` – ${exp.endDate}` : ""}
                                        </span>
                                    </div>
                                    {exp.description && (
                                        <ul className="ml-3 text-gray-900 space-y-0.5 mt-0.5">
                                            {exp.description
                                                .split("\n")
                                                .filter(Boolean)
                                                .map((line, j) => (
                                                    <li key={j} className="flex gap-1.5">
                                                        <span>−</span>
                                                        <span>{line.replace(/^[-•−]\s*/, "")}</span>
                                                    </li>
                                                ))}
                                        </ul>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ) : null

            case "certifications":
                return content.certifications.length > 0 ? (
                    <div key="certifications">
                        <NitSectionHeader title="Certifications" />
                        <ul className="list-disc ml-5 text-[12.5px] text-gray-900 space-y-1 leading-snug">
                            {content.certifications.map((cert, i) => (
                                <li key={i}>
                                    <span className="font-bold">{cert.name}</span>
                                    {cert.issuer ? ` — ${cert.issuer}` : ""}
                                    {cert.date ? ` (${cert.date})` : ""}
                                    {cert.link && (
                                        <>
                                            {" "}
                                            <a
                                                href={normalizeUrl(cert.link)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-700 hover:underline"
                                            >
                                                [Link]
                                            </a>
                                        </>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : null

            case "extracurricular":
                return content.extracurricular.length > 0 ? (
                    <div key="extracurricular">
                        <NitSectionHeader title="Positions of Responsibility &amp; Achievements" />
                        <div className="space-y-2">
                            {content.extracurricular.map((item, i) => (
                                <div key={i} className="text-[12.5px] leading-snug">
                                    <div className="flex justify-between items-baseline">
                                        <span className="font-bold text-gray-900">
                                            {item.title}
                                            {item.organization ? `, ${item.organization}` : ""}
                                        </span>
                                        {item.date && <span className="text-gray-800">{item.date}</span>}
                                    </div>
                                    {item.description && (
                                        <p className="text-gray-900 mt-0.5">{item.description}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ) : null

            default:
                return null
        }
    }

    return (
        <div
            className="bg-white text-gray-900 p-9"
            style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
        >
            {/* NIT Kurukshetra Official Header */}
            <div className="flex items-start justify-between gap-4 pb-2">
                <div className="flex items-start gap-3.5">
                    <img
                        src="/nitkkr-logo.jpg"
                        alt="NIT Kurukshetra"
                        className="w-20 h-20 object-contain shrink-0"
                    />
                    <div className="leading-snug">
                        <h1 className="text-[22px] font-bold text-gray-900">
                            {content.personal.name || "Your Name"}
                        </h1>
                        {primaryEdu?.degree && (
                            <div className="text-[13px] text-gray-800">
                                {primaryEdu.degree}
                                {primaryEdu.field ? ` (${primaryEdu.field})` : ""}
                            </div>
                        )}
                        <div className="text-[13px] text-gray-800">
                            {primaryEdu?.school || "National Institute of Technology, Kurukshetra"}
                        </div>
                        {content.personal.location && (
                            <div className="text-[12px] text-gray-600">{content.personal.location}</div>
                        )}
                    </div>
                </div>

                <div className="text-right text-[12.5px] leading-snug shrink-0">
                    {content.personal.phone && <div className="text-gray-900">{content.personal.phone}</div>}
                    {content.personal.email && (
                        <div>
                            <a href={`mailto:${content.personal.email}`} className="text-blue-700 hover:underline">
                                {content.personal.email}
                            </a>
                        </div>
                    )}
                    <div className="flex items-center justify-end gap-1.5 text-blue-700">
                        {content.personal.github && (
                            <a
                                href={normalizeUrl(content.personal.github)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                            >
                                GitHub
                            </a>
                        )}
                        {content.personal.github && content.personal.linkedin && (
                            <span className="text-gray-500">|</span>
                        )}
                        {content.personal.linkedin && (
                            <a
                                href={normalizeUrl(content.personal.linkedin)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                            >
                                LinkedIn
                            </a>
                        )}
                    </div>
                </div>
            </div>

            {/* Sections */}
            {sectionOrder.map((id) => renderSection(id))}
        </div>
    )
}
