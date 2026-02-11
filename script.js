import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";
import { segmentLength, calculateStarterPoint,numberOfCircles,firstPoint,lastPoint,pixelsPerYear,getRandomInt,selectionEnd,selectionStart,typeCount,typeMap,selectionPointArray,segmentCount,getYearDif, getFirstDecade, getLastDecade, digitCount,searchByName,orgMap } from './functions.js';
import {drawData,timeLine,selectionTimeline, selectionDrawData,openWindow} from './draw.js';

// load the data
const request = new Request("./data.jsonld");
const response = await fetch(request);
const jsonFile = await response.json();

export const infoBoxState = { open: false };


const timelineData=jsonFile["@graph"];
console.log(timelineData);

const windowHeight=window.innerHeight;
const windowWidth=window.innerWidth;


const history = [];
const countHistory=[];
let selection = false;
let timeLineHeight= Math.round(windowHeight*(0.9));
let timeLineHeightStart=0;
let startPoint = 200; //the pixel the timeline starts on
let endPoint = windowWidth -50; //the pixel the timeline starts on
let previusSelectionStart=[];
let previusSelectionEnd=[];
let step=0;
console.log("orgMap",orgMap(timelineData,timeLineHeight))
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



let svg= d3.select("svg")
.attr("width",windowWidth)
.attr("height",windowHeight);

svg.append("rect")
.attr("id","background")
.attr("width","100%")
.attr("height","100%")
.attr("fill","#e3e9e1ff");

const pattern =svg.append("pattern")
  .attr("id","pattern")
  .attr("width",10)
  .attr("height",10)
  .attr("patternUnits","userSpaceOnUse")
  .attr("patternTransform","rotate(45)");
  pattern.append("rect")
  .attr("width",10)
  .attr("height",100)
  .attr("fill","blue");
pattern.append("rect")
  .attr("width",5)
  .attr("height",100)
  .attr("fill","red")
/*  
pattern.append("rect")
  .attr("x",2)
  .attr("width",2)
  .attr("height",100)
  .attr("fill","blue");
pattern.append("rect")
  .attr("x",7)
  .attr("width",2)
  .attr("height",100)
  .attr("fill","red")*/
const screen = svg.append("g")
  .attr("id", "screen");



timeLine(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData,screen);
drawData(startPoint,endPoint,timeLineHeight,timelineData,screen);
//const clone = svg.node().cloneNode(true);
//history.push(clone);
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

//zoom
document.addEventListener("click", (e) => {
  //const count = document.getElementsByClassName("selection").length;
  const count = svg.selectAll(".selection").size();
  const g = e.target.closest("circle.selection");
  if (!g) return;
    step++
    console.log("beginning")
    console.log(history)
    console.log(countHistory)
    console.log(previusSelectionStart)
    console.log(previusSelectionEnd)
    //making button for going back visible
    const button =document.querySelector(".backButton");
    button.style.visibility="visible";
    var n =parseInt(g.dataset.timeSection);
    const thesvg=d3.select("svg");
    const oldscreen =d3.select("#screen")
    const screen = svg.append("g")
      .attr("id", "screen-next")
      .style("opacity",0);
    console.log("end",previusSelectionEnd)
    console.log("start",previusSelectionStart)
    console.log(count)
    if(n==0){
      console.log("first")
      selectionTimeline(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData,screen,11,n,previusSelectionStart,previusSelectionEnd)
      selectionDrawData(startPoint,endPoint,timeLineHeight,timelineData,screen,11,n,previusSelectionStart,previusSelectionEnd)
    }
    else if(n==count-1){
      console.log("last")
      selectionTimeline(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData,screen,11,n,previusSelectionStart,previusSelectionEnd)
      selectionDrawData(startPoint,endPoint,timeLineHeight,timelineData,screen,11,n,previusSelectionStart,previusSelectionEnd)
    }
    else{
      console.log("between")
      selectionTimeline(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData,screen,12,n,previusSelectionStart,previusSelectionEnd)
      selectionDrawData(startPoint,endPoint,timeLineHeight,timelineData,screen,12,n,previusSelectionStart,previusSelectionEnd)
    }
    previusSelectionStart.push(selectionStart(timelineData,n,previusSelectionStart,previusSelectionEnd))
    previusSelectionEnd.push(selectionEnd(timelineData,n,previusSelectionStart,previusSelectionEnd))
    oldscreen.transition()
      .duration(100)
      .style("opacity,0")
      .on("end",()=>oldscreen.remove());
    screen.transition()
  .duration(750)
  .style("opacity", 1)
  .on("end", () => screen.attr("id", "screen"));  
    //const clone = svg.node().cloneNode(true);
    history.push(n);
    countHistory.push(count);
    console.log("step",step)
    console.log(history)
    console.log(countHistory)
    console.log(previusSelectionStart)
    console.log(previusSelectionEnd)
});

