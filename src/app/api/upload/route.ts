import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "public", "images", "journal");
const ALLOWED_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif"]);

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const files = formData.getAll("files").filter((item): item is File => item instanceof File);

    // Fallback for single "file" field
    const singleFile = formData.get("file");
    if (singleFile instanceof File && files.length === 0) {
      files.push(singleFile);
    }

    if (files.length === 0) {
      return NextResponse.json({ error: "No image files provided." }, { status: 400 });
    }

    await fs.mkdir(UPLOAD_DIR, { recursive: true });

    const uploadedUrls: string[] = [];

    for (const file of files) {
      const originalName = file.name || "image.png";
      const ext = path.extname(originalName).toLowerCase() || ".jpg";

      if (!ALLOWED_EXTENSIONS.has(ext)) {
        return NextResponse.json(
          { error: `Unsupported file format: ${ext}. Please upload PNG, JPG, WEBP, AVIF, or GIF.` },
          { status: 400 }
        );
      }

      const baseName = path
        .basename(originalName, ext)
        .toLowerCase()
        .replace(/[^a-z0-9-_]/g, "-")
        .replace(/-+/g, "-")
        .slice(0, 40) || "blog-image";

      const uniqueName = `${baseName}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}${ext}`;
      const targetPath = path.join(UPLOAD_DIR, uniqueName);

      const arrayBuffer = await file.arrayBuffer();
      await fs.writeFile(targetPath, Buffer.from(arrayBuffer));

      uploadedUrls.push(`/images/journal/${uniqueName}`);
    }

    return NextResponse.json({ urls: uploadedUrls });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Failed to upload image." }, { status: 500 });
  }
}
