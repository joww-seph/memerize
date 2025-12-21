const memeTemplates = {
  default: {
    name: "AI Generated Magic",
    image: "default.png",
    drawFunction: "drawDefault"
  },
  distracted: {
    name: "Distracted Boyfriend",
    image: "template1.jpg",
    drawFunction: "drawDistractedBoyfriend"
  },
  drake: {
    name: "Drake Hotline Bling",
    image: "template2.jpg",
    drawFunction: "drawDrakeHotlineBling"
  },
  brain: {
    name: "Expanding Brain",
    image: "template3.jpg",
    drawFunction: "drawExpandingBrain"
  },
  spiderman: {
    name: "Spiderman Pointing",
    image: "template4.jpg",
    drawFunction: "drawSpiderman"
  },
  cat: {
    name: "Woman Yelling at Cat",
    image: "template5.jpg",
    drawFunction: "drawWomanCat"
  },
  buttons: {
    name: "Two Buttons",
    image: "template6.jpg",
    drawFunction: "drawTwoButtons"
  },
  exit: {
    name: "Car Exit Ramp",
    image: "template7.jpg",
    drawFunction: "drawExitRamp"
  },
  astronaut: {
    name: "Always Has Been",
    image: "template8.jpg",
    drawFunction: "drawAlwaysHasBeen"
  },
  roque: {
    name: "Harry Roque",
    image: "template9.png",
    drawFunction: "drawHarryRoque"
  },
  happy: {
    name: "Happy Yarn?",
    image: "template10.jpg",
    drawFunction: "drawHappyYarn"
  },
  sides: {
    name: "Two Sides",
    image: "template11.jpg",
    drawFunction: "drawTwoSides"
  },
  mimiyuh: {
    name: "Mimiyuhhhhh",
    image: "template12.jpg",
    drawFunction: "drawMiddle"
  },
  oa: {
    name: "Si OA at Nonchalant",
    image: "template13.jpg",
    drawFunction: "drawOaNonchalant"
  },
  gun: {
    name: "Holdap To!!!",
    image: "template14.jpg",
    drawFunction: "drawGun"
  },
  love: {
    name: "I Love You",
    image: "template15.jpg",
    drawFunction: "drawMiddle"
  },
  love2: {
    name: "I Love You Too",
    image: "template16.jpg",
    drawFunction: "drawMiddle"
  },
  ryzza: {
    name: "Shocked Ryzza",
    image: "template17.jpg",
    drawFunction: "drawMiddle"
  },
  suntukan: {
    name: "Suntukan Oh",
    image: "template18.jpg",
    drawFunction: "drawMiddle"
  },
  esnyr: {
    name: "Esnyr",
    image: "template19.jpg",
    drawFunction: "drawMiddle"
  },
  yassi: {
    name: "Yassss Pray",
    image: "template20.jpg",
    drawFunction: "drawMiddle"
  },
  jollibee: {
    name: "Jollibee",
    image: "template21.jpg",
    drawFunction: "drawMiddle"
  },
  cardo: {
    name: "Cardo Dalisay",
    image: "template22.jpg",
    drawFunction: "drawMiddle"
  },
  alden: {
    name: "Kung Tayo Talagaa~",
    image: "template23.jpg",
    drawFunction: "drawMiddle"
  },
  showtime: {
    name: "It'ssss Showtime",
    image: "template24.jpg",
    drawFunction: "drawMiddle"
  },
  haircut: {
    name: "Haircut Daw",
    image: "template25.jpg",
    drawFunction: "drawMiddle"
  },
  kris: {
    name: "Because...",
    image: "template26.jpg",
    drawFunction: "drawMiddle"
  },
  mars: {
    name: "Paboritong Mars",
    image: "template27.jpg",
    drawFunction: "drawMiddle"
  },
  keratin: {
    name: "Keratin??!",
    image: "template28.jpg",
    drawFunction: "drawKeratin"
  },
  maris: {
    name: "Maris Racal",
    image: "template29.jpg",
    drawFunction: "drawMiddle"
  },
  kalbo: {
    name: "Kalbo Era",
    image: "template30.jpg",
    drawFunction: "drawMiddle"
  },
  ngiti: {
    name: "Yiee Ngingiti Na Yann",
    image: "template31.png",
    drawFunction: "drawHarryRoque"
  },
  sierra: {
    name: "Sierra Madre",
    image: "template32.png",
    drawFunction: "drawWomanCat"
  },
};

