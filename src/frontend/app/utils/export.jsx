export const downloadPDF = async (filePath) => {
    try {
        const response = await fetch("/api/PDFExporter", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ filePath }), // Send filePath in the body
        });

        if (!response.ok) throw new Error("Failed to generate PDF");

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "session-report.pdf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    } catch (error) {
        console.error("Error downloading PDF:", error);
    }
};

export const downloadJSON = (filePath) => {
    const jsonFileUrl =  `${filePath}`; // File inside public/
    console.log(jsonFileUrl)
    const link = document.createElement("a");
    link.href = jsonFileUrl;
    link.download = `${filePath}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};