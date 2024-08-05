// This file contains functions that helps in error handling
// These function takes a data parameter as an argument and check if it is a valid JSON file
// If the file is valid, and it exists, it returns the object, otherwise it returns error message

export function checkIfJSONExists(data) {
    try {
        if ( data ) {
            // Check if data is already an object
            if ( typeof data === 'object' ) {
                return data; // Return the object as it is
            }

            // If data is a string, parse it
            if ( typeof data === 'string' ) {
                return JSON.parse(data);
            }

            // If data is neither an object nor a string, it's invalid
            return { error: "Invalid JSON", message: "Data is neither an object nor a string." };
        } else {
            return { error: "Object NULL", message: "Data is NULL." }; // No data provided
        }
    } catch ( error ) {
        return { error: "Invalid JSON", message: error.message }; // Return error details
    }
}