const cloudinary = require('../config/cloudinary');
const { Readable } = require('stream');

/**
 * Helper function to upload image buffer to Cloudinary
 * @param {Object} req - Express request object containing the file
 * @param {string} folder - Target folder in Cloudinary
 * @returns {Promise} - Cloudinary upload result
 */
const streamUpload = (req, folder = 'dev_textile') => {
  return new Promise((resolve, reject) => {
    if (!req.file || !req.file.buffer) {
      reject(new Error('No file buffer found'));
      return;
    }

    let stream = cloudinary.uploader.upload_stream(
      { folder },
      (error, result) => {
        if (result) {
          resolve(result);
        } else {
          reject(error);
        }
      }
    );

    const readableStream = new Readable();
    readableStream.push(req.file.buffer);
    readableStream.push(null);
    readableStream.pipe(stream);
  });
};

module.exports = streamUpload;
