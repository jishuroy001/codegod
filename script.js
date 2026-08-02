const TARGET_BYTES = 200 * 1000;
const MAX_START_DIMENSION = 2600;
const MIN_DIMENSION = 160;
const OUTPUT_FORMATS = {
  jpeg: {
    label: "JPG",
    extension: "jpg",
    mime: "image/jpeg",
    supportsQuality: true,
    fallbackQuality: 0.22,
    help: "Best compatibility and small photo files.",
  },
  png: {
    label: "PNG",
    extension: "png",
    mime: "image/png",
    supportsQuality: false,
    help: "Lossless output. It may need smaller dimensions to fit under 200 KB.",
  },
  webp: {
    label: "WebP",
    extension: "webp",
    mime: "image/webp",
    supportsQuality: true,
    fallbackQuality: 0.18,
    help: "Usually the smallest file with strong visual quality.",
  },
};

const photoInput = document.querySelector("#photo-input");
const dropZone = document.querySelector("#drop-zone");
const progressCard = document.querySelector("#progress-card");
const progressLabel = document.querySelector("#progress-label");
const progressPercent = document.querySelector("#progress-percent");
const progressBar = document.querySelector("#progress-bar");
const statusMessage = document.querySelector("#status-message");
const sizeMeter = document.querySelector("#size-meter");
const originalSizeEl = document.querySelector("#original-size");
const compressedSizeEl = document.querySelector("#compressed-size");
const originalPreview = document.querySelector("#original-preview");
const compressedPreview = document.querySelector("#compressed-preview");
const originalDetails = document.querySelector("#original-details");
const compressedDetails = document.querySelector("#compressed-details");
const outputFormat = document.querySelector("#output-format");
const formatHelp = document.querySelector("#format-help");
const downloadButton = document.querySelector("#download-button");
const resetButton = document.querySelector("#reset-button");
const resultTitle = document.querySelector("#result-title");
const savingsValue = document.querySelector("#savings-value");
const dimensionValue = document.querySelector("#dimension-value");
const qualityLabel = document.querySelector("#quality-label");
const qualityValue = document.querySelector("#quality-value");
const fileNameValue = document.querySelector("#file-name-value");
const toastEl = document.querySelector("#toast");

let originalUrl = "";
let compressedUrl = "";
let compressedBlob = null;
let compressedName = "compressed-photo.jpg";
let currentFile = null;
let activeJob = 0;

function getSelectedFormat() {
  return OUTPUT_FORMATS[outputFormat.value] || OUTPUT_FORMATS.jpeg;
}

function updateFormatUi() {
  const format = getSelectedFormat();
  formatHelp.textContent = format.help;
  qualityLabel.textContent = format.supportsQuality
    ? `${format.label} quality`
    : `${format.label} compression`;
  downloadButton.textContent = `Download ${format.label} photo`;
}

function formatBytes(bytes) {
  if (!bytes) return "0 KB";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDimensions(width, height) {
  return `${Math.round(width)} x ${Math.round(height)} px`;
}

function setProgress(percent, label = "Compressing") {
  const clamped = Math.max(0, Math.min(percent, 100));
  progressCard.hidden = false;
  progressLabel.textContent = label;
  progressPercent.textContent = `${Math.round(clamped)}%`;
  progressBar.style.width = `${clamped}%`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toastEl.classList.remove("show"), 1800);
}

function clearUrl(url) {
  if (url) URL.revokeObjectURL(url);
}

function setPreview(image, url) {
  image.src = url;
  image.closest(".preview-frame").classList.add("has-image");
}

function clearPreview(image) {
  image.removeAttribute("src");
  image.closest(".preview-frame").classList.remove("has-image");
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("This browser could not create the image file."));
          return;
        }

        if (blob.type && blob.type !== type) {
          reject(new Error("This browser does not support the selected image format."));
          return;
        }

        resolve(blob);
      },
      type,
      quality,
    );
  });
}

function readImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => resolve({ image, url });
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("This file could not be opened as an image."));
    };

    image.src = url;
  });
}

