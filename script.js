const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const link = document.createElement("a");
  link.href = "download/download.zip";
  link.download = "download.zip";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  console.log("Download started");
});