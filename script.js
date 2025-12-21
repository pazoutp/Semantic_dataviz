import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";

// load the data
const request = new Request("./data.jsonld");
const response = await fetch(request);
const jsonFile = await response.json();

const timelineData=jsonFile["@graph"];
console.log(timelineData);

const windowHeight=window.innerHeight;
const windowWidth=window.innerWidth;

const map = {
  "ITU-T":"red",
  "JCT-VC":"blue",
  "ICO/IEC MPEG":"green",
  "TEST":"purple",

}

var selection = false;
var timeLineHeight= Math.round(windowHeight*(0.9));
var timeLineHeightStart=0;
var startPoint = 300; //the pixel the timeline starts on
var endPoint = windowWidth -50; //the pixel the timeline starts on

console.log("first point",firstPoint(timelineData))
console.log("lastpoint",lastPoint(timelineData))
console.log("segmentLength",segmentLength(startPoint,endPoint,timelineData))
console.log("year difference",getYearDif(timelineData))
console.log("pixelsperyear",pixelsPerYear(startPoint,endPoint,timelineData))
console.log("calculate starter point",calculateStarterPoint(startPoint,endPoint,timelineData))


/*
-------------------------
-------------------------
-------------------------
-------------------------
Functions Calculations
-------------------------
-------------------------
-------------------------
-------------------------
*/

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  var randomInt =Math.floor(Math.random() * (max - min + 1)) + min;
  return randomInt;
}

function getMinYear(data){
  var currentMin=3000;
  for (let i = 0; i < Object.keys(data).length ; i++) {
  if(data[i].start<currentMin){
      currentMin = data[i].start;
  }
}
return currentMin;
}

function getYearDif(data){
  //var difference=getLastDecade()-getFirstDecade();
  var difference=getMaxYear(data)-getMinYear(data)
  return difference;
}

function getMaxYear(data){
  var currentMax=0;
  for (let i = 0; i < Object.keys(data).length ; i++) {
  if(data[i].end>currentMax){
      currentMax = data[i].end;
  }
}
return currentMax;
}

function firstPoint(data){
  const n= digitCount(getYearDif(data));
  var firstPoint=Math.floor(getMinYear(data)/(10 ** n))*(10**n);
return firstPoint;
}


function lastPoint(data){
  const n= digitCount(getYearDif(data));
  var lastPoint=Math.ceil(getMaxYear(data)/(10 ** n))*(10**n);
  return lastPoint;
}


function pixelsPerYear(startWidth,endWidth,data){   //calculates the how many pixels represent each year according to the size of the datasets
  var pixelsPerYear = (endWidth-startWidth)/((lastPoint(data) - firstPoint(data)));
  return pixelsPerYear;
}


function segmentLength(startWidth,endWidth,data){   //calculates how many pixels each segment has (decade, century,...)
  var timeLineLength = (endWidth-startWidth);
  var segmentLength = timeLineLength / numberOfCircles(data); //ediiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiit
  return segmentLength;
}

function calculateStarterPoint(startWidth,endWidth,data){
  /*var mid = windowWidth/2;
  if(n % 2 == 0){
    var position= (mid) - ((((n/2)-1)*gap) + (gap/2));
    return position
  }

  if(n % 2 == 1){
    var position = mid - Math.floor(n/2)*gap;
    return position;
  }*/
  
  var firstCirclePoint = startWidth + (segmentLength(startWidth,endWidth,data)/2)
  return firstCirclePoint;
}


//calculates amoung of digits -1 to do divide by the correct amoung of 0 for further rounding up
function digitCount(number){
  var digitCount = number.toString().length;
  return digitCount - 1;
}



function numberOfCircles(data){
  var numberCircles = Math.ceil((lastPoint(data)-firstPoint(data))/(10 ** digitCount(lastPoint(data)-firstPoint(data))))
  return numberCircles;
}

/*
-------------------------
-------------------------
-------------------------
-------------------------
D3 DRAW SVG
-------------------------
-------------------------
-------------------------
-------------------------
*/

var svg= d3.select("svg")
.attr("width",windowWidth)
.attr("height",windowHeight);

