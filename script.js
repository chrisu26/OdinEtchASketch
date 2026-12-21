let contain0 = document.getElementById("container");
let gridElement = document.getElementById("gridNo");
let generateButton = document.getElementById("generateButton");
let clearButton = document.getElementById("clearButton");
let toogleButton = document.getElementById("toogleButton");
let eraseModeLabel = document.getElementById("eraseMode");
let drawModeLabel = document.getElementById("drawMode");
let colorSelect = document.getElementById("colorSelect");
let colorValue = "#000000";


let toogleDefault = "drawMode";

let afterGridNo;


colorSelect.addEventListener("change", (event1) => {

  colorValue = event1.target.value;


})


generateButton.addEventListener('click', () => {


contain0.innerHTML = "";

let gridElement = document.getElementById("gridNo");

let gridNo = gridElement.value;

for (let i = 0; i < gridNo; i++){
  for (let j = 0; j < gridNo; j++){
  const div0 = document.createElement("div");
  
  let sizeCal = (640 / gridNo);
  
  div0.style.width = `${sizeCal}px`;
  div0.style.height = `${sizeCal}px`;
  div0.style.border = "1px solid black";
  div0.style.boxSizing = "border-box";
  div0.id = `square${i}x${j}`;
  
  contain0.appendChild(div0);

  div0.addEventListener("mouseover", (e0) =>{
    hoverAct(e0);
  });

  }


}

afterGridNo = gridNo;

});




function hoverAct(event0){

  if (toogleDefault === "drawMode") {

  event0.target.style.backgroundColor = colorValue;
  } else if (toogleDefault === "eraserMode"){
     event0.target.style.backgroundColor ="white";

  }

};

function clearOut(){
  for (let x = 0; x < afterGridNo; x++){
    for (let y = 0; y < afterGridNo; y++){
      let target0 = document.getElementById(`square${x}x${y}`);
      target0.style.backgroundColor = "white";
    }
  }


};




toogleButton.addEventListener("click", () => {

  if (toogleDefault === "drawMode" && eraseModeLabel.hidden){
    toogleDefault = "eraserMode";
    eraseModeLabel.hidden = false;
    drawModeLabel.hidden = true;
  } else if (toogleDefault === "eraserMode" && drawModeLabel.hidden){
     toogleDefault = "drawMode";
    eraseModeLabel.hidden = true;
    drawModeLabel.hidden = false;


  }
})


clearButton.addEventListener("click", () => {

  clearOut();


})