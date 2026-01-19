import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";
import { segmentLength, calculateStarterPoint,numberOfCircles,firstPoint,lastPoint,pixelsPerYear,getRandomInt,selectionEnd,selectionStart,typeCount,typeMap,selectionPointArray,segmentCount,getYearDif, getFirstDecade, getLastDecade, digitCount,searchByName } from './functions.js';
import {drawData,timeLine,selectionTimeline, selectionDrawData,openWindow} from './draw.js';

// load the data
const request = new Request("./data.jsonld");
const response = await fetch(request);
const jsonFile = await response.json();

const timelineData=jsonFile["@graph"];
console.log(timelineData);

const windowHeight=window.innerHeight;
const windowWidth=window.innerWidth;


const history = []
let selection = false;
let timeLineHeight= Math.round(windowHeight*(0.9));
let timeLineHeightStart=0;
let startPoint = 100; //the pixel the timeline starts on
let endPoint = windowWidth -50; //the pixel the timeline starts on
let previusSelectionStart=[];
let previusSelectionEnd=[];
console.log("typeMap",typeMap(timelineData,timeLineHeight))
/*
console.log("first point",firstPoint(timelineData))
console.log("lastpoint",lastPoint(timelineData))
console.log("segmentLength",segmentLength(startPoint,endPoint,timelineData))
console.log("pixelsperyear",pixelsPerYear(startPoint,endPoint,timelineData))
console.log("firstdecade",getFirstDecade(timelineData))
console.log("last decade",getLastDecade(timelineData))

console.log("getyeardif",getYearDif(timelineData))
console.log("calculate starter point",calculateStarterPoint(startPoint,endPoint,timelineData))
console.log("numberof circles",numberOfCircles(timelineData))
var exponent = digitCount(lastPoint(timelineData)-firstPoint(timelineData))
console.log("last - first",((lastPoint(timelineData)-firstPoint(timelineData))))
console.log("test",(10 ** (exponent-1) ))
console.log("hovno",(lastPoint(timelineData)-firstPoint(timelineData))/(10**(exponent-1)))
console.log("exponent",exponent)
*/



var svg= d3.select("svg")
.attr("width",windowWidth)
.attr("height",windowHeight);

svg.append("rect")
.attr("id","background")
.attr("width","100%")
.attr("height","100%")
.attr("fill","#e3e9e1ff");

const screen = svg.append("g")
  .attr("id", "screen");

timeLine(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData,screen);
drawData(startPoint,endPoint,timeLineHeight,timelineData,screen);
history.push(svg.node().outerHTML);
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
  const count = document.getElementsByClassName("selection").length;
  console.log("chungusamongus",count);
  const g = e.target.closest("circle.selection");
  if (!g) return;
  if(selection){
    var n =parseInt(g.dataset.timeSection);
    console.log("mooooooooooooo",n)
    if(n==0){
      console.log("first")
      d3.select("#screen").remove();
      d3.select("svg")
      const screen = svg.append("g")
      .attr("id", "screen");

      selectionTimeline(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData,screen,11,n,previusSelectionStart,previusSelectionEnd)
      selectionDrawData(startPoint,endPoint,timeLineHeight,timelineData,screen,11,n,previusSelectionStart,previusSelectionEnd)
      previusSelectionStart.push(selectionStart(timelineData,n,previusSelectionStart,previusSelectionEnd))
      previusSelectionEnd.push(selectionEnd(timelineData,n,previusSelectionStart,previusSelectionEnd))
        console.log("chungus",previusSelectionStart[previusSelectionStart.length -1])
      console.log("mungus",previusSelectionEnd[previusSelectionEnd.length -1])
    }
    else if(n==count-1){
      console.log("last")
      d3.select("#screen").remove();
      d3.select("svg")
      const screen = svg.append("g")
      .attr("id", "screen");
      selectionTimeline(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData,screen,11,n,previusSelectionStart,previusSelectionEnd)
      selectionDrawData(startPoint,endPoint,timeLineHeight,timelineData,screen,11,n,previusSelectionStart,previusSelectionEnd)
      previusSelectionStart.push(selectionStart(timelineData,n,previusSelectionStart,previusSelectionEnd))
      previusSelectionEnd.push(selectionEnd(timelineData,n,previusSelectionStart,previusSelectionEnd))
      console.log("chungus",previusSelectionStart[previusSelectionStart.length -1])
      console.log("mungus",previusSelectionEnd[previusSelectionEnd.length -1])
      


    }
    else{
      console.log("between")
      d3.select("#screen").remove();
      d3.select("svg")
      const screen = svg.append("g")
      .attr("id", "screen");
      selectionTimeline(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData,screen,12,n,previusSelectionStart,previusSelectionEnd)
      selectionDrawData(startPoint,endPoint,timeLineHeight,timelineData,screen,12,n,previusSelectionStart,previusSelectionEnd)
      previusSelectionStart.push(selectionStart(timelineData,n,previusSelectionStart,previusSelectionEnd))
      previusSelectionEnd.push(selectionEnd(timelineData,n,previusSelectionStart,previusSelectionEnd))
    }
  }

  
  
});


//code to pop previous saved svg/html dom

     /* setTimeout(() => {
    const previous = history.pop();
    if (previous) {
        svg.node().outerHTML = previous;
        svg = d3.select("svg"); // reselect the new SVG
    }
    console.log("Original SVG restored after 3 seconds");
}, 3000);
*/

document.addEventListener("dblclick", (e) => {
  const g = e.target.closest("g.data-circle");
  if (!g) return;
  
  openWindow(svg,g,timelineData);
  //console.log(searchByName(g.querySelector("text").textContent,timelineData))
//g.querySelector("text")
}

)


//test


