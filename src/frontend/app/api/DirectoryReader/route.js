import fs from "fs/promises";
import path from "path";

//Returns list of files from directory
export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const dir = searchParams.get("path"); // Get "path" parameter from URL

        if (!dir) {
            return NextResponse.json({ error: "Missing 'path' parameter" }, { status: 400 });
        }

        const dirPath = path.join(process.cwd(), dir);
        const files = await fs.readdir(dirPath);

        return Response.json(files);
    } catch (error) {
        console.error("Error reading directory:", error);
        return Response.json({error: "Unable to scan directory"});
    }
}
