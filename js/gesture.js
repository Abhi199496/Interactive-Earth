// Hand gesture tracking with MediaPipe
const videoElement = document.createElement('video');
videoElement.style.display = "none";
document.body.appendChild(videoElement);

const hands = new Hands({locateFile: (file) => {
  return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
}});
hands.setOptions({ maxNumHands: 1, modelComplexity: 1 });
hands.onResults(results => {
  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    const hand = results.multiHandLandmarks[0];
    const indexFinger = hand[8];
    window.earth.rotation.y = indexFinger.x * 10;
    window.earth.rotation.x = -indexFinger.y * 10;
  }
});

const cameraUtils = new Camera(videoElement, {
  onFrame: async () => { await hands.send({image: videoElement}); },
  width: 640, height: 480
});
cameraUtils.start();