let currentTitle = '';
let currentItems = [];
let selectedTemplate = null;

function openTemplateModal() {
  const title = document.getElementById('title').value.trim();
  const itemsInput = document.getElementById('items').value.trim();

  if (!title || !itemsInput) {
    alert('Please enter both title and items!');
    return;
  }

  const items = itemsInput.includes(',') 
    ? itemsInput.split(',').map(i => i.trim()).filter(i => i)
    : itemsInput.split(/\n+/).map(i => i.trim()).filter(i => i);

  if (items.length === 0) {
    alert('Please enter at least one item!');
    return;
  }

  currentTitle = title;
  currentItems = items;

  const templateGrid = document.getElementById('templateGrid');
  templateGrid.innerHTML = '';

  Object.keys(memeTemplates).forEach(key => {
    const template = memeTemplates[key];
    const card = document.createElement('div');
    card.className = 'template-card bg-white rounded-xl overflow-hidden border-3 border-purple-300 cursor-pointer hover:border-purple-600 shadow-lg';
    card.onclick = () => selectTemplate(key);
    
    if (template.image) {
      card.innerHTML = `
        <div class="relative group">
          <img src="${template.image}" alt="${template.name}" class="w-full h-48 object-cover">
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-3">
            <h3 class="font-bold text-lg text-white">${template.name}</h3>
          </div>
        </div>
      `;
    } else {
      card.innerHTML = `
        <div class="relative group h-48 bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400 flex flex-col items-center justify-center">
          <div class="text-6xl mb-2">${template.emoji}</div>
          <h3 class="font-bold text-xl text-white">${template.name}</h3>
        </div>
      `;
    }
    
    templateGrid.appendChild(card);
  });

  document.getElementById('templateModal').classList.remove('hidden');
}

function closeTemplateModal() {
  document.getElementById('templateModal').classList.add('hidden');
}

function selectTemplate(templateKey) {
  selectedTemplate = templateKey;
  closeTemplateModal();
  generateMeme();
}

async function generateMeme() {
  document.getElementById('initialForm').classList.add('hidden');
  document.getElementById('memePreview').classList.remove('hidden');
  
  const memeContainer = document.getElementById('memeContainer');
  memeContainer.innerHTML = '<div class="flex flex-col items-center justify-center h-64"><img src="loading.gif" alt="Loading..." class="w-100"><p class="mt-4 text-gray-600 font-medium"></p></div>';

  const template = memeTemplates[selectedTemplate];
  const mnemonic = await createMnemonic(currentItems, selectedTemplate, currentTitle);

  if (selectedTemplate === 'default') {
    await drawDefault(currentTitle, currentItems, mnemonic);
  } else {
    await drawMemeWithTemplate(currentTitle, currentItems, mnemonic, template, selectedTemplate);
  }
}

