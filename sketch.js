let capture;

function setup() {
  // 建立全螢幕畫布
  createCanvas(windowWidth, windowHeight);
  
  // 擷取攝影機影像
  capture = createCapture(VIDEO);
  
  // 隱藏預設產生的 HTML 攝影機元件，只在畫布上顯示
  capture.hide();
}

function draw() {
  // 設定背景為淺灰色
  background(220);
  
  // 計算影像顯示的寬高 (畫布的 60%)
  let videoW = width * 0.6;
  let videoH = height * 0.6;
  
  // 計算置中座標
  let x = (width - videoW) / 2;
  let y = (height - videoH) / 2;
  
  // 在畫布中間繪製攝影機影像
  image(capture, x, y, videoW, videoH);
}

// 當視窗大小改變時，自動調整畫布大小
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}