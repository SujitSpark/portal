const fs = require("fs");
const sharp = require("sharp");

module.exports = (req, res) => {
  //compression

  const compressArrayOfImages = (arr) => {
    arr.forEach(async (image) => {
      const imageLocation = image.destination + image.filename;
      const newImageLocation =
        image.destination + "compressed-" + image.filename;

      await sharp(imageLocation)
        .jpeg({ quality: 60 })
        .toFile(newImageLocation, (err, info) => {
          if (!err) {
            // console.log(`${imageLocation} compressed successfully`);
            // console.log(newImageLocation);
            fs.unlink(imageLocation, (err) => {
              if (err) {
                console.error(err);
                return;
              }
              //file removed
              // console.log(`${imageLocation} file removed successfully`);
            });
            // image.filename = "b-" + image.filename;
            // return;
          } else {
            console.log(err);
          }
        });
    });
  };

  const compressImage = async (req) => {
    if (req.file) {
      const imageLocation = req.file.destination + req.file.filename;
      const newImageLocation =
        req.file.destination + "compressed-" + req.file.filename;
      await sharp(imageLocation)
        .jpeg({ quality: 60 })
        .toFile(newImageLocation, (err, info) => {
          if (!err) {
            // console.log(`${imageLocation} compressed successfully`);
            // console.log(newImageLocation);
            fs.unlink(imageLocation, (err) => {
              if (err) {
                // console.log("compression unlink - 134");
                console.log(err);
                return;
              }
              //file removed
              // console.log(`${imageLocation} file removed successfully`);
            });
            // fs.unlinkSync(imageLocation);
            req.file = newImageLocation;
            return;
          } else {
            console.log(err);
          }
        });
    }

    if (req.files) {
      if (req.files.backcover) {
        // console.log("backcover");
        compressArrayOfImages(req.files.backcover);
      }
      if (req.files.profile) {
        // console.log("profile");
        compressArrayOfImages(req.files.profile);
      }
      if (req.files.gallery) {
        // console.log("gallery");
        compressArrayOfImages(req.files.gallery);
      }
    }
  };

  compressImage(req);
};
