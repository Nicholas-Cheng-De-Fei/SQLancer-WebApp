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
        a.download = `${extractTimestamp(filePath)}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    } catch (error) {
        console.error("Error downloading PDF:", error);
    }
};

function extractTimestamp(filePath) {
    const match = filePath.match(/(\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2})/);
    return match ? match[1] : null;
}

export const downloadJSON = (filePath) => {
    const jsonFileUrl =  `${filePath}`; // File inside public/
    const a = document.createElement("a");
    a.href = jsonFileUrl;
    a.download = `${extractTimestamp(filePath)}.json`;
    console.log(a.download)
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
};