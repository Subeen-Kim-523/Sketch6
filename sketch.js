let gwen, miles, noir, peni, peter, ham;
let spiderman; // background image
let portal; // portal background image

let state = "normal";       // "normal" or "portal"
let lastStateChange = 0;    // 마지막 상태 전환 시점(frameCount)

let spider;
let spiderX = 100;
let spiderY = 100;
let spiderSpeed = 3;

// 등장인물들 각각의 필터를 저장할 배열
let characterFilters = [];  
let characters = [];         // 등장인물 정보
let portalImgs = [];         // 포탈 상태에서 사용할 이미지들

function preload() {
  spiderman = loadImage("spidermanuniverse.png");
  miles = loadImage("spiderman1.png");
  peter = loadImage("spiderman2.png");
  noir = loadImage("spiderman3.png");
  gwen = loadImage("spiderman4.png");
  peni = loadImage("spiderman5.png");
  ham = loadImage("spiderman6.png");
  portal = loadImage("portal.jpg");
  spider = loadImage("spider.png");

  comicFont = loadFont("ComicNeue-Bold.ttf"); 
}

function setup() {
  createCanvas(720, 405);

  filters = ["original", "gray", "dot", "mosaic", "threshold", "wave"];
  characters = ["miles", "peter", "noir", "gwen", "peni", "ham"];

  miles_portal = channelShiftFilter(miles, 10, -10, 5);
  peter_portal = channelShiftFilter(peter, 10, -10, 5);
  noir_portal = channelShiftFilter(noir, 10, -10, 5);
  gwen_portal = channelShiftFilter(gwen, 10, -10, 5);
  peni_portal = channelShiftFilter(peni, 10, -10, 5);
  ham_portal = channelShiftFilter(ham, 10, -10, 5);
  spider_portal = channelShiftFilter(spider, 100, -100, 50);


  portalImgs = [miles_portal, peter_portal, noir_portal, gwen_portal, peni_portal, ham_portal];
  precomputed = {
    miles: {
      original: miles,
      gray: GrayFilter(miles),
      dot: DotFilter(miles),
      mosaic: mosaicFilter(miles),
      threshold: thresholdFilter(miles),
      wave: waveFilter(miles)
    },
    peter: {
      original: peter,
      gray: GrayFilter(peter),
      dot: DotFilter(peter),
      mosaic: mosaicFilter(peter),
      threshold: thresholdFilter(peter),
      wave: waveFilter(peter)
    },
    noir: {
      original: noir,
      gray: GrayFilter(noir),
      dot: DotFilter(noir),
      mosaic: mosaicFilter(noir),
      threshold: thresholdFilter(noir),
      wave: waveFilter(noir)
    },
    gwen: {
      original: gwen,
      gray: GrayFilter(gwen),
      dot: DotFilter(gwen),
      mosaic: mosaicFilter(gwen),
      threshold: thresholdFilter(gwen),
      wave: waveFilter(gwen)
    },
    peni: {
      original: peni,
      gray: GrayFilter(peni),
      dot: DotFilter(peni),
      mosaic: mosaicFilter(peni),
      threshold: thresholdFilter(peni),
      wave: waveFilter(peni)
    },
    ham: {
      original: ham,
      gray: GrayFilter(ham),
      dot: DotFilter(ham),
      mosaic: mosaicFilter(ham),
      threshold: thresholdFilter(ham),
      wave: waveFilter(ham)
    }
  };
}

