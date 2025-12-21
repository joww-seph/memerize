let uploadedImage = null;
let currentTitle = '';
let currentMnemonic = '';

// Setup file upload
const uploadArea = document.getElementById('uploadArea');
const imageInput = document.getElementById('imageInput');
const uploadPrompt = document.getElementById('uploadPrompt');
const imagePreviewContainer = document.getElementById('imagePreviewContainer');
const imagePreview = document.getElementById('imagePreview');

uploadArea.addEventListener('click', () => imageInput.click());

uploadArea.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
  uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadArea.classList.remove('dragover');
  const files = e.dataTransfer.files;
  if (files.length > 0) {
    handleImageUpload(files[0]);
  }
});

imageInput.addEventListener('change', (e) => {
  if (e.target.files.length > 0) {
    handleImageUpload(e.target.files[0]);
  }
});

function handleImageUpload(file) {
  if (!file.type.startsWith('image/')) {
    alert('Please upload an image file!');
    return;
  }

  if (file.size > 10 * 1024 * 1024) {
    alert('Image size must be less than 10MB!');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    uploadedImage = new Image();
    uploadedImage.src = e.target.result;
    uploadedImage.onload = () => {
      imagePreview.src = e.target.result;
      uploadPrompt.classList.add('hidden');
      imagePreviewContainer.classList.remove('hidden');
    };
  };
  reader.readAsDataURL(file);
}

function removeImage() {
  uploadedImage = null;
  imageInput.value = '';
  uploadPrompt.classList.remove('hidden');
  imagePreviewContainer.classList.add('hidden');
}

async function generateMeme() {
  const title = document.getElementById('title').value.trim();
  const mnemonic = document.getElementById('mnemonic').value.trim();

  if (!title || !mnemonic) {
    alert('Please enter both title and mnemonic sentence!');
    return;
  }

  currentTitle = title;
  currentMnemonic = mnemonic;

  document.getElementById('initialForm').classList.add('hidden');
  document.getElementById('memePreview').classList.remove('hidden');
  
  const memeContainer = document.getElementById('memeContainer');
  memeContainer.innerHTML = '<div class="flex flex-col items-center justify-center h-64"><img src="loading.gif" alt="Loading..." class="w-100"><p class="mt-4 text-gray-600 font-medium"></p></div>';

  if (uploadedImage) {
    await drawMemeWithImage(uploadedImage, title, mnemonic);
  } else {
    await generateAndDrawMeme(title, mnemonic);
  }
}

async function generateAndDrawMeme(title, mnemonic) {
  try {
    const prompt = `illustration of: ${mnemonic}. cartoon style, funny, colorful, simple, meme-worthy`;
    const seed = Math.floor(Math.random() * 9999);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=800&height=800&seed=${seed}&format=png`;

    const img = new Image();
    img.crossOrigin = "Anonymous";
    
    await new Promise((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Failed to generate image'));
      img.src = imageUrl;
    });

    const memeContainer = document.getElementById('memeContainer');
    memeContainer.innerHTML = '<canvas id="memeCanvas" class="w-full rounded-lg shadow-lg"></canvas>';
    
    drawMemeWithImage(img, title, mnemonic);

  } catch (err) {
    console.error("Image generation failed:", err);
    alert('Failed to generate image. Please try uploading your own image.');
    resetForm();
  }
}

function drawMemeWithImage(img, title, mnemonic) {
  const memeContainer = document.getElementById('memeContainer');
  memeContainer.innerHTML = '<canvas id="memeCanvas" class="w-full rounded-lg shadow-lg"></canvas>';
  
  const canvas = document.getElementById('memeCanvas');
  const ctx = canvas.getContext('2d');

  canvas.width = 800;
  canvas.height = 800;

  // Draw the image
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // Draw title at top
  drawMemeTextWithMaxWidth(ctx, title.toUpperCase(), canvas.width / 2, 80, 60, canvas.width * 0.9);
  
  // Draw mnemonic at bottom
  drawMemeTextWithMaxWidth(ctx, mnemonic.toUpperCase(), canvas.width / 2, canvas.height - 80, 45, canvas.width * 0.9);
}

function drawMemeTextWithMaxWidth(ctx, text, x, y, fontSize, maxWidth) {
  ctx.font = `900 ${fontSize}px Impact, Arial Black, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const words = text.split(' ');
  let lines = [];
  let currentLine = '';

  for (let word of words) {
    const testLine = currentLine + (currentLine ? ' ' : '') + word;
    const metrics = ctx.measureText(testLine);

    if (metrics.width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);

  const lineHeight = fontSize * 1.1;
  const startY = y - ((lines.length - 1) * lineHeight) / 2;

  lines.forEach((line, index) => {
    const lineY = startY + (index * lineHeight);
    
    // Draw black outline
    ctx.strokeStyle = 'black';
    ctx.lineWidth = fontSize / 8;
    ctx.lineJoin = 'round';
    ctx.strokeText(line, x, lineY);
    
    // Draw white text
    ctx.fillStyle = 'white';
    ctx.fillText(line, x, lineY);
  });
}

function exportMeme() {
  const canvas = document.getElementById('memeCanvas');
  const link = document.createElement('a');
  link.download = 'my-mnemonic-meme.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function resetForm() {
  document.getElementById('initialForm').classList.remove('hidden');
  document.getElementById('memePreview').classList.add('hidden');
  document.getElementById('title').value = '';
  document.getElementById('mnemonic').value = '';
  removeImage();
  currentTitle = '';
  currentMnemonic = '';
}