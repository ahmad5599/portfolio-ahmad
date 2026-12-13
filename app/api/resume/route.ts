import { generateResumePDF } from "@/lib/pdf/resume-document";
import { publicCvData } from "@/lib/pdf/public-cv-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const buffer = await generateResumePDF(publicCvData);

    const bytes = new Uint8Array(buffer);

    const safeName = publicCvData.profile.name.replace(/\s+/g, "_");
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
