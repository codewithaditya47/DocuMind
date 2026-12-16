import multer from 'multer';

const storage=multer.memoryStorage();

const upload=multer({                          //upload file
    storage,
    limits:{                                   // size limit
        fileSize:10*1024*1024
    },
    fileFilter:(req,file,cb)=>{
         console.log("Filename:", file.originalname);
        console.log("MIME Type:", file.mimetype);                    

        if(file.mimetype==='application/pdf'){                        //mime type validation
            cb(null,true);
        }else{
            cb(new Error("invalid file type."),false);
        }
    }
})

export default upload;

