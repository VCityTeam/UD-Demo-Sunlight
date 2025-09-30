# UD-Demo-Sunlight

## About The Project

Vizualisation of 3DTiles produces by [pySunlight](https://github.com/VCityTeam/pySunlight) light pre-calculation results.

UD-Demo-Sunlight is one repository of the Sunlight project, including :

- [Sunlight](https://github.com/VCityTeam/Sunlight)
- [pySunlight](https://github.com/VCityTeam/pySunlight)
- [pySunlight-docker](https://github.com/VCityTeam/pySunlight-docker)
- [UD-Demo-Sunlight](https://github.com/VCityTeam/UD-Demo-VCity-Sunlight)

## Getting Started

### Prerequisites

Install npm, refer to [this documentation](https://github.com/VCityTeam/UD-SV/blob/master/Tools/ToolNpm.md).

Intall http-server :

```bash
npm install -g http-server
```

### Installation

1. Download the git repository :

   ```bash
   git clone https://github.com/VCityTeam/UD-Demo-Sunlight.git && cd UD-Demo-VCity-Sunlight
   ```

2. Install npm dependencies :

   ```bash
   npm i
   ```

3. run the app in the development mode.

   ```bash
   npx http-server
   ```

4. Open [http://127.0.0.1:8080/](http://127.0.0.1:8080/) to view it in your browser.

When changes are made to the files, the app is automatically reloaded (no need to execute the command again).

## Using you own data

A small test dataset is provided with this web page. You can change the data source by changing two lines in the code.

In the `index.html` file you can change the url argument to the path to your 3DTiles' data tileset.json.
You should use the `input` 3DTiles data set you used to produce the CSV results in pySunlight.

```javascript
// Define the source of our 3d-tiles data
const buildingSource = new itowns.OGC3DTilesSource({
    url: 'test/b3dm_tileset/tileset.json',
});
```

And here, still in `index.html`, you can provide the CSV results produced by pySunlight.

```javascript
// Retrieve lighting data
loadCSV("test/output.csv").then(csvText => {
    ...
}
```

## License

See `LICENSE` for more information.