async function createMnemonic(items, templateKey, title) {
  const firstLetters = items.map(item => item[0].toUpperCase()).join('');
  
  // Get template context for better mnemonic generation
  const template = memeTemplates[templateKey];
  let templateContext = '';
  
  switch(templateKey) {
    case 'default':
      templateContext = 'Create a visual, descriptive mnemonic that would make a good illustration.';
      break;
    case 'distracted':
      templateContext = 'Create a mnemonic about being distracted or tempted by something better.';
      break;
    case 'drake':
      templateContext = 'Create a mnemonic that contrasts rejecting something bad with approving something good.';
      break;
    case 'brain':
      templateContext = 'Create a mnemonic that shows increasing levels of intelligence or enlightenment.';
      break;
    case 'spiderman':
      templateContext = 'Create a mnemonic about two similar things pointing at each other or being identical.';
      break;
    case 'cat':
      templateContext = 'Create a mnemonic about confusion, misunderstanding, or two opposing viewpoints.';
      break;
    case 'buttons':
      templateContext = 'Create a mnemonic about making a difficult choice or decision.';
      break;
    case 'exit':
      templateContext = 'Create a mnemonic about choosing an alternative path or taking a shortcut.';
      break;
    case 'astronaut':
      templateContext = 'Create a mnemonic revealing a surprising truth, like "always has been".';
      break;
    case 'roque':
      templateContext = 'Create a mnemonic about being confused about something. Incorporate Tagalog words.';
      break;
    case 'happy':
      templateContext = 'Create a mnemonic about being sad but also happy. Incorporate Tagalog words.';
      break;
    case 'sides':
      templateContext = 'Create a mnemonic about fucking off. Incorporate Tagalog words.';
      break;
    case 'mimiyuh':
      templateContext = 'Create a mnemonic about being very veryyyy in love. Incorporate Tagalog words.';
      break;
    case 'oa':
      templateContext = 'Create a mnemonic about being very veryyyy over reacting to being sad. Incorporate Tagalog words.';
      break;
    case 'gun':
      templateContext = 'Create a mnemonic about threatening something with a water gun. Incorporate Tagalog words.';
      break;
    case 'love':
      templateContext = 'Create a mnemonic about being very veryyyy in love with an emo guy. Incorporate Tagalog words.';
      break;
    case 'love2':
      templateContext = 'Create a mnemonic about being very veryyyy in love with hearts. Incorporate Tagalog words.';
      break;
    case 'ryzza':
      templateContext = 'Create a mnemonic about being very very shocked. Incorporate Tagalog words.';
      break;
    case 'suntukan':
      templateContext = 'Create a mnemonic about punching someone due to anger. Incorporate Tagalog words.';
      break;
    case 'esnyr':
      templateContext = 'Create a mnemonic about being really disgusted on something. Incorporate Tagalog words.';
      break;
    case 'yassi':
      templateContext = 'Create a mnemonic about praying really really hard while crying. Incorporate Tagalog words.';
      break;
    case 'jollibee':
      templateContext = 'Create a mnemonic about being extremely shy. Incorporate Tagalog words.';
      break;
    case 'cardo':
      templateContext = 'Create a mnemonic about really really extreme situations like taking a huge shit. Incorporate Tagalog words.';
      break;
    case 'alden':
      templateContext = 'Create a mnemonic about having conflicted feelings like being happy but sad, being sad but happy in a humorous way. Incorporate Tagalog words.';
      break;
    case 'showtime':
      templateContext = 'Create a mnemonic about being very very happy in a humorous way. Incorporate Tagalog words.';
      break;
    case 'haircut':
      templateContext = 'Create a mnemonic about forcing to be happy on something you do not like as an emo in a humorous way. Incorporate Tagalog words.';
      break;
    case 'kris':
      templateContext = 'Create a mnemonic about being confused in a humorous way. Incorporate Tagalog words.';
      break;
    case 'mars':
      templateContext = 'Create a mnemonic about suddenly remembering something devious in a humorous way. Incorporate Tagalog words.';
      break;
    case 'keratin':
      templateContext = 'Create a mnemonic about exaggerating something in a humorous way. Use a really deep English word at the end of the sentence.';
      break;
    case 'maris':
      templateContext = 'Create a mnemonic about giving someone a really bad attitude in a humorous way. Incorporate Tagalog words.';
      break;
    case 'kalbo':
      templateContext = 'Create a mnemonic about being bald in a humorous way like being in a kalbo era. Incorporate Tagalog words.';
      break;
    case 'ngiti':
      templateContext = 'Create a mnemonic about being almost happy. Incorporate Tagalog words.';
      break;
    case 'sierra':
      templateContext = 'Create a mnemonic about being a knockoff, cheap, or AI version of something. Incorporate Tagalog words.';
      break;
  }

  const wordCount = items.length;
  
  const prompt = `Create a memorable mnemonic sentence to remember the list: ${items.join(', ')} (topic: ${title}).

  Rules:
    - Use ONLY the first letters of each item: ${firstLetters}
    - Create ONE funny, memorable sentence using these initials in order
    - The mnemonic sentence must contain STRICTLY ${wordCount} words
    - ${templateContext}
    - Strictly return ONLY the mnemonic sentence, nothing else`;

  try {
    const API_KEY = CONFIG.GEMINI_API_KEY;
    
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-goog-api-key': API_KEY
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    const data = await response.json();
    
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      const mnemonicText = data.candidates[0].content.parts[0].text;
      
      let cleaned = mnemonicText.trim()
        .replace(/\*\*/g, '')  // Remove bold markdown
        .replace(/\*/g, '')    // Remove remaining asterisks
        .replace(/^["']|["']$/g, '')
        .replace(/\.$/, '')
        .replace(/\n/g, ' ')
        .trim();
      
      return cleaned;
    } else {
      throw new Error('Invalid response from Gemini API');
    }
  } catch (error) {
    console.error('Error generating mnemonic:', error);
    return firstLetters.split('').join(' ');
  }
}

async function drawMemeWithTemplate(title, items, mnemonic, template, templateKey) {
  return new Promise((resolve, reject) => {
    const memeImg = new Image();
    memeImg.crossOrigin = 'anonymous';
    memeImg.src = template.image;

    memeImg.onload = function() {
      const memeContainer = document.getElementById('memeContainer');
      memeContainer.innerHTML = '<canvas id="memeCanvas" class="w-full rounded-lg shadow-lg"></canvas>';
      
      const canvas = document.getElementById('memeCanvas');
      const ctx = canvas.getContext('2d');
      
      const aspectRatio = memeImg.width / memeImg.height;
      canvas.width = 800;
      canvas.height = canvas.width / aspectRatio;

      ctx.drawImage(memeImg, 0, 0, canvas.width, canvas.height);

      const drawFunctionName = template.drawFunction;
      if (window[drawFunctionName]) {
        window[drawFunctionName](ctx, canvas, title, items, mnemonic);
      }
      
      resolve();
    };

    memeImg.onerror = function() {
      reject(new Error('Failed to load meme image'));
      alert('Failed to load meme template. Please try another one.');
      resetForm();
    };
  });
}

async function drawDefault(title, items, mnemonic) {
  await findAndDisplayImage(mnemonic, title, items);
}

async function findAndDisplayImage(mnemonic, title, items) {
  try {
    const prompt = `illustration of: ${mnemonic}. cartoon style, funny, colorful, simple`;
    const seed = Math.floor(Math.random() * 9999);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=800&height=800&seed=${seed}&format=png`;

    const loader = new Image();
    loader.crossOrigin = "Anonymous";
    
    await new Promise((resolve, reject) => {
      loader.onload = () => resolve();
      loader.onerror = () => reject(new Error('Primary image failed'));
      loader.src = imageUrl;
    });

    const memeContainer = document.getElementById('memeContainer');
    memeContainer.innerHTML = '<canvas id="memeCanvas" class="w-full rounded-lg shadow-lg"></canvas>';
    drawMnemonicCard(loader, title, items, mnemonic);

  } catch (err) {
    console.warn("Pollinations failed — using fallback illustration.", err);

    try {
      const fallback = new Image();
      fallback.crossOrigin = "Anonymous";
      
      await new Promise((resolve, reject) => {
        fallback.onload = () => resolve();
        fallback.onerror = () => reject(new Error('Fallback image failed'));
        fallback.src = `https://api.dicebear.com/9.x/bottts/svg?seed=${encodeURIComponent(mnemonic)}`;
      });

      const memeContainer = document.getElementById('memeContainer');
      memeContainer.innerHTML = '<canvas id="memeCanvas" class="w-full rounded-lg shadow-lg"></canvas>';
      drawMnemonicCard(fallback, title, items, mnemonic);

    } catch (fallbackErr) {
      console.error("Fallback also failed, using no image:", fallbackErr);
      
      const memeContainer = document.getElementById('memeContainer');
      memeContainer.innerHTML = '<canvas id="memeCanvas" class="w-full rounded-lg shadow-lg"></canvas>';
      drawMnemonicCard(null, title, items, mnemonic);
    }
  }
}

