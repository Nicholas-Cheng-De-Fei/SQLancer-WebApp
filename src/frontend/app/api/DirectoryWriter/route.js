import fs from "fs/promises";
import path from "path";

// Writes data to a specified file path
export async function POST(req) {
    try {
        const {searchParams} = new URL(req.url);
        const dir = searchParams.get("path"); // Get "path" parameter from URL

        if (!dir) {
            return NextResponse.json({error: "Missing 'path' parameter"}, {status: 400});
        }

        const dirPath = path.join(process.cwd(), dir);
        const data = await req.json(); // Get the data from the request body

        await fs.writeFile(dirPath, JSON.stringify(data, null, 2), 'utf8');

        return Response.json({message: "File written successfully"});
    } catch (error) {
        console.error("Error writing to file:", error);
        return Response.json({error: "Unable to write to file"});
    }
}