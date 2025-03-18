import puppeteer from 'puppeteer';

export async function POST(req) {
    try {
        const { filePath } = await req.json(); // Parse the JSON body

        if (!filePath) {
            return new Response(JSON.stringify({ error: "Missing filePath" }), { status: 400 });
        }

        const browser = await puppeteer.launch({
            headless: true, // Use the latest headless mode
            args: ["--no-sandbox", "--disable-setuid-sandbox"], // Required for some environments
        });

        const page = await browser.newPage();
        const url = `${req.nextUrl.origin}/${filePath}`;

        await page.goto(url, { waitUntil: "networkidle0" });

        const pdfBuffer = await page.pdf({
            format: "A4",
            printBackground: true,
            scale: 0.9,
            margin: {
                top: "25px",
                right: "0px",
                bottom: "25px",
                left: "0px"
            },
        });

        await browser.close();

        return new Response(pdfBuffer, {
            status: 200,
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": "attachment; filename=session-report.pdf",
            },
        });
    } catch (error) {
        console.error("Error generating PDF:", error);
        return new Response(JSON.stringify({ error: "Failed to generate PDF" }), { status: 500 });
    }
}