function drawDistractedBoyfriend(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);
  
  const leftText = `${mnemonic}`;
  drawMemeTextMultiline(ctx, leftText, canvas.width * 0.30, canvas.height * 0.8, 30, canvas.width * 0.22);

  drawMemeText(ctx, 'ME', canvas.width * 0.55, canvas.height * 0.5, 42);

  const rightText = items.join(', ');
  drawMemeTextMultiline(ctx, rightText, canvas.width * 0.85, canvas.height * 0.65, 28, canvas.width * 0.25);
}

function drawDrakeHotlineBling(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);

  const topText = `Forgetting:\n${items.join(', ')}`;
  drawMemeTextMultiline(ctx, topText, canvas.width * 0.70, canvas.height * 0.25, 35, canvas.width * 0.35);

  const bottomText = `${mnemonic}`;
  drawMemeTextMultiline(ctx, bottomText, canvas.width * 0.70, canvas.height * 0.75, 35, canvas.width * 0.35);
}

function drawExpandingBrain(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);
  
  const firstLetters = items.map(item => item[0].toUpperCase()).join('');

  const topText = `${items.join(', ')}`;
  drawMemeTextMultiline(ctx, topText, canvas.width * 0.25, canvas.height * 0.20, 32, canvas.width * 0.35);

  drawMemeTextMultiline(ctx, firstLetters, canvas.width * 0.25, canvas.height * 0.50, 45, canvas.width * 0.35);

  const bottomText = `${mnemonic}`;
  drawMemeTextMultiline(ctx, bottomText, canvas.width * 0.25, canvas.height * 0.80, 32, canvas.width * 0.35);
}

