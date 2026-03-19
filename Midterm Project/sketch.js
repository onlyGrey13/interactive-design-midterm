let randomCard;
//different screens - start, shuffle, draw cards, 
function preload (){
  randomCard = loadImage('images/00-TheFool.png');
}

function setup() {
  createCanvas(1685, 885);
  background(200);
}

function draw() {
  shuffleButton();

}

function shuffleButton(){
  noStroke();
  fill('green')
  rect(850,750,50,50);

}

function mouseReleased() {
  if (mouseX > 50) {
    rect(0,0,1685, 885);
    threeCards();
  } else if (mouseX < 100) {
    rect(0,0,1685, 885);
    threeCards();
  } 

  if (mouseY > 50) {
    rect(0,0,1685, 885);
    threeCards();
  }else if (mouseY < 100) {
    rect(0,0,1685, 885);
    threeCards();
}
}

function threeCards(){
  stroke(255, 165, 0);
  rect(550,50,150, 300);
  
  rect(750,50,150, 300);
  rect(950,50,150, 300);
}

