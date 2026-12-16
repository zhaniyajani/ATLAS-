// middleware/upload.js : saves a photo from the form to public/uploads
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: path.join(__dirname, '..', 'public', 'uploads'),
  // a new name from the current time, so two photos never have the same name
  filename: function (req, file, done) {
    done(null, Date.now() + path.extname(file.originalname).toLowerCase());
  }
});

// only pictures are saved
function fileFilter(req, file, done) {
  const extension = path.extname(file.originalname).toLowerCase();
  if (['.jpg', '.jpeg', '.png', '.webp'].includes(extension)) {
    done(null, true);
  } else {
    req.fileError = 'Choose a JPG, PNG or WebP photo'; // the controller shows it in the form
    done(null, false);
  }
}

module.exports = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5 MB
});
