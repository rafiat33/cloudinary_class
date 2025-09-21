const multer = require('multer');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './uploads');
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    }
});

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file format, only image files are allowed'), false);
    }
};

const limits = {
    fileSize: 1024 * 1024 * 1 // 1 MB
};

const uploads = multer({
    storage,
    fileFilter,
    limits
});

module.exports = uploads;



