"use strict";

// Desktop application download link
const DESKTOP_DOWNLOAD_URL =
  "https://api.files.link/v1/p/09c92f1c-be95-4797-8c44-b90730715995";

// Wait until the HTML document has loaded
document.addEventListener("DOMContentLoaded", () => {

  // Select every button with the data-download attribute
  document.querySelectorAll("[data-download]").forEach((button) => {

    // Add a click event to each download button
    button.addEventListener("click", () => {

      // Redirect the browser to the download link
      window.location.assign(DESKTOP_DOWNLOAD_URL);

    });

  });

});