function getOutputName(fileName, extension) {
  const cleanName = fileName.replace(/\.[^/.]+$/, "").replace(/[^\w-]+/g, "-");
  const baseName = cleanName || "photo";
  return `${baseName}-under-200kb.${extension}`;
}

function drawToCanvas(image, width, height, preserveTransparency) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { alpha: preserveTransparency });

  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  if (!preserveTransparency) {
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  context.drawImage(image, 0, 0, canvas.width, canvas.height);

  return canvas;
}

async function findBestBlob(canvas, format) {
  let low = 0.24;
  let high = 0.92;
  let best = null;

  for (let index = 0; index < 8; index += 1) {
    const quality = (low + high) / 2;
    const blob = await canvasToBlob(canvas, format.mime, quality);

    if (blob.size <= TARGET_BYTES) {
      best = { blob, quality };
      low = quality;
    } else {
      high = quality;
    }
  }

  return best;
}

async function compressImage(image, format, onProgress) {
  const longestSide = Math.max(image.naturalWidth, image.naturalHeight);
  const startScale =
    longestSide > MAX_START_DIMENSION ? MAX_START_DIMENSION / longestSide : 1;

  let width = image.naturalWidth * startScale;
  let height = image.naturalHeight * startScale;
  let smallest = null;
  const attempts = 18;

  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const progress = 8 + (attempt / attempts) * 84;
    onProgress(progress);

    const canvas = drawToCanvas(image, width, height, format.mime !== "image/jpeg");

    if (!format.supportsQuality) {
      const blob = await canvasToBlob(canvas, format.mime);
      const losslessResult = {
        blob,
        quality: null,
        width: canvas.width,
        height: canvas.height,
      };

      if (!smallest || blob.size < smallest.blob.size) {
        smallest = losslessResult;
      }

      if (blob.size <= TARGET_BYTES) return losslessResult;
    } else {
      const result = await findBestBlob(canvas, format);
      const fallbackBlob = await canvasToBlob(
        canvas,
        format.mime,
        format.fallbackQuality,
      );

      if (!smallest || fallbackBlob.size < smallest.blob.size) {
        smallest = {
          blob: fallbackBlob,
          quality: format.fallbackQuality,
          width: canvas.width,
          height: canvas.height,
        };
      }

      if (result) {
        return {
          blob: result.blob,
          quality: result.quality,
          width: canvas.width,
          height: canvas.height,
        };
      }
    }

    if (Math.max(width, height) <= MIN_DIMENSION) break;

    width *= 0.82;
    height *= 0.82;

    await new Promise((resolve) => window.setTimeout(resolve, 0));
  }

  if (smallest && smallest.blob.size <= TARGET_BYTES) return smallest;
  throw new Error("This image could not be compressed under 200 KB.");
}

function resetResultDetails() {
  const format = getSelectedFormat();
  compressedBlob = null;
  compressedName = `compressed-photo.${format.extension}`;
  clearUrl(compressedUrl);
  compressedUrl = "";

  compressedSizeEl.textContent = "0 KB";
  compressedDetails.textContent = "Waiting for upload";
  resultTitle.textContent = "Ready";
  savingsValue.textContent = "0%";
  dimensionValue.textContent = "-";
  qualityValue.textContent = "-";
  fileNameValue.textContent = "-";
  sizeMeter.style.width = "0";
  sizeMeter.parentElement.classList.remove("warning");
  downloadButton.disabled = true;
  clearPreview(compressedPreview);
}

function resetAll() {
  activeJob += 1;
  currentFile = null;
  photoInput.value = "";
  clearUrl(originalUrl);
  originalUrl = "";

  resetResultDetails();
  clearPreview(originalPreview);
  progressCard.hidden = true;
  originalSizeEl.textContent = "0 KB";
  originalDetails.textContent = "No photo selected";
  statusMessage.textContent = "Choose a photo to start compressing.";
  resetButton.disabled = true;
}

