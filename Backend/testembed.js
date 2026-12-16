import "dotenv/config";
import { generateEmbeddings } from "./src/utils/embedding.js";
 

const sampleText = "Honeybees communicate through a waggle dance.";

try {
    const embedding = await generateEmbeddings(sampleText);

    console.log("Embedding dimensions:", embedding.length);
    console.log("First five values:", embedding.slice(0, 5));

} catch (error) {
    console.error("Embedding generation failed:", error.message);
}