function draw() {
  //background(0);
  
  let elapsed = frameCount - lastStateChange;

  // ===== NORMAL MODE (10초) =====
  if (state === "normal") {
    image(spiderman, 0, 0, width, height);

    // 상태 진입 후 처음 그릴 때 필터 랜덤 재선택
    if (elapsed === 1) {
      assignRandomFilters();
    }

    // 등장인물 렌더링 (각자 다른 필터)
    for (let i = 0; i < characters.length; i++) {
  
      let charName = characters[i];
      //let filterName = filters[i];   // 사전에 정해놓은 필터 이름
      let filterName = characterFilters[i];  // "gray" or "dot" or ...

      let filteredImg = precomputed[charName][filterName];
    
      image(filteredImg, 0, 0, width, height);
    }
    
    // 10초 지나면 포탈 상태로 전환
    if (elapsed > 180) { // 3 seconds
      state = "portal";
      lastStateChange = frameCount;
    }

  }

  // ===== PORTAL MODE (3초) =====
  else if (state === "portal") {

    // 1) 포탈 배경
    image(portal, 0, 0, width, height);

    // 2) 모든 등장인물 channelShiftFilter 적용
    for (let i = 0; i < characters.length; i++) {
      image(portalImgs[i], 0, 0, width, height);
    }

    // 3초 지나면 다시 normal로 전환
    if (elapsed > 120) { // 2 seconds
      state = "normal";
      lastStateChange = frameCount;
    }

  }


  // ---- SPIDER MOVEMENT ----
  if (keyIsDown(LEFT_ARROW)) {
    spiderX -= spiderSpeed;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    spiderX += spiderSpeed;
  }
  if (keyIsDown(UP_ARROW)) {
    spiderY -= spiderSpeed;
  }
  if (keyIsDown(DOWN_ARROW)) {
    spiderY += spiderSpeed;
  }
  
  // 화면 밖으로 나가지 않게 제한
  spiderX = constrain(spiderX, 0, width - 50);
  spiderY = constrain(spiderY, 0, height - 50);
  
  // 거미 그리기
  // image(spider, spiderX, spiderY, 100, 100);

  let wobble = sin(frameCount * 0.2) * 5;

  if (state === "portal") {
    image(spider_portal, spiderX + wobble, spiderY + wobble, 100, 100);
  }
  else {
    image(spider, spiderX, spiderY, 100, 100);
  }

  drawControls();
}


function drawControls() {
  push();
  
  stroke(0);
  strokeWeight(1);
  fill(255, 200);
  rect(8, 8, 290, 46, 8);
  
  fill(0);
  textFont(comicFont);   // 만화 폰트 적용
  textSize(13);          // 작게
  noStroke();            // stroke 제거

  text("USE THE ARROW KEYS TO MOVE YOUR SPIDER.", 15, 25);
  text("BE CAREFUL, THE MULTIVERSE IS UNSTABLE!", 15, 45);

  pop();
}


function assignRandomFilters() {
  for (let i = 0; i < characters.length; i++) {
    let idx = floor(random(filters.length));
    characterFilters[i] = filters[idx];
  }
}

function draworiginal(originalImg) {
  return originalImg;
}


function GrayFilter(originalImg) {
  // 1. 원본 이미지와 동일한 크기의 새로운 이미지 생성
  let grayImg = createImage(originalImg.width, originalImg.height);

  // 2. 원본 이미지의 픽셀 로딩
  originalImg.loadPixels();
  grayImg.loadPixels();

  // 3. 모든 픽셀 반복
  for (let y = 0; y < originalImg.height; y++) {
    for (let x = 0; x < originalImg.width; x++) {

      let idx = (y * originalImg.width + x) * 4;

      let r = originalImg.pixels[idx];
      let g = originalImg.pixels[idx + 1];
      let b = originalImg.pixels[idx + 2];
      let a = originalImg.pixels[idx + 3];

      let gray = (r + g + b) / 3;

      // 새로운 이미지에 흑백 픽셀 저장
      grayImg.pixels[idx]     = gray;
      grayImg.pixels[idx + 1] = gray;
      grayImg.pixels[idx + 2] = gray;
      grayImg.pixels[idx + 3] = a;
    }
  }

  // 4. 픽셀 수정 반영
  grayImg.updatePixels();

  // 5. 새로운 흑백 이미지 반환
  return grayImg;
}


