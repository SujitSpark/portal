//front-end validation of images
const imageValidation = (image) => {
  let check = false, msg;
  if (
    !image.file.type.includes("jpeg") &&
    !image.file.type.includes("png") &&
    !image.file.type.includes("jpg")
  ) {
    msg = "Please provide image with appropriate file type";
    check = true;
    return { check, msg };
  }
  if (image.file.size / (1024 * 1024) > 1) {
    msg = "Please provide image with size less than 1Mb ";
    check = true;
    return { check, msg };
  }
  return { check, msg };
};

export default imageValidation;
