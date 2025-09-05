import { v2 as cloudinary } from 'cloudinary';
import fs from "fs";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET
});

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null;

        // Wait for the file to upload and get the result
        const result = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto"
        });

        // File uploaded successfully
        console.log("File is uploaded to Cloudinary:", result.url);

        // Optionally delete the local file after upload
        // fs.unlinkSync(localFilePath);

        return result;
    } catch (error) {
        console.error("Cloudinary Upload Error:", error);

        // Delete the local file if upload fails
        // if (fs.existsSync(localFilePath)) {
        //     fs.unlinkSync(localFilePath);
        // }

        return null;
    }
};

export { uploadOnCloudinary };
