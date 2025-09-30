/**
 * asynchronously load a file using the fetch API
 * @param {string} url 
 * @returns A string containing the given file text
 */
function loadCSV(url) {
    return fetch(url).then(Response => Response.text())
}

/**
 * Parse a sunlight formated csv file and stores the data in a map
 * The map is such that
 * lightingmap maps tile ids to featuremaps
 * featuremaps are array, the size of the geometry, containing lighting value for each triangles
 * @param {string} text 
 * @returns Map object
 */
function parseLightingCSV(text) {
    const lines = text.trim().split('\n')
    lines.shift();

    const lightingMap = new Map()
    for (const line of lines) {
        let [tile, feature, triangle, , lighted] = line.split(';');
        var itile = parseInt(tile)
        var ifeature = parseInt(feature)
        var itriangle = parseInt(triangle)

        // Nesting: tile -> feature -> triangle -> lighted
        if (!lightingMap.has(itile)) {
            lightingMap.set(itile, new Array());
        }

        const featureMap = lightingMap.get(itile);
        featureMap.push(lighted.trim().toLowerCase() == "true")
    }
    return lightingMap;
}




