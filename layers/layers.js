var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_riga_churches_1 = new ol.format.GeoJSON();
var features_riga_churches_1 = format_riga_churches_1.readFeatures(json_riga_churches_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_riga_churches_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_riga_churches_1.addFeatures(features_riga_churches_1);
var lyr_riga_churches_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_riga_churches_1, 
                style: style_riga_churches_1,
                popuplayertitle: 'riga_churches',
                interactive: true,
                title: '<img src="styles/legend/riga_churches_1.png" /> riga_churches'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_riga_churches_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_riga_churches_1];
lyr_riga_churches_1.set('fieldAliases', {'fid': 'fid', 'Church': 'Church', 'Denomination': 'Denomination', });
lyr_riga_churches_1.set('fieldImages', {'fid': 'TextEdit', 'Church': 'TextEdit', 'Denomination': 'TextEdit', });
lyr_riga_churches_1.set('fieldLabels', {'fid': 'no label', 'Church': 'no label', 'Denomination': 'no label', });
lyr_riga_churches_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});