import multer from 'multer'
import express from 'express'

const app = express();
app.use(express.json());

const storage=multer.diskStorage({
    filename:function(req, file, callback){
        callback(null, file.originalname)
    }
})

const upload=multer({storage})

export default upload