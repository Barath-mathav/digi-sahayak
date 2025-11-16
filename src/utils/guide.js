// src/utils/guide.js

// This function will fetch and search our local JSON database
export const searchLocalData = async (query) => {
  const lowerCaseQuery = query.toLowerCase();

  try {
    // Fetch the data file from the public folder
    const response = await fetch('/data/local_data.json');
    const data = await response.json();

    let results = [];

    // Search in schemes
    data.schemes.forEach(scheme => {
      if (scheme.keywords.some(keyword => lowerCaseQuery.includes(keyword))) {
        results.push(`Scheme Found: ${scheme.name}\nSummary: ${scheme.summary}`);
      }
    });

    // Search in locations
    data.locations.forEach(location => {
      if (location.keywords.some(keyword => lowerCaseQuery.includes(keyword))) {
        results.push(`Location Found: ${location.name}\nAddress: ${location.address}`);
      }
    });

    if (results.length > 0) {
      // Join all results into a single string
      return results.join('\n\n');
    } else {
      // If no results, return null
      return null;
    }

  } catch (error) {
    console.error("Could not fetch or parse local data:", error);
    return null;
  }
};