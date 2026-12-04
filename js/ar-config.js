/* AR configuration. Units are centimetres. */
window.AR_CONFIG = {
  markerSizeCm: 4,

  // offsetCm = vector from the marker centre to the centre of the overlay
  //            (x to the right, y downward, in the marker's own plane).
  // The tested marker centres are about 13.6 cm apart; symmetric offsets keep
  // the overlay in the same place when tracking switches between them.
  markers: {
    top:    { pattern: 'markers/patt.hiro',  offsetCm: { x: 0, y: 6.8 } },
    bottom: { pattern: 'markers/patt.kanji', offsetCm: { x: 0, y: -6.8 } }
  },

  // Prefer the upper target while both valve targets are in view.
  preferMarker: 'top',

  scripts: ['vendor/aframe.min.js', 'vendor/aframe-ar.js'],
  cameraParamsUrl: 'vendor/camera_para.dat'
};