function renderSuccess(file, result) {
  const format = getSelectedFormat();
  compressedBlob = result.blob;
  compressedName = getOutputName(file.name, format.extension);
  clearUrl(compressedUrl);
  compressedUrl = URL.createObjectURL(result.blob);
  setPreview(compressedPreview, compressedUrl);

  const savings = Math.max(0, 1 - result.blob.size / file.size);
  const percentOfTarget = Math.min((result.blob.size / TARGET_BYTES) * 100, 100);

  compressedSizeEl.textContent = formatBytes(result.blob.size);
  compressedDetails.textContent = `${formatBytes(result.blob.size)} - ${formatDimensions(
    result.width,
    result.height,
  )}`;
  resultTitle.textContent = "Under 200 KB";
  savingsValue.textContent = `${Math.round(savings * 100)}%`;
  dimensionValue.textContent = formatDimensions(result.width, result.height);
  qualityValue.textContent =
    result.quality === null ? "Lossless" : `${Math.round(result.quality * 100)}%`;
  fileNameValue.textContent = compressedName;
  sizeMeter.style.width = `${percentOfTarget}%`;
  sizeMeter.parentElement.classList.toggle("warning", result.blob.size > TARGET_BYTES);
  statusMessage.textContent = `Done. Your photo is ${formatBytes(result.blob.size)} and ready to download.`;
  downloadButton.disabled = false;
  resetButton.disabled = false;
}

async function handleFile(file) {
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    showToast("Please choose an image file");
    return;
  }

  currentFile = file;
  const format = getSelectedFormat();
  const jobId = activeJob + 1;
  activeJob = jobId;
  resetResultDetails();
  resetButton.disabled = false;
  statusMessage.textContent = "Opening your photo...";
  originalSizeEl.textContent = formatBytes(file.size);
  originalDetails.textContent = "Loading preview...";
  fileNameValue.textContent = file.name;
  setProgress(4, "Opening");

  try {
    clearUrl(originalUrl);
    const { image, url } = await readImage(file);

    if (jobId !== activeJob) {
      URL.revokeObjectURL(url);
      return;
    }

    originalUrl = url;
    setPreview(originalPreview, originalUrl);
    originalDetails.textContent = `${formatBytes(file.size)} - ${formatDimensions(
      image.naturalWidth,
      image.naturalHeight,
    )}`;
    statusMessage.textContent = "Compressing toward the 200 KB target...";

    const result = await compressImage(image, format, (progress) => {
      if (jobId === activeJob) setProgress(progress);
    });

    if (jobId !== activeJob) return;

    setProgress(100, "Complete");
    renderSuccess(file, result);
    showToast("Photo is under 200 KB");

    window.setTimeout(() => {
      if (jobId === activeJob) progressCard.hidden = true;
    }, 900);
  } catch (error) {
    if (jobId !== activeJob) return;

    progressCard.hidden = true;
    resultTitle.textContent = "Try another";
    statusMessage.textContent = error.message;
    compressedDetails.textContent = "Compression failed";
    showToast(error.message);
  }
}

photoInput.addEventListener("change", () => {
  handleFile(photoInput.files[0]);
});

outputFormat.addEventListener("change", () => {
  updateFormatUi();

  if (currentFile) {
    handleFile(currentFile);
    showToast(`Creating ${getSelectedFormat().label} file`);
  } else {
    resetResultDetails();
  }
});

["dragenter", "dragover"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.add("drag-over");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.remove("drag-over");
  });
});

dropZone.addEventListener("drop", (event) => {
  const file = event.dataTransfer.files[0];
  handleFile(file);
});

downloadButton.addEventListener("click", () => {
  if (!compressedBlob) {
    showToast("Compress a photo first");
    return;
  }

  const link = document.createElement("a");
  link.href = compressedUrl;
  link.download = compressedName;
  document.body.append(link);
  link.click();
  link.remove();
  showToast("Download started");
});

resetButton.addEventListener("click", resetAll);

window.addEventListener("beforeunload", () => {
  clearUrl(originalUrl);
  clearUrl(compressedUrl);
});

updateFormatUi();
