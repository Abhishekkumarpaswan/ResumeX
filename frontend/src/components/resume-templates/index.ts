import { ComponentType } from "react"
import ClassicTemplate from "./ClassicTemplate"
import ModernTemplate from "./ModernTemplate"
import MinimalTemplate from "./MinimalTemplate"
import NitKkrTemplate from "./NitKkrTemplate"
import { ResumeTemplateProps } from "./types"

export interface TemplateDefinition {
    id: string
    name: string
    component: ComponentType<ResumeTemplateProps>
    instituteDomain?: string
}

export const NITKKR_DOMAIN = "@nitkkr.ac.in"

export const RESUME_TEMPLATES: TemplateDefinition[] = [
    { id: "classic", name: "Classic", component: ClassicTemplate },
    { id: "modern", name: "Modern", component: ModernTemplate },
    { id: "minimal", name: "Minimal", component: MinimalTemplate },
    {
        id: "nitkkr",
        name: "NIT Kurukshetra",
        component: NitKkrTemplate,
        instituteDomain: NITKKR_DOMAIN,
    },
]

export function isNitKkrEmail(email?: string | null): boolean {
    return Boolean(email && email.trim().toLowerCase().endsWith(NITKKR_DOMAIN))
}

export function getAvailableTemplates(email?: string | null): TemplateDefinition[] {
    return RESUME_TEMPLATES.filter(
        (t) => !t.instituteDomain || (email && email.trim().toLowerCase().endsWith(t.instituteDomain))
    )
}

export function getTemplate(id: string): TemplateDefinition {
    return RESUME_TEMPLATES.find((t) => t.id === id) || RESUME_TEMPLATES[0]
}

export * from "./types"