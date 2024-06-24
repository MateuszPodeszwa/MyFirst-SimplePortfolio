// src/lib/utils.js
import HomepageData from '$lib/data/homepage_data.json';

export function myFunction() {
    // Your function logic here
    console.log('Function from utils called!');
}

/**
 * Retrieves a section or a specific property from a section in the HomepageData object.
 *
 * @param {string} section - The ID of the section to retrieve.
 * @param {string} [property] - The property to retrieve from the section. If not provided, the entire section is returned.
 * @return {object|string|undefined} - The section object if the section is found and visible, or the specific property from the section if
 *     provided and visible. If the section or property is not found, returns 'Content Unavailable'. If neither the section nor property is
 *     found, returns undefined.
 */
export function getSections( section, property ) {
    // Iterate through main sections
    for (let i = 0; i < HomepageData.sections.length; i++) {
        if (section === HomepageData.sections[i].ID) {
            // Return the whole section if no specific property is requested
            if (property === undefined) {
                return HomepageData.sections[i];
            }

            // Check visibility before returning property
            if (HomepageData.sections[i].Options.Visible) {
                return HomepageData.sections[i][property];
            } else {
                return 'Content Unavailable';
            }
        }

        // Check for nested sections if present
        if (HomepageData.sections[i].Sections) {
            for (let j = 0; j < HomepageData.sections[i].Sections.length; j++) {
                if (section === HomepageData.sections[i].Sections[j].ID) {
                    if (property === undefined) {
                        return HomepageData.sections[i].Sections[j];
                    }

                    if (HomepageData.sections[i].Sections[j].Options.Visible) {
                        return HomepageData.sections[i].Sections[j][property];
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