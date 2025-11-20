let gwen, miles, noir;

function preload() {
  spiderman = loadImage("spidermanuniverse.png");
  miles = loadImage("spiderman1.png");
  peter = loadImage("spiderman2.png");
  noir = loadImage("spiderman3.png");
  gwen = loadImage("spiderman4.png");
  peni = loadImage("spiderman5.png");
  ham = loadImage("spiderman6.png");
  portal = loadImage("portal.jpg");
}

function setup() {
  createCanvas(1440, 810);
  gray_peter = GrayFilter(peter);
  dot_peni = DotFilter(peni, 10);
  mosaic_gwen = mosaicFilter(gwen, 10);
  miles_threshold = thresholdFilter(miles, 100);
  shift_noir = channelShiftFilter(noir, 10, -10, 5);
  wave_ham = waveFilter(ham, 5, 0.1, 0.1);

  filters = [
    draworiginal,
    GrayFilter,
    DotFilter,
    mosaicFilter,
    thresholdFilter,
    channelShiftFilter,
    waveFilter
  ];
}

function draw() {
  background(0);
  image(spiderman, 0, 0, width, height);
  image(miles, 0, 0, width, height);
  image(gray_peter, 0, 0, width, height);
  //image(noir, 0, 0, width, height);
  image(gwen, 0, 0, width, height);
  //image(peni, 0, 0, width, height);
  image(ham, 0, 0, width, height);
  image(dot_peni, 0, 0, width, height);
  image(mosaic_gwen, 0, 0, width, height);
  image(miles_threshold, 0, 0, width, height);
  image(portal, 0, 0, width, height);
  image(shift_noir, 0, 0, width, height);
  image(wave_ham, 0, 0, width, height);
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


function channelShiftFilter(img, shiftR = 5, shiftG = -5, shiftB = 2) {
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
      newImg.pixels[i + 1] = g;
      newImg.pixels[i + 2] = b;
      newImg.pixels[i + 3] = a;
    }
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
      newImg.pixels[i + 1] = img.pixels[ni + 1];
      newImg.pixels[i + 2] = img.pixels[ni + 2];
      newImg.pixels[i + 3] = img.pixels[ni + 3];
    }
  }

  newImg.updatePixels();
  return newImg;
}

