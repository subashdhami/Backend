const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + file.originalname);
  },
});
const limit = {
  fileSize: 1 * 1024 * 1024, //10 MB
};

const fileFilter = (req, file, cb) => {
  const allowedExtension = [".jpg", ".jpeg", ".svg", ".webp", ".png"];

  const fileName = file.originalname;

  const extension = path.extname(fileName);

  if (allowedExtension.includes(extension)) {
    cb(null, true);
  } else {
    cb(new Error("File format is not supported", false));
  }
};
const uploads = multer({
  storage: storage,
  limits: limit,
  fileFilter: fileFilter,
});
module.exports = uploads;
