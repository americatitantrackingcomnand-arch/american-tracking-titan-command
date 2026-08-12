document.getElementById("trackingForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const number = document.getElementById("trackingNumber").value.trim();
  const result = document.getElementById("result");

  if (number.toUpperCase() === "ATC123456") {
    result.innerHTML = `
      <strong>Demo shipment found.</strong><br>
      Status: In transit<br>
      Last update: Demo location<br>
      <small>This is demonstration data. Connect the site to your real tracking system before using it with customers.</small>
    `;
  } else {
    result.innerHTML = `
      <strong>No demo shipment found.</strong><br>
      Try <strong>ATC123456</strong> to see how the tracking display works.
    `;
  }
});
