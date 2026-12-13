import { generateResumePDF } from "@/lib/pdf/resume-document";
import { prisma } from "@/lib/prisma";

const CV_PROJECT_SLUGS = [
  "personal-portfolio",
  "mysql-mcp-server",
  "project-tree-generator",
  "voting-app-backend",
];
const CV_EXPERIENCE_POSITIONS = [
  "MERN Stack Developer",
  "Software Engineer",
  "Freelance Full-Stack Developer",
  "Junior Web Developer",
];

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [profile, experiences, educations, certifications, projects] =
      await Promise.all([
        prisma.profile.findFirst(),
        prisma.experience.findMany({
          where: { position: { in: CV_EXPERIENCE_POSITIONS } },
          orderBy: { startDate: "desc" },
        }),
        prisma.education.findMany({ orderBy: { startDate: "desc" } }),
        prisma.certification.findMany({ orderBy: { date: "desc" } }),
        prisma.project.findMany({
          where: { slug: { in: CV_PROJECT_SLUGS } },
          orderBy: { order: "asc" },
        }),
      ]);

    if (!profile) {
      return new Response("Profile not found", { status: 404 });
    }

    const socials = (profile.socials ?? {}) as Record<string, string>;

    const buffer = await generateResumePDF({
      profile: {
        name: profile.name,
        title: profile.title,
        bio: profile.bio,
        skills: profile.skills,
        socials: {
          email: socials.email,
          linkedin: socials.linkedin,
          github: socials.github,
          portfolio: socials.portfolio,
        },
      },
      experiences: experiences.map((experience) => ({
        ...experience,
        location: null,
        technologies: [],
      })),
      educations,
      certifications,
      projects: projects.map((project) => ({ ...project, techStack: [] })),
    });

    const bytes = new Uint8Array(buffer);

    const safeName = profile.name.replace(/\s+/g, "_");
    const filename = `${safeName}_CV.pdf`;

    return new Response(bytes, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("CV generation error:", error);
    return new Response("Failed to generate CV", { status: 500 });
  }
}