function drawSpiderman(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);
  
  drawMemeTextMultiline(ctx, items.join(', '), canvas.width * 0.25, canvas.height * 0.5, 24, canvas.width * 0.2);
  
  drawMemeTextMultiline(ctx, `${mnemonic}`, canvas.width * 0.75, canvas.height * 0.6, 24, canvas.width * 0.2);
}

function drawWomanCat(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);
  
  const leftText = items.join(', ');
  drawMemeTextMultiline(ctx, `${leftText}!!!`, canvas.width * 0.25, canvas.height * 0.8, 24, canvas.width * 0.3);
  
  const rightText = `${mnemonic}`;
  drawMemeTextMultiline(ctx, rightText, canvas.width * 0.75, canvas.height * 0.8, 24, canvas.width * 0.3);
}

function drawTwoButtons(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);
  
  const leftText = items.join(', ');
  drawMemeTextMultiline(ctx, `Memorize ${leftText}`, canvas.width * 0.25, canvas.height * 0.35, 36, canvas.width * 0.3);
  
  const rightText = `${mnemonic}`;
  drawMemeTextMultiline(ctx, `Use mnemonic ${rightText}`, canvas.width * 0.75, canvas.height * 0.3, 36, canvas.width * 0.3);

  drawMemeTextMultiline(ctx, `ME`, canvas.width * 0.5, canvas.height * 0.85, 60, canvas.width * 0.3);
}

function drawExitRamp(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);
  
  drawMemeTextMultiline(ctx, items.join(', '), canvas.width * 0.3, canvas.height * 0.25, 24, canvas.width * 0.25);
  
  drawMemeTextMultiline(ctx, `${mnemonic}`, canvas.width * 0.6, canvas.height * 0.25, 26, canvas.width * 0.2);

  drawMemeTextMultiline(ctx, `ME`, canvas.width * 0.5, canvas.height * 0.85, 40, canvas.width * 0.3);
}

function drawAlwaysHasBeen(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);
  
  drawMemeTextMultiline(ctx, `${mnemonic}`, canvas.width * 0.3, canvas.height * 0.5, 26, canvas.width * 0.25);
  drawMemeTextMultiline(ctx, `Wait, it's all mnemonics???`, canvas.width * 0.5, canvas.height * 0.85, 24, canvas.width * 0.4);
  
  drawMemeTextMultiline(ctx, `Always has been`, canvas.width * 0.8, canvas.height * 0.6, 26, canvas.width * 0.25);
}

function drawHarryRoque(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);
  
  const leftText = items.join(', ');
  drawMemeTextMultiline(ctx, `${leftText}...`, canvas.width * 0.15, canvas.height * 0.8, 24, canvas.width * 0.3);

  const firstLetters = items.map(item => item[0].toUpperCase()).join('');
  drawMemeTextMultiline(ctx, `${firstLetters}???`, canvas.width * 0.5, canvas.height * 0.8, 24, canvas.width * 0.3);
  
  const rightText = `${mnemonic}`;
  drawMemeTextMultiline(ctx, `${rightText}??? ...`, canvas.width * 0.85, canvas.height * 0.8, 24, canvas.width * 0.3);
}

function drawHappyYarn(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);
  
  const leftText = items.join(', ');
  drawMemeTextMultiline(ctx, `${leftText} T_T`, canvas.width * 0.25, canvas.height * 0.8, 24, canvas.width * 0.3);
  
  const rightText = `${mnemonic}`;
  drawMemeTextMultiline(ctx, rightText, canvas.width * 0.75, canvas.height * 0.8, 24, canvas.width * 0.3);
}

function drawTwoSides(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);
  
  const leftText = items.join(', ');
  drawMemeTextMultiline(ctx, `${leftText}`, canvas.width * 0.25, canvas.height * 0.8, 24, canvas.width * 0.3);
  
  const rightText = `${mnemonic}`;
  drawMemeTextMultiline(ctx, rightText, canvas.width * 0.75, canvas.height * 0.8, 24, canvas.width * 0.3);
}