svg.append("rect")
.attr("id","background")
.attr("width","100%")
.attr("height","100%")
.attr("fill","#e3e9e1ff");

timeLine(startPoint,endPoint,timeLineHeightStart,timeLineHeight,timelineData);
drawData(startPoint,endPoint,timeLineHeight,timelineData);

function timeLine(startWidth,endWidth,startHeight,endHeight,data){
  svg.append("line")
    .attr("x1", startWidth)
    .attr("y1", endHeight)
    .attr("x2", endWidth)
    .attr("y2",endHeight)
    .attr("stroke", "black")
    .attr("stroke-width", 2)
    ;

for (let i = 0; i < numberOfCircles(data); i++) {
  const timeline =d3.select("svg")
    .append("g");

  timeline.append("circle")
    .attr("class","selection")
    .attr("cx", calculateStarterPoint(startWidth,endWidth,data)+(i * segmentLength(startWidth,endWidth,data)))
    .attr("cy", endHeight)
    .attr("r", 15)
    .attr("fill", "steelblue")
    .attr("data-time-section",i);
}

for (let i = 0; i < numberOfCircles(data)+1; i++) {
  const timeline =d3.select("svg")
    .append("g");

  timeline.append("line")
    .attr("x1", startWidth + i* segmentLength(startWidth,endWidth,data))
    .attr("y1", startHeight)
    .attr("x2", startWidth + i* segmentLength(startWidth,endWidth,data))
    .attr("y2",endHeight)
    .attr("stroke", "grey")
    .attr("stroke-width", 2)
    .style("opacity","30%")
    ;

  timeline.append("text")
    .text(firstPoint(data)+ i*((lastPoint(data)-firstPoint(data))/numberOfCircles(data)) )
    .attr("x", startWidth + i* segmentLength(startWidth,endWidth,data))
    .attr("y",endHeight + 20)
    .attr("fill", "black")
    .attr("text-anchor","middle")
}
}

function drawData(startWidth,endWidth,endHeight,data){
  let counter = 0;
var circle = svg.selectAll(".data-circle")
    .data(data)
    .enter()
    .append("g")
    .attr("class","data-circle")
    .attr("id",() => `gr${++counter}`);

        circle.append("ellipse")
        .attr("cx",function(d){
          var point = startWidth+((((d.start+d.end)/2) - firstPoint(data))*pixelsPerYear(startWidth,endWidth,data));
          return point;
        })
        .attr("cy", d=>getRandomInt(50,(endHeight - 30)))
        .attr("rx", function(d){
          var centerpoint = startWidth+((((d.start+d.end)/2) - firstPoint(data))*pixelsPerYear(startWidth,endWidth,data));
          var edgepoint =   startWidth+(((d.start)-firstPoint(data))*pixelsPerYear(startWidth,endWidth,data))
          return centerpoint - edgepoint;
        })
        .attr("ry",30)
        .attr("fill", d => map[d.org])
        .attr("opacity",0.3) ;

    circle.append("circle")
        
        .attr("cx",function(d){
          var point = startWidth+((((d.start+d.end)/2) - firstPoint(data))*pixelsPerYear(startWidth,endWidth,data));
          return point;
        })
        .attr("cy", function(d) {
          return d3.select(this.parentNode).select("ellipse").attr("cy");
          })
        .attr("r",function(d) {
          if (d3.select(this.parentNode).select("ellipse").attr("rx") <30){
              return d3.select(this.parentNode).select("ellipse").attr("rx")
          }
          else
            return 30;
          })
        .attr("fill", d => map[d.org])
        .attr("opacity",0.5) ;



    circle.append("text")
       /*.text(function(d) {
        return d3.select(this.parentNode).attr("id");
        })*/

        .text(d => d.name)
        /*.text(function(d){
          var point = (((d.start+d.end)/2) );
          return point;
        })*/
        .style("user-select", "none")

        .attr("x",function(d){
          var point = startPoint+((((d.start+d.end)/2) - firstPoint(data))*pixelsPerYear(startWidth,endWidth,data));
          return point;
        }).
        attr("y", function(d) {
          return d3.select(this.parentNode).select("circle").attr("cy");
          })
        
        .attr("fill", "black")
        .attr("text-anchor","middle")
   ;

}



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


