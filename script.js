import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";
import { segmentLength, calculateStarterPoint,numberOfCircles,firstPoint,lastPoint,pixelsPerYear,getRandomInt } from './functions.js';
import {drawData,timeLine} from './draw.js';

// load the data
const request = new Request("./data.jsonld");
const response = await fetch(request);
const jsonFile = await response.json();

const timelineData=jsonFile["@graph"];
console.log(timelineData);

const windowHeight=window.innerHeight;
const windowWidth=window.innerWidth;



var selection = false;
var timeLineHeight= Math.round(windowHeight*(0.9));
var timeLineHeightStart=0;
var startPoint = 300; //the pixel the timeline starts on
var endPoint = windowWidth -50; //the pixel the timeline starts on

console.log("first point",firstPoint(timelineData))
console.log("lastpoint",lastPoint(timelineData))
console.log("segmentLength",segmentLength(startPoint,endPoint,timelineData))
console.log("pixelsperyear",pixelsPerYear(startPoint,endPoint,timelineData))
console.log("calculate starter point",calculateStarterPoint(startPoint,endPoint,timelineData))




var svg= d3.select("svg")
.attr("width",windowWidth)
.attr("height",windowHeight);

svg.append("rect")
.attr("id","background")
.attr("width","100%")
.attr("height","100%")
.attr("fill","#e3e9e1ff");

timeLine(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData,svg);
drawData(startPoint,endPoint,timeLineHeight,timelineData,svg);

/*
-------------------------
-------------------------
-------------------------
-------------------------
EVENT LISTENERS
-------------------------
-------------------------
-------------------------
-------------------------
*/

let startX = 0, startY = 0;
let activeG = null;
let currentX = 50, currentY = 50;


//chatgpt
function getTranslate(g) {
  const t = g.getAttribute("transform") || "translate(0 0)";
  const match = t.match(/translate\(([-\d.]+)[ ,]([-\d.]+)\)/);
  return match
    ? { x: +match[1], y: +match[2] }
    : { x: 0, y: 0 };
}

//https://www.youtube.com/watch?v=ymDjvycjgUM
document.addEventListener("mousedown", (e) => {
  activeG = e.target.closest("g.data-circle");
  if (!activeG) return;
  const pos = getTranslate(activeG);
  currentX = pos.x;
  currentY = pos.y;
  startY = e.clientY;
  document.addEventListener("mousemove", mouseMove);
  document.addEventListener("mouseup", mouseUp);
});

function mouseMove(e) {
  if (!activeG) return;

  const dy = e.clientY - startY;  
  startY = e.clientY;
  currentY += dy;
    activeG.setAttribute(
    "transform",
    `translate(${currentX} ${currentY})`
  );
}

function mouseUp() {
  document.removeEventListener("mousemove", mouseMove);
  document.removeEventListener("mouseup", mouseUp);
  activeG = null;
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Shift") {
    if (selection == false){
      document.querySelectorAll(".selection").forEach(el => {
      el.style.stroke = "white";
      el.style.strokeWidth = 4;});
      selection=true;
    }
    else{
      document.querySelectorAll(".selection").forEach(el => {
      el.style.stroke = "none";
      el.style.strokeWidth = 1;});
      selection=false;

    }
    
    
  }
});






document.addEventListener("click", (e) => {
  const g = e.target.closest("circle.selection");
  if (!g) return;
  if(selection){
    console.log("mooooooooooooo",g.dataset.timeSection)
    if(g.dataset.timeSection==0){
      console.log("first")
    }
    else if(g.dataset.timeSection==numberOfCircles(timelineData)-1){
      console.log("last")
    }
    else{
      console.log("between")
    }
  }
  
});


//test