function drawOaNonchalant(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);
  
  const leftText = `${mnemonic}`;
  drawMemeTextMultiline(ctx, `${leftText}`, canvas.width * 0.25, canvas.height * 0.8, 24, canvas.width * 0.3);
  
  const rightText = items.join(', ');
  drawMemeTextMultiline(ctx, rightText, canvas.width * 0.75, canvas.height * 0.8, 24, canvas.width * 0.3);
}

function drawGun(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);
  
  const leftText = `${mnemonic}`;
  drawMemeTextMultiline(ctx, `${leftText}`, canvas.width * 0.75, canvas.height * 0.5, 24, canvas.width * 0.3);

  drawMemeTextMultiline(ctx, 'Me', canvas.width * 0.25, canvas.height * 0.5, 36, canvas.width * 0.3);
}

function drawMiddle(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);
  
  const leftText = `${mnemonic}`;
  drawMemeTextMultiline(ctx, `${leftText}`, canvas.width * 0.5, canvas.height * 0.9, 36, canvas.width * 0.9);
}

function drawKeratin(ctx, canvas, title, items, mnemonic) {
  drawMemeText(ctx, title.toUpperCase(), canvas.width / 2, 50, 48);

  const words = mnemonic.trim().split(/\s+/);
  const lastWord = words[words.length - 1];

  const repeated = `... ${lastWord.charAt(0).toUpperCase() + lastWord.slice(1)}?!`;
  const leftText = `${mnemonic} ${repeated}`;

  drawMemeTextMultiline(ctx, leftText, canvas.width * 0.5, canvas.height * 0.9, 36, canvas.width * 0.9);
}


function drawMnemonicCard(img, title, items, mnemonic) {
  const canvas = document.getElementById('memeCanvas');
  const ctx = canvas.getContext('2d');

  canvas.width = 800;
  canvas.height = 800;

  if (img) {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    
    drawMemeTextWithMaxWidth(ctx, title.toUpperCase(), canvas.width / 2, 80, 60, canvas.width * 0.9);
    
    drawMemeTextWithMaxWidth(ctx, mnemonic.toUpperCase(), canvas.width / 2, canvas.height - 80, 40, canvas.width * 0.9);
    
  } else {
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    drawMemeTextWithMaxWidth(ctx, title.toUpperCase(), canvas.width / 2, 80, 60, canvas.width * 0.9);
    
    drawMemeTextWithMaxWidth(ctx, mnemonic, canvas.width / 2, canvas.height - 80, 40, canvas.width * 0.9);
  }
}

function drawMemeTextMultiline(ctx, text, x, y, fontSize, maxWidth) {
  ctx.font = `bold ${fontSize}px Impact, Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const paragraphs = text.split('\n');
  let lines = [];

  for (let para of paragraphs) {
    const words = para.trim().split(' ').filter(Boolean);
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

    if (para !== paragraphs[paragraphs.length - 1]) {
      lines.push(''); 
    }
  }

  const lineHeight = fontSize * 1.2;
  const startY = y - ((lines.length - 1) * lineHeight) / 2;

  lines.forEach((line, index) => {
    const lineY = startY + (index * lineHeight);
    
    ctx.strokeStyle = 'black';
    ctx.lineWidth = fontSize / 12;
    ctx.strokeText(line, x, lineY);
    
    ctx.fillStyle = 'white';
    ctx.fillText(line, x, lineY);
  });
}

function drawMemeText(ctx, text, x, y, fontSize) {
  ctx.font = `bold ${fontSize}px Impact, Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  ctx.strokeStyle = 'black';
  ctx.lineWidth = fontSize / 12;
  ctx.strokeText(text, x, y);
  
  ctx.fillStyle = 'white';
  ctx.fillText(text, x, y);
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
    
    ctx.strokeStyle = 'black';
    ctx.lineWidth = fontSize / 8;
    ctx.lineJoin = 'round';
    ctx.strokeText(line, x, lineY);
    
    ctx.fillStyle = 'white';
    ctx.fillText(line, x, lineY);
  });
}

function exportMeme() {
  const canvas = document.getElementById('memeCanvas');
  const link = document.createElement('a');
  link.download = 'mnemonic-meme.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function resetForm() {
  document.getElementById('initialForm').classList.remove('hidden');
  document.getElementById('memePreview').classList.add('hidden');
  document.getElementById('title').value = '';
  document.getElementById('items').value = '';
  currentTitle = '';
  currentItems = [];
  selectedTemplate = null;
}