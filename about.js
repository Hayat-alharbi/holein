let scale = 1;

function zoomIn() {
  if (scale < 2) {
    scale += 0.1;
    document.getElementById("zoomArea").style.transform =
      `scale(${scale})`;
  }
}

function zoomOut() {
  if (scale > 0.5) {
    scale -= 0.1;
    document.getElementById("zoomArea").style.transform =
      `scale(${scale})`;
  }
}
