import * as Cesium from 'cesium';
import "cesium/Build/Cesium/Widgets/widgets.css"; // Import Cesium widgets CSS
import '../css/main.css'; // Import your custom CSS

// IMPORTANT: Replace "YOUR_CESIUM_ION_ACCESS_TOKEN" with your actual token
Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI2ZWMwODFlOS03MWM0LTQzMGItYmE4ZS0yYWU3NWRkODIxYjAiLCJpZCI6Mjg3NzUyLCJpYXQiOjE3NDI5NjUyNDN9.wyh64BN9VcetOb4SR3sZttgo6I-BlqsS6Z5r5bJn4Lc';

// Initialize the Cesium Viewer in the 'cesiumContainer' div.
const viewer = new Cesium.Viewer('cesiumContainer', {
    terrain: Cesium.Terrain.fromWorldTerrain(), // Cesium World Terrain (createWorldTerrain was removed in Cesium 1.107)
    // Use OpenStreetMap imagery provider by default
    // imageryProvider: new Cesium.OpenStreetMapImageryProvider({ url : 'https://a.tile.openstreetmap.org/' }),
    // Or use Bing Maps Aerial (requires Ion token)
    baseLayer: Cesium.ImageryLayer.fromProviderAsync(Cesium.IonImageryProvider.fromAssetId(3)), // Bing Maps Aerial, Asset ID 3 on Cesium Ion (the imageryProvider option was removed in 1.107)
    // imageryProvider: await Cesium.IonImageryProvider.fromAssetId(4), // Bing Maps Aerial with Labels, Asset ID 4
    // imageryProvider: await Cesium.IonImageryProvider.fromAssetId(2), // Bing Maps Roads, Asset ID 2

    // Options to make it more sim-like initially
    animation: false,       // Don't show the animation widget
    baseLayerPicker: false, // Don't show the base layer picker
    fullscreenButton: false,// Don't show the fullscreen button
    geocoder: false,        // Don't show the geocoder widget
    homeButton: false,      // Don't show the home button
    infoBox: false,         // Don't show the info box
    sceneModePicker: false, // Don't show the scene mode picker
    selectionIndicator: false, // Don't show the selection indicator
    timeline: false,        // Don't show the timeline widget
    navigationHelpButton: false, // Don't show the navigation help button
    scene3DOnly: true,      // Only allow 3D mode
});

// Optional: Add Cesium OSM Buildings
viewer.scene.primitives.add(await Cesium.createOsmBuildingsAsync());

// Fly the camera to a starting location (e.g., near an airport)
viewer.camera.flyTo({
    destination : Cesium.Cartesian3.fromDegrees(-122.39, 37.62, 10000), // Approx SFO airport, 10km altitude
    orientation : {
        heading : Cesium.Math.toRadians(0.0),
        pitch : Cesium.Math.toRadians(-35.0), // Look down slightly
        roll : 0.0
    }
});

console.log("Take Flight Initialized!");

// --- Physics Simulation will go below ---
// TODO: Add physics initialization and update loop