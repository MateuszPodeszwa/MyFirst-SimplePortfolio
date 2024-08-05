// src/lib/utils.js
import SocialMediaLst from '$lib/data/socialmedia.data.json';
import { checkIfJSONExists } from "./isJSONexisting.js";

/**
 * Retrieves a section or a specific property from a section in the HomepageData object.
 *
 * @param data
 * @param {string} section - The ID of the section to retrieve.
 * @param {string} [property] - The property to retrieve from the section. If not provided, the entire section is returned.
 * @return {object|string|undefined} - The section object if the section is found and visible, or the specific property from the section if
 *     provided and visible. If the section or property is not found, returns 'Content Unavailable'. If neither the section nor property is
 *     found, returns undefined.
 */
export function getSections(data, section, property) {
    const HomepageData = checkIfJSONExists(data);

    if ( HomepageData.error ) {
        return {
            error: HomepageData.error,
            message: HomepageData.message
        }
    } else {

        // Iterate through main sections
        for ( let i = 0 ; i < HomepageData.sections.length ; i++ ) {
            if ( section === HomepageData.sections[ i ].ID ) {
                // Return the whole section if no specific property is requested
                if ( property === undefined ) {
                    return HomepageData.sections[ i ];
                }

                // Check visibility before returning property
                if ( HomepageData.sections[ i ].Options.Visible ) {
                    return HomepageData.sections[ i ][ property ];
                } else {
                    return 'Content Unavailable';
                }
            }

            // Check for nested sections if present
            if ( HomepageData.sections[ i ].Sections ) {
                for ( let j = 0 ; j < HomepageData.sections[ i ].Sections.length ; j++ ) {
                    if ( section === HomepageData.sections[ i ].Sections[ j ].ID ) {
                        if ( property === undefined ) {
                            return HomepageData.sections[ i ].Sections[ j ];
                        }

                        if ( HomepageData.sections[ i ].Sections[ j ].Options.Visible ) {
                            return HomepageData.sections[ i ].Sections[ j ][ property ];
                        } else {
                            return 'Content Unavailable';
                        }
                    }
                }
            }
        }
        // Return undefined if section or property not found
        return undefined;
    }
}

/**
 * Iterates through the social media data and returns the selected social media objects.
 *
 * @param {string[]} names - The array of social media names to search for.
 * @returns {object} - The selected social media object if found.
 */
export function socialMediaLooper(names) {
    // Iterate through the input names
    for ( let inputIteration = 0 ; inputIteration < names.length ; inputIteration++ ) {
        // Iterate through the social media data
        for ( let socialMediaIteration = 0 ; socialMediaIteration < SocialMediaLst.socialmedia.length ; socialMediaIteration++ ) {
            // Check if the ID matches the input name
            if ( SocialMediaLst.socialmedia[ socialMediaIteration ].ID === names[ inputIteration ] ) {
                return SocialMediaLst.socialmedia[ socialMediaIteration ];
            }
        }
    }
}

// console.log(socialMediaLooper([ 'youtube' ]));

/**
 * Shuffles the elements in the input array randomly.
 *
 * @param {array} array - The array to be shuffled.
 * @return {array} - The shuffled array.
 */
export function shuffleArray(array) {
    for ( let i = array.length - 1 ; i > 0 ; i-- ) {
        // Generate random index
        const j = Math.floor(Math.random() * (i + 1));
        // Swap elements at indices i and j
        [array[ i ], array[ j ]] = [array[ j ], array[ i ]];
    }
    return array;
}

export function removeQuotesFromObject(obj) {
    const result = {};

    for ( const key in obj ) {
        if ( obj.hasOwnProperty(key) ) {
            const value = obj[ key ];

            // Check if the value is a string
            if ( typeof value === 'string' ) {
                // Remove all double quotes from the string
                result[ key ] = value.replace(/"/g, '');
            } else {
                // If the value is not a string, keep it as is
                result[ key ] = value;
            }
        }
    }

    return result;
}

