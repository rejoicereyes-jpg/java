function upDate(previewPic) {
  // Step 3.1-3.2: check the event fires and inspect the image
  console.log("upDate triggered");
  console.log("alt:", previewPic.alt);
  console.log("src:", previewPic.src);

  var imageDiv = document.getElementById("image");

  // Step 3.3: change the text to the image's alt text
  imageDiv.innerHTML = previewPic.alt;

  // Step 3.5: change the background image to the hovered image
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
  console.log("undo triggered");

  var imageDiv = document.getElementById("image");

  // Step 4.1: reset the background image
  imageDiv.style.backgroundImage = "url('')";

  // Step 4.2: reset the text
  imageDiv.innerHTML = "Hover over an image below to display here.";
}
