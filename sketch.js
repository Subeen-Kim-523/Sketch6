let gwen, miles, noir;

function preload() {
  spiderman = loadImage("spidermanuniverse.png");
  miles = loadImage("spiderman1.png");
  peter = loadImage("spiderman2.png");
  noir = loadImage("spiderman3.png");
  gwen = loadImage("spiderman4.png");
  peni = loadImage("spiderman5.png");
  ham = loadImage("spiderman6.png");
}

function setup() {
  createCanvas(1440, 810);
  gray_peter = convertToGray(peter);
}

function draw() {
  background(0);

  image(spiderman, 0, 0, width, height);
  image(miles, 0, 0, width, height);
  image(gray_peter, 0, 0, width, height);
  image(noir, 0, 0, width, height);
  image(gwen, 0, 0, width, height);
  image(peni, 0, 0, width, height);
  image(ham, 0, 0, width, height);
  drawDots(ham, 20);
}


function convertToGray(originalImg) {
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

function drawDots(img, step = 10) {
  img.loadPixels();

  for (let y = 0; y < img.height; y += step) {
    for (let x = 0; x < img.width; x += step) {

      let idx = (y * img.width + x) * 4;

      let r = img.pixels[idx];
      let g = img.pixels[idx + 1];
      let b = img.pixels[idx + 2];
      let a = img.pixels[idx + 3];   // Alpha(투명도)

      // 투명 픽셀은 skip
      if (a === 0) continue;

      fill(r, g, b);
      noStroke();
      circle(x, y, step * 0.9);
    }
  }
}
