ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:27700").setExtent([134300.000000, 11550.000000, 655650.000000, 657400.000000]);
var wms_layers = [];


        var lyr_ESRIStandardBaseMap_0 = new ol.layer.Tile({
            'title': 'ESRI Standard Base Map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_ALCEnglandBestMostVersitileLandGrade3a_1 = new ol.format.GeoJSON();
var features_ALCEnglandBestMostVersitileLandGrade3a_1 = format_ALCEnglandBestMostVersitileLandGrade3a_1.readFeatures(json_ALCEnglandBestMostVersitileLandGrade3a_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_ALCEnglandBestMostVersitileLandGrade3a_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ALCEnglandBestMostVersitileLandGrade3a_1.addFeatures(features_ALCEnglandBestMostVersitileLandGrade3a_1);
var lyr_ALCEnglandBestMostVersitileLandGrade3a_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ALCEnglandBestMostVersitileLandGrade3a_1, 
                style: style_ALCEnglandBestMostVersitileLandGrade3a_1,
                popuplayertitle: 'ALC England - Best Most Versitile Land - Grade 3a',
                interactive: false,
                title: '<img src="styles/legend/ALCEnglandBestMostVersitileLandGrade3a_1.png" /> ALC England - Best Most Versitile Land - Grade 3a'
            });
var format_ALCEnglandBestMostVersitileLandGrade2_2 = new ol.format.GeoJSON();
var features_ALCEnglandBestMostVersitileLandGrade2_2 = format_ALCEnglandBestMostVersitileLandGrade2_2.readFeatures(json_ALCEnglandBestMostVersitileLandGrade2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_ALCEnglandBestMostVersitileLandGrade2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ALCEnglandBestMostVersitileLandGrade2_2.addFeatures(features_ALCEnglandBestMostVersitileLandGrade2_2);
var lyr_ALCEnglandBestMostVersitileLandGrade2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ALCEnglandBestMostVersitileLandGrade2_2, 
                style: style_ALCEnglandBestMostVersitileLandGrade2_2,
                popuplayertitle: 'ALC England - Best Most Versitile Land - Grade 2',
                interactive: false,
                title: '<img src="styles/legend/ALCEnglandBestMostVersitileLandGrade2_2.png" /> ALC England - Best Most Versitile Land - Grade 2'
            });
var format_ALCEnglandBestMostVersitileLandGrade1_3 = new ol.format.GeoJSON();
var features_ALCEnglandBestMostVersitileLandGrade1_3 = format_ALCEnglandBestMostVersitileLandGrade1_3.readFeatures(json_ALCEnglandBestMostVersitileLandGrade1_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_ALCEnglandBestMostVersitileLandGrade1_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ALCEnglandBestMostVersitileLandGrade1_3.addFeatures(features_ALCEnglandBestMostVersitileLandGrade1_3);
var lyr_ALCEnglandBestMostVersitileLandGrade1_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ALCEnglandBestMostVersitileLandGrade1_3, 
                style: style_ALCEnglandBestMostVersitileLandGrade1_3,
                popuplayertitle: 'ALC England - Best Most Versitile Land - Grade 1',
                interactive: false,
                title: '<img src="styles/legend/ALCEnglandBestMostVersitileLandGrade1_3.png" /> ALC England - Best Most Versitile Land - Grade 1'
            });
var format_ProjectOutputMWp_4 = new ol.format.GeoJSON();
var features_ProjectOutputMWp_4 = format_ProjectOutputMWp_4.readFeatures(json_ProjectOutputMWp_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_ProjectOutputMWp_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ProjectOutputMWp_4.addFeatures(features_ProjectOutputMWp_4);
var lyr_ProjectOutputMWp_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ProjectOutputMWp_4, 
                style: style_ProjectOutputMWp_4,
                popuplayertitle: 'Project Output (MWp)',
                interactive: true,
    title: 'Project Output (MWp)<br />\
    <img src="styles/legend/ProjectOutputMWp_4_0.png" /> 50 - 200<br />\
    <img src="styles/legend/ProjectOutputMWp_4_1.png" /> 200 - 392<br />\
    <img src="styles/legend/ProjectOutputMWp_4_2.png" /> 392 - 500<br />\
    <img src="styles/legend/ProjectOutputMWp_4_3.png" /> 500 - 500<br />\
    <img src="styles/legend/ProjectOutputMWp_4_4.png" /> 500 - 840<br />' });
var group_LANDUSE = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'LAND USE'});

lyr_ESRIStandardBaseMap_0.setVisible(true);lyr_ALCEnglandBestMostVersitileLandGrade3a_1.setVisible(true);lyr_ALCEnglandBestMostVersitileLandGrade2_2.setVisible(true);lyr_ALCEnglandBestMostVersitileLandGrade1_3.setVisible(true);lyr_ProjectOutputMWp_4.setVisible(true);
var layersList = [lyr_ESRIStandardBaseMap_0,lyr_ALCEnglandBestMostVersitileLandGrade3a_1,lyr_ALCEnglandBestMostVersitileLandGrade2_2,lyr_ALCEnglandBestMostVersitileLandGrade1_3,lyr_ProjectOutputMWp_4];
lyr_ALCEnglandBestMostVersitileLandGrade3a_1.set('fieldAliases', {'alcgrade': 'alcgrade', 'alc': 'alc', });
lyr_ALCEnglandBestMostVersitileLandGrade2_2.set('fieldAliases', {'alcgrade': 'alcgrade', 'alc': 'alc', });
lyr_ALCEnglandBestMostVersitileLandGrade1_3.set('fieldAliases', {'alcgrade': 'alcgrade', 'alc': 'alc', });
lyr_ProjectOutputMWp_4.set('fieldAliases', {'Project Na': 'Project Na', 'Area (ha)': 'Area (ha)', 'Power (MWp': 'Power (MWp', 'MWp>=': 'MWp>=', });
lyr_ALCEnglandBestMostVersitileLandGrade3a_1.set('fieldImages', {'alcgrade': 'TextEdit', 'alc': 'TextEdit', });
lyr_ALCEnglandBestMostVersitileLandGrade2_2.set('fieldImages', {'alcgrade': 'TextEdit', 'alc': 'TextEdit', });
lyr_ALCEnglandBestMostVersitileLandGrade1_3.set('fieldImages', {'alcgrade': 'TextEdit', 'alc': 'TextEdit', });
lyr_ProjectOutputMWp_4.set('fieldImages', {'Project Na': '', 'Area (ha)': 'TextEdit', 'Power (MWp': '', 'MWp>=': 'TextEdit', });
lyr_ALCEnglandBestMostVersitileLandGrade3a_1.set('fieldLabels', {'alcgrade': 'hidden field', 'alc': 'no label', });
lyr_ALCEnglandBestMostVersitileLandGrade2_2.set('fieldLabels', {'alcgrade': 'hidden field', 'alc': 'no label', });
lyr_ALCEnglandBestMostVersitileLandGrade1_3.set('fieldLabels', {'alcgrade': 'hidden field', 'alc': 'no label', });
lyr_ProjectOutputMWp_4.set('fieldLabels', {'Project Na': 'no label', 'Area (ha)': 'inline label - visible with data', 'Power (MWp': 'no label', 'MWp>=': 'hidden field', });
lyr_ProjectOutputMWp_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});