import { PDFParse } from "pdf-parse";

async function textExtracted(req){
    const parser=new PDFParse({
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


}

export default textExtracted;

 