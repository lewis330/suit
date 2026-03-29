var wms_layers = [];

var lyr_SUITABILITY_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'SUITABILITY<br />\
    <img src="styles/legend/SUITABILITY_0_0.png" /> Unsuitable<br />\
    <img src="styles/legend/SUITABILITY_0_1.png" /> Marginally Suitable<br />\
    <img src="styles/legend/SUITABILITY_0_2.png" /> Suitable<br />\
    <img src="styles/legend/SUITABILITY_0_3.png" /> Very Suitable<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/SUITABILITY_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [3772361.871489, -523259.390431, 4666384.276193, 605983.372836]
        })
    });
var format_MajorWaterbodies_1 = new ol.format.GeoJSON();
var features_MajorWaterbodies_1 = format_MajorWaterbodies_1.readFeatures(json_MajorWaterbodies_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MajorWaterbodies_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MajorWaterbodies_1.addFeatures(features_MajorWaterbodies_1);
var lyr_MajorWaterbodies_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MajorWaterbodies_1, 
                style: style_MajorWaterbodies_1,
                popuplayertitle: 'Major Waterbodies',
                interactive: true,
                title: '<img src="styles/legend/MajorWaterbodies_1.png" /> Major Waterbodies'
            });
var format_counties_2 = new ol.format.GeoJSON();
var features_counties_2 = format_counties_2.readFeatures(json_counties_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_counties_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_counties_2.addFeatures(features_counties_2);
var lyr_counties_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_counties_2, 
                style: style_counties_2,
                popuplayertitle: 'counties',
                interactive: true,
                title: '<img src="styles/legend/counties_2.png" /> counties'
            });
var format_CountryBoundary_3 = new ol.format.GeoJSON();
var features_CountryBoundary_3 = format_CountryBoundary_3.readFeatures(json_CountryBoundary_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CountryBoundary_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CountryBoundary_3.addFeatures(features_CountryBoundary_3);
var lyr_CountryBoundary_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CountryBoundary_3, 
                style: style_CountryBoundary_3,
                popuplayertitle: 'Country Boundary',
                interactive: false,
                title: '<img src="styles/legend/CountryBoundary_3.png" /> Country Boundary'
            });

lyr_SUITABILITY_0.setVisible(true);lyr_MajorWaterbodies_1.setVisible(true);lyr_counties_2.setVisible(true);lyr_CountryBoundary_3.setVisible(true);
var layersList = [lyr_SUITABILITY_0,lyr_MajorWaterbodies_1,lyr_counties_2,lyr_CountryBoundary_3];
lyr_MajorWaterbodies_1.set('fieldAliases', {'LCID': 'LCID', 'LANDCOVER': 'LANDCOVER', });
lyr_counties_2.set('fieldAliases', {'adm1_name': 'adm1_name', 'adm1_name1': 'adm1_name1', 'adm1_name2': 'adm1_name2', 'adm1_name3': 'adm1_name3', 'adm1_pcode': 'adm1_pcode', 'adm0_name': 'adm0_name', 'adm0_name1': 'adm0_name1', 'adm0_name2': 'adm0_name2', 'adm0_name3': 'adm0_name3', 'adm0_pcode': 'adm0_pcode', 'valid_on': 'valid_on', 'valid_to': 'valid_to', 'area_sqkm': 'area_sqkm', 'cod_versio': 'cod_versio', 'lang': 'lang', 'lang1': 'lang1', 'lang2': 'lang2', 'lang3': 'lang3', 'adm1_ref_n': 'adm1_ref_n', 'center_lat': 'center_lat', 'center_lon': 'center_lon', });
lyr_CountryBoundary_3.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'ADM0_EN': 'ADM0_EN', 'ADM0_PCODE': 'ADM0_PCODE', 'ADM0_REF': 'ADM0_REF', 'ADM0ALT1EN': 'ADM0ALT1EN', 'ADM0ALT2EN': 'ADM0ALT2EN', 'date': 'date', 'validOn': 'validOn', 'validTo': 'validTo', });
lyr_MajorWaterbodies_1.set('fieldImages', {'LCID': '', 'LANDCOVER': '', });
lyr_counties_2.set('fieldImages', {'adm1_name': '', 'adm1_name1': '', 'adm1_name2': '', 'adm1_name3': '', 'adm1_pcode': '', 'adm0_name': '', 'adm0_name1': '', 'adm0_name2': '', 'adm0_name3': '', 'adm0_pcode': '', 'valid_on': '', 'valid_to': '', 'area_sqkm': '', 'cod_versio': '', 'lang': '', 'lang1': '', 'lang2': '', 'lang3': '', 'adm1_ref_n': '', 'center_lat': '', 'center_lon': '', });
lyr_CountryBoundary_3.set('fieldImages', {'Shape_Leng': '', 'Shape_Area': '', 'ADM0_EN': '', 'ADM0_PCODE': '', 'ADM0_REF': '', 'ADM0ALT1EN': '', 'ADM0ALT2EN': '', 'date': '', 'validOn': '', 'validTo': '', });
lyr_MajorWaterbodies_1.set('fieldLabels', {'LCID': 'no label', 'LANDCOVER': 'no label', });
lyr_counties_2.set('fieldLabels', {'adm1_name': 'header label - visible with data', 'adm1_name1': 'no label', 'adm1_name2': 'no label', 'adm1_name3': 'no label', 'adm1_pcode': 'no label', 'adm0_name': 'header label - visible with data', 'adm0_name1': 'no label', 'adm0_name2': 'no label', 'adm0_name3': 'no label', 'adm0_pcode': 'no label', 'valid_on': 'no label', 'valid_to': 'no label', 'area_sqkm': 'no label', 'cod_versio': 'no label', 'lang': 'no label', 'lang1': 'no label', 'lang2': 'no label', 'lang3': 'no label', 'adm1_ref_n': 'no label', 'center_lat': 'no label', 'center_lon': 'no label', });
lyr_CountryBoundary_3.set('fieldLabels', {'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'ADM0_EN': 'no label', 'ADM0_PCODE': 'no label', 'ADM0_REF': 'no label', 'ADM0ALT1EN': 'no label', 'ADM0ALT2EN': 'no label', 'date': 'no label', 'validOn': 'no label', 'validTo': 'no label', });
lyr_CountryBoundary_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});