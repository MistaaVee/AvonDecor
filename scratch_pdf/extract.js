const fs = require('fs');
const pdf = require('pdf-parse');
const path = require('path');

const files = [
    "Avon Data Rack Catalogue_compressed.pdf",
    "Avon Decor Panel_compressed.pdf",
    "Avon Bollards Catalogue_compressed.pdf",
    "Avon Decor Laser _compressed.pdf"
];

const basePath = "f:\\Project\\Avon Decor\\reference_materials";
const outPath = "f:\\Project\\Avon Decor\\scratch_pdf";

async function extract() {
    for (const file of files) {
        const fullPath = path.join(basePath, file);
        if (fs.existsSync(fullPath)) {
            let dataBuffer = fs.readFileSync(fullPath);
            try {
                const data = await pdf(dataBuffer);
                fs.writeFileSync(path.join(outPath, file + ".txt"), data.text);
                console.log(`Extracted: ${file}`);
            } catch (err) {
                console.error(`Error on ${file}:`, err);
            }
        } else {
            console.log(`File not found: ${fullPath}`);
        }
    }
}

extract();
