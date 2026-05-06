export default function animationLoop(tickFn) {
  function loop() {
    tickFn()
    requestAnimationFrame(loop)
  }
  loop()
}