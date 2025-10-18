const fs = require('fs');
const path = require('path');

// Utility functions for file operations
class FileUtils {
    // Write data to JSON file
    static writeJsonFile(filename, data) {
        try {
            const filePath = path.join(process.cwd(), filename);
            fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
            return filePath;
        } catch (error) {
            throw new Error(`Failed to write file: ${error.message}`);
        }
    }

    // Read data from JSON file
    static readJsonFile(filename) {
        try {
            const filePath = path.join(process.cwd(), filename);
            const data = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            throw new Error(`Failed to read file: ${error.message}`);
        }
    }

    // Check if file exists
    static fileExists(filename) {
        const filePath = path.join(process.cwd(), filename);
        return fs.existsSync(filePath);
    }

    // Delete file
    static deleteFile(filename) {
        try {
            const filePath = path.join(process.cwd(), filename);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
                return true;
            }
            return false;
        } catch (error) {
            throw new Error(`Failed to delete file: ${error.message}`);
        }
    }
}

module.exports = FileUtils;