//infobox
document.addEventListener("dblclick", (e) => {
  const g = e.target.closest("g.data-circle");
  if (!g) return;
  infoBoxState.open=true;
   const ellipse =g.querySelector("ellipse");
   const circle = g.querySelector("circle");
      if(ellipse ==null){
        const fill = circle.getAttribute("fill")
        circle.style.stroke=fill
        circle.style.strokeWidth="2px"
      }
      
      else{
        const fill = ellipse.getAttribute("fill")
        ellipse.style.stroke=fill
        ellipse.style.strokeWidth="2px"
      }
  
  openWindow(svg,g,timelineData);
  const allElements = document.querySelectorAll("foreignObject");
  allElements.forEach(el => console.log(el));
  //console.log(searchByName(g.querySelector("text").textContent,timelineData))
//g.querySelector("text")
}


)
//hover
document.addEventListener("mouseover", (e) => {
  const g = e.target.closest("g.data-circle");
  if (!g) return;
  const ellipse= g.querySelector("ellipse")
  const circle= g.querySelector("circle")
  const text= g.querySelector("text")
  const rect= g.querySelector("rect")
  const bBox = text.getBBox()
  //const bBox = g.querySelector("text").getBBox()
  text.style.fill="white"
  if(ellipse ==null){
        const fill = circle.getAttribute("fill")
        circle.style.stroke=fill
        circle.style.strokeWidth="2px"
      }
      
  else{
        const fill = ellipse.getAttribute("fill")
        ellipse.style.stroke=fill
        ellipse.style.strokeWidth="2px"
      }
  rect.style.visibility="visible"
     
  
})
//hover out
document.addEventListener("mouseout", (e) => {
  const g = e.target.closest("g.data-circle");
  if (!g) return;
  if (infoBoxState.open==false){
    g.parentNode.appendChild(g);
    const ellipse= g.querySelector("ellipse")
    const circle= g.querySelector("circle")
    const rect= g.querySelector("rect")
    const text= g.querySelector("text")
     if(ellipse ==null){
        circle.removeAttribute("style")
      }
      
      else{
        ellipse.removeAttribute("style")
      }
      text.removeAttribute("style")
      rect.removeAttribute("style")
    }
  else return;
})


//go back button
export function goBack(){
  step--
  console.log("step",step)
  console.log("start")
  
  previusSelectionEnd.pop()
  previusSelectionStart.pop()
  previusSelectionEnd.pop()
  previusSelectionStart.pop()
  history.pop()
  countHistory.pop()
  const n = history.pop()
  const count = countHistory.pop()
    //console.log(n)
    //console.log(count)
    //console.log(previusSelectionStart)
    //console.log(previusSelectionEnd)
    svg.select("#screen").remove()

    const screen = svg.append("g")
      .attr("id", "screen")
    console.log("back")
    if(step==0){
      timeLine(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData,screen);
      drawData(startPoint,endPoint,timeLineHeight,timelineData,screen);
      const button =document.querySelector(".backButton");
      button.style.visibility="hidden";

    }
    else{
    if(n==0){
      console.log("first")
      selectionTimeline(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData,screen,11,n,previusSelectionStart,previusSelectionEnd)
      selectionDrawData(startPoint,endPoint,timeLineHeight,timelineData,screen,11,n,previusSelectionStart,previusSelectionEnd)
    }
    else if(n==count-1){
      console.log("last")
      selectionTimeline(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData,screen,11,n,previusSelectionStart,previusSelectionEnd)
      selectionDrawData(startPoint,endPoint,timeLineHeight,timelineData,screen,11,n,previusSelectionStart,previusSelectionEnd)
    }
    else{
      console.log("between")
      selectionTimeline(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData,screen,12,n,previusSelectionStart,previusSelectionEnd)
      selectionDrawData(startPoint,endPoint,timeLineHeight,timelineData,screen,12,n,previusSelectionStart,previusSelectionEnd)
    }
    previusSelectionStart.push(selectionStart(timelineData,n,previusSelectionStart,previusSelectionEnd))
    previusSelectionEnd.push(selectionEnd(timelineData,n,previusSelectionStart,previusSelectionEnd))
    history.push(n);
    countHistory.push(count);
    }
    
}
window.goBack=goBack



