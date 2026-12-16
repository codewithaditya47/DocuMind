import { PDFParse } from "pdf-parse";
import ChunkingText from "../services/chunking.service.js";
import { generateEmbeddings } from "../utils/embedding.js";
import pool from "../config/db.js";
import cloudinary from "../config/cloudinary.js";
async function UploadFile(req,res){

    const signature=req.file.buffer.subarray(0,5).toString("ascii");  
    if(signature!=='%PDF-'){                                           //pdf signature
        return res.status(400).json({
            message:"Invalid PDF content."
        })
    }
    const fileDataUri = `data:application/pdf;base64,${req.file.buffer.toString("base64")}`;

const uploadResult = await cloudinary.uploader.upload(
    fileDataUri,
    {
        resource_type: "image",
        type: "authenticated",
        folder: "documind/documents"
    }
);

const fileUrl = uploadResult.secure_url;

console.log("Cloudinary URL:", fileUrl);

    
 
const results= await pool.query(
    `INSERT INTO documents (user_id, filename, filepath)
     VALUES ($1, $2, $3)
     RETURNING id, filename, status`,
    [
        1,
        req.file.originalname,
        fileUrl
    ]
);

 
const documentId = results.rows[0].id;

console.log("Document ID:", documentId);
console.log("Document record:", results.rows[0]);
    const parser=new PDFParse({                                        //(extraction of text)
        data:req.file.buffer
        })
    
        let extractedText;
    
    try{
        const result=await parser.getText();

        extractedText=result.text;
    }catch(error){
        console.log("Error: ",error);
    }finally{
        await parser.destroy()
    }
    console.log(req.file);
    console.log("Extracted text: ",extractedText.slice(0,500));     //SPLITTEDtext
    const splittedText=await ChunkingText(extractedText);
    console.log(splittedText);

    const result=await generateEmbeddings(splittedText);

    for (let i = 0; i < splittedText.length; i++) {
    await pool.query(
        `INSERT INTO document_chunks
        (document_id, chunk_index, content, embedding)
        VALUES ($1, $2, $3, $4::vector)`,
        [
            documentId,
            i,
            splittedText[i],
            JSON.stringify(result[i])
        ]
    );
}


    

    res.status(200).json({
        message:"file uploaded.",
        filename:req.file.originalname,
        size:req.file.size,
        splitedText:splittedText
    })
}


export default UploadFile;