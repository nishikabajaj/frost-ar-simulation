/* AR configuration. Units are centimetres. */
window.AR_CONFIG = {
  markerSizeCm: 4,

  // offsetCm = vector from the marker centre to the centre of the overlay
  //            (x to the right, y downward, in the marker's own plane).
  // These initial offsets place the overlay centre between the valve markers.
  markers: {
    top:    { pattern: 'markers/patt.hiro',  offsetCm: { x: 0, y: 11.3 } },
    bottom: { pattern: 'markers/patt.kanji', offsetCm: { x: 0, y: -8.1 } }
  },

  // Prefer the upper target while both valve targets are in view.
  preferMarker: 'top',

  scripts: ['vendor/aframe.min.js', 'vendor/aframe-ar.js'],
  cameraParamsUrl: 'vendor/camera_para.dat'
};
