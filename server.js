const express = require("express");
const app = express();
const multer = require('multer');
const path = require('path');
const { json } = require("stream/consumers");
app.use(express.json());

/// Create Storage
const storage = multer.diskStorage({
    destination: "./uploads",
    filename: (request, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));

    }
})

app.use("/uploads", express.static("uploads"));
const upload = multer({ storage: storage })

app.post('/image_upload', upload.single("image"), (request, response) => {
    if (!request.file) {
        return response.status(400).json({ message: 'No file uploaded!' });
    }
    response.json({
        message: 'Image uploaded successfully!',
        filename: request.file.filename,
        path: `uploads/${request.file.filename}`
    });
})

app.listen(3000, () => {
    console.log("Server is Running...");
})







// const express = require("express");
// const app = express();
// const multer = require('multer');
// const path = require('path');

// app.use(express.json());

// app.use("/uploads", express.static("uploads"));

// const storage = multer.diskStorage({
//     destination: "./uploads",
//     filename: (request, file, cb) => {
//         cb(null, Date.now() + path.extname(file.originalname));
//     }
// });

// const upload = multer({ storage: storage });

// app.post('/image_upload', upload.single("image"), (request, response) => {
//     if (!request.file) {
//         return response.status(400).json({ message: 'No file uploaded!' });
//     }

//     response.json({
//         message: 'Image uploaded successfully!',
//         filename: request.file.filename,
//         path: `http://localhost:3000/uploads/${request.file.filename}`  
//     });
// });

// app.listen(3000, () => {
//     console.log("Server is Running...");
// });