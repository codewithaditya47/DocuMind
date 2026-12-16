
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

 
export async function ChunkingText(doctext){

     
    const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200
});

     

 

const chunks =await splitter.splitText(doctext);
return chunks;

 
    
}

export default ChunkingText;