function DotFilter(img, step = 10) {
  let gfx = createGraphics(img.width, img.height);

  img.loadPixels();

  for (let y = 0; y < img.height; y += step) {
    for (let x = 0; x < img.width; x += step) {

      let idx = (y * img.width + x) * 4;

      let r = img.pixels[idx];
      let g = img.pixels[idx + 1];
      let b = img.pixels[idx + 2];
      let a = img.pixels[idx + 3];

      if (a === 0) continue;

      gfx.fill(r, g, b);
      gfx.noStroke();
      gfx.circle(x, y, step * 0.9);
    }
  }

  return gfx;
}

function mosaicFilter(img, step = 10) {
  let newImg = createGraphics(img.width, img.height);
  img.loadPixels();

  for (let y = 0; y < img.height; y += step) {
    for (let x = 0; x < img.width; x += step) {

      let idx = (y * img.width + x) * 4;

      let r = img.pixels[idx];
      let g = img.pixels[idx + 1];
      let b = img.pixels[idx + 2];
      let a = img.pixels[idx + 3];

      if (a === 0) continue;

      newImg.noStroke();
      newImg.fill(r, g, b);
      newImg.rect(x, y, step, step);
    }
  }

  return newImg;
}


function thresholdFilter(img, threshold = 128) {
  let newImg = createImage(img.width, img.height);

  img.loadPixels();
  newImg.loadPixels();

  for (let i = 0; i < img.pixels.length; i += 4) {
    let r = img.pixels[i];
    let g = img.pixels[i + 1];
    let b = img.pixels[i + 2];
    let a = img.pixels[i + 3];

    let brightness = (r + g + b) / 3;
    let value = brightness < threshold ? 0 : 255;

    newImg.pixels[i]     = value;
    newImg.pixels[i + 1] = value;
    newImg.pixels[i + 2] = value;
    newImg.pixels[i + 3] = a;
  }

  newImg.updatePixels();
  return newImg;
}


function waveFilter(img, amplitude = 10, frequency = 0.05, speed = 0.05) {
  let newImg = createImage(img.width, img.height);

  img.loadPixels();
  newImg.loadPixels();

  for (let y = 0; y < img.height; y++) {
    let offset = floor(sin(y * frequency + frameCount * speed) * amplitude);

    for (let x = 0; x < img.width; x++) {
      let nx = constrain(x + offset, 0, img.width - 1);

      let i = (y * img.width + x) * 4;
      let ni = (y * img.width + nx) * 4;

      newImg.pixels[i]     = img.pixels[ni];
      newImg.pixels[i+1] = img.pixels[ni+1];
      newImg.pixels[i+2] = img.pixels[ni+2];
      newImg.pixels[i+3] = img.pixels[ni+3];
    }
  }

  newImg.updatePixels();
  return newImg;
}


function channelShiftFilter(img, shiftR = 10, shiftG = -10, shiftB = 3) {
  let newImg = createImage(img.width, img.height);

  img.loadPixels();
  newImg.loadPixels();

  function getPixel(x, y, dx, dy) {
    let nx = constrain(x + dx, 0, img.width - 1);
    let ny = constrain(y + dy, 0, img.height - 1);
    let i = (ny * img.width + nx) * 4;
    return [img.pixels[i], img.pixels[i+1], img.pixels[i+2], img.pixels[i+3]];
  }

  for (let y = 0; y < img.height; y++) {
    for (let x = 0; x < img.width; x++) {
      let i = (y * img.width + x) * 4;

      let [r] = getPixel(x, y, shiftR, 0);
      let [, g] = getPixel(x, y, shiftG, 0);
      let [, , b, a] = getPixel(x, y, shiftB, 0);

      newImg.pixels[i]     = r;
      newImg.pixels[i+1] = g;
      newImg.pixels[i+2] = b;
      newImg.pixels[i+3] = a;
    }
  }

  newImg.updatePixels();
  return newImg;
}