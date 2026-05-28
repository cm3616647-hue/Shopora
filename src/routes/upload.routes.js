const express = require("express");
const router = express.Router();

const upload = require("../middleware/cloudUpload.middleware");

router.post("/", (req, res) => {

  upload.single("image")(req, res, function (err) {

    if (err) {
      console.log("MULTER/CLOUDINARY ERROR:");
      console.log(err);

      return res.status(500).json({
        success: false,
        error: err.message || err
      });
    }

    console.log("FILE:", req.file);

    return res.status(200).json({
      success: true,
      file: req.file
    });

  });

});

module.exports = router;