import { NextResponse } from "next/server";
import path from "path";
import { saveUploadedImage } from "@/lib/journal";

const ALLOWED_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif"]);

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const files = formData.getAll("files").filter((item): item is File => item instanceof File);

    const singleFile = formData.get("file");
    if (singleFile instanceof File && files.length === 0) {
      files.push(singleFile);
    }

    if (files.length === 0) {
      return NextResponse.json({ error: "No image files provided." }, { status: 400 });
    }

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

      const baseName =
        path
          .basename(originalName, ext)
          .toLowerCase()
          .replace(/[^a-z0-9-_]/g, "-")
          .replace(/-+/g, "-")
          .slice(0, 40) || "blog-image";

      const uniqueName = `${baseName}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}${ext}`;
      const arrayBuffer = await file.arrayBuffer();
      const saved = await saveUploadedImage(uniqueName, Buffer.from(arrayBuffer));

      uploadedUrls.push(saved.url);
    }

    return NextResponse.json({ urls: uploadedUrls });
  } catch (err: any) {
    console.error("Upload error:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to upload image." },
      { status: 500 }
    );
  }
}
