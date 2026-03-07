import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";
import { segmentLength, calculateStarterPoint,numberOfCircles,firstPoint,lastPoint,pixelsPerYear,getRandomInt,selectionPointArray,orgMap,selectionStart,selectionEnd,pixelSelection,searchByName,typeMap,typeCount,typeArray } from './functions.js';
import { infoBoxState } from './script.js';

const map = {
  "ITU-T":"red",
  "JCT-VC":"url(#pattern)",
  "ICO/IEC MPEG":"blue",
  "TEST":"green",
  "on2/Google":"hotpink",
  "AOMedia":"brown",
  "SMPTE":"green"
}

function timeLine(startWidth,endWidth,startHeight,endHeight,data,svg){
  svg.append("line")
    .attr("x1", startWidth)
    .attr("y1", endHeight)
    .attr("x2", endWidth)
    .attr("y2",endHeight)
    .attr("stroke", "black")
    .attr("stroke-width", 2)
    ;

let amountTypes=typeCount(data);
let segmentHeight=endHeight/amountTypes;
let array=typeArray(data);
let startPoint =segmentHeight/2
console.log(segmentHeight)
for(let i =0;i<amountTypes;i++){
  const timeline =svg
    .append("g");

   timeline.append("line")
    .attr("x1", startWidth)
    .attr("y1", segmentHeight*i)
    .attr("x2", endWidth)
    .attr("y2",segmentHeight*i)
    .attr("stroke", "black")
    .attr("stroke-width", 0.5)
    .attr("stroke-dasharray","2,4");

  timeline.append("text")
    .text(array[i])
    .attr("x", startWidth -20)
    .attr("y",startPoint + segmentHeight*i)
    .attr("fill", "black")
    .attr("text-anchor","end")
}

for (let i = 0; i < numberOfCircles(data); i++) {
  const timeline =svg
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
  const timeline =svg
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
    .attr("class","timelineText")
    .attr("fill", "black")
    .attr("text-anchor","middle")
}
}

function drawData(startWidth,endWidth,endHeight,data,svg){
  let counter = 0;
var circle = svg.selectAll(".data-circle")
    .data(data)
    .enter()
    .append("g")
    .attr("class","data-circle")
    .attr("id",() => `gr${++counter}`);
let endCounter=0;
let pointCounter=0;
    circle.each(function(d) {
      const g = d3.select(this);
      if (Object.keys(d).includes("end")) {
        g.append("ellipse")
        .attr("cx",function(d){
          var point = startWidth+((((d.start+d.end)/2) - firstPoint(data))*pixelsPerYear(startWidth,endWidth,data));
          return point;
        })
        .attr("cy", function(d){
          if (Object.keys(d).includes("org")) {
          let point =orgMap(data,endHeight)[d.org];
          console.log("point",point)
          //let segmentHeight = endHeight/typeCount(data)
          return point
          }
          else{
          let point =typeMap(data,endHeight)[d.type];
          let segmentHeight = endHeight/typeCount(data)
          return getRandomInt(point-segmentHeight+30,(point - 30))
          }
          
        })
        .attr("rx", function(d){
          var centerpoint = startWidth+((((d.start+d.end)/2) - firstPoint(data))*pixelsPerYear(startWidth,endWidth,data));
          var edgepoint =   startWidth+(((d.start)-firstPoint(data))*pixelsPerYear(startWidth,endWidth,data))
          return centerpoint - edgepoint;
        })
        .attr("ry",30)
        .attr("fill", function(d){
            if(Object.keys(d).includes("org")){
              return map[d.org]
            }
            else{
              return "orange"
            }
        })
        .attr("fill-opacity",0.3) ;

    g.append("circle")
        
        .attr("cx",function(d){
          return d3.select(this.parentNode).select("ellipse").attr("cx");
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
        .attr("fill", function(d){
            return d3.select(this.parentNode).select("ellipse").attr("fill")
        })
        .attr("fill-opacity",0.5) ;



    g.append("text")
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
          return d3.select(this.parentNode).select("circle").attr("cx");
        }).
        attr("y", function(d) {
          return d3.select(this.parentNode).select("circle").attr("cy");
          })
        
        .attr("fill", "black")
        .attr("text-anchor","middle")
   ;
  endCounter++}

   else{
    g.append("circle")
        .attr("stroke",d => map[d.org])
        .attr("stroke-width",3)
        .attr("cx",function(d){
          var point = startWidth+((d.start - firstPoint(data))*pixelsPerYear(startWidth,endWidth,data));
          return point;
        })
        .attr("cy", function(d){
          let point =typeMap(data,endHeight)[d.type];
          let segmentHeight = endHeight/typeCount(data)
          return getRandomInt(point-segmentHeight+30,(point - 30))
        })
        .attr("r",30)
        .attr("fill", function(d){
            if(Object.keys(d).includes("org")){
              return map[d.org]
            }
            else{
              return "orange"
            }
        })
        .attr("fill-opacity",0.5) ;



    g.append("text")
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
          var point = startWidth+((d.start - firstPoint(data))*pixelsPerYear(startWidth,endWidth,data));
          return point;
        }).
        attr("y", function(d) {
          return d3.select(this.parentNode).select("circle").attr("cy");
          })
        
        .attr("fill", "black")
        .attr("text-anchor","middle")
   ;
    pointCounter++;

   }
   const bBox = g.select("text").node().getBBox()
  
      g.insert("rect", "text")
        .attr("x", bBox.x -2)
        .attr("y", bBox.y-2)
        .attr("rx", 3)
        .attr("width",bBox.width+4)
        .attr("height", bBox.height+4)
        .attr("fill", function(d){
            if(Object.keys(d).includes("org")){
              return map[d.org]
            }
            else{
              return "orange"
            }})
        .attr("visibility", "hidden");
  }
        )
}


function selectionTimeline(startWidth,endWidth,startHeight,endHeight,data,svg,circleAmount,n,previusSelectionStart,previusSelectionEnd){
  svg.append("line")
    .attr("x1", startWidth)
    .attr("y1", endHeight)
    .attr("x2", endWidth)
    .attr("y2",endHeight)
    .attr("stroke", "black")
    .attr("stroke-width", 2)
    ;
let amountTypes=typeCount(data);
let segmentHeight=endHeight/amountTypes;
let array=typeArray(data);
let startPoint =segmentHeight/2
console.log(segmentHeight)
for(let i =0;i<amountTypes;i++){
  const timeline =svg
    .append("g");

   timeline.append("line")
    .attr("x1", startWidth)
    .attr("y1", segmentHeight*i)
    .attr("x2", endWidth)
    .attr("y2",segmentHeight*i)
    .attr("stroke", "black")
    .attr("stroke-width", 0.5)
    .attr("stroke-dasharray","2,4");

  timeline.append("text")
    .text(array[i])
    .attr("x", startWidth -20)
    .attr("y",startPoint + segmentHeight*i)
    .attr("fill", "black")
    .attr("text-anchor","end")
}

for (let i = 0; i < circleAmount; i++) {
  const timeline =svg
    .append("g");

  timeline.append("circle")
    .attr("class","selection")
    .attr("cx", startWidth+(((endWidth-startWidth)/circleAmount)/2)+(i* ((endWidth-startWidth)/circleAmount)))
    .attr("cy", endHeight)
    .attr("r", 15)
    .attr("fill", "steelblue")
    .attr("data-time-section",i);
}

for (let i = 0; i < circleAmount+1; i++) {
  const timeline =svg
    .append("g");

  timeline.append("line")
    .attr("x1", startWidth + i* ((endWidth-startWidth)/circleAmount))
    .attr("y1", startHeight)
    .attr("x2", startWidth + i* ((endWidth-startWidth)/circleAmount))
    .attr("y2",endHeight)
    .attr("stroke", "grey")
    .attr("stroke-width", 2)
    .style("opacity","30%")
    ;

  timeline.append("text")
    .text(selectionPointArray(selectionStart(data,n,previusSelectionStart,previusSelectionEnd),selectionEnd(data,n,previusSelectionStart,previusSelectionEnd),data)[i])
    .attr("x", startWidth + i* ((endWidth-startWidth)/circleAmount))
    .attr("y",endHeight + 20)
    .attr("class","timelineText")
    .attr("fill", "black")
    .attr("text-anchor","middle")
}
}


function selectionDrawData(startWidth,endWidth,endHeight,data,svg,circleAmount,n,previusSelectionStart,previusSelectionEnd){
  let counter = 0;
var circle = svg.selectAll(".data-circle")
    .data(data)
    .enter()
    .append("g")
    .attr("class","data-circle")
    .attr("id",() => `gr${++counter}`);
    circle.each(function(d) {
      const g = d3.select(this);
      let startPoint=pixelSelection(startWidth, endWidth, data, d.start, n, circleAmount,previusSelectionStart,previusSelectionEnd)
        if(Object.keys(d).includes("end")){
        let endPoint=pixelSelection(startWidth, endWidth, data, d.end, n, circleAmount,previusSelectionStart,previusSelectionEnd)
        g.append("ellipse")
        .attr("cx",function(d){
          let point = (startPoint+endPoint)/2;
          return point;
        })
        .attr("cy", function(d){
          if (Object.keys(d).includes("org")) {
          let point =orgMap(data,endHeight)[d.org];
          console.log("point",point)
          //let segmentHeight = endHeight/typeCount(data)
          return point
          }
          else{
          let point =typeMap(data,endHeight)[d.type];
          let segmentHeight = endHeight/typeCount(data)
          return getRandomInt(point-segmentHeight+30,(point - 30))
          }
          
        })
        .attr("rx", function(d){
          return (endPoint-startPoint)/2;
        })
        .attr("ry",30)
        .attr("fill", function(d){
            if(Object.keys(d).includes("org")){
              return map[d.org]
            }
            else{
              return "orange"
            }})
        .attr("fill-opacity",0.3) ;
          
        }

        g.append("circle")
        .attr("cx", function(d) {
          if(!(d3.select(this.parentNode).select("ellipse")).empty()){
            return d3.select(this.parentNode).select("ellipse").attr("cx");
          }
          else{
            return pixelSelection(startWidth, endWidth, data, d.start, n, circleAmount,previusSelectionStart,previusSelectionEnd);
          } 
        
        })
        .attr("cy", function(d){
           if(!(d3.select(this.parentNode).select("ellipse")).empty()){
            return d3.select(this.parentNode).select("ellipse").attr("cy");
          }
          else{
           let point =typeMap(data,endHeight)[d.type];
          let segmentHeight = endHeight/typeCount(data)
          return getRandomInt(point-segmentHeight+30,(point - 30))
          } 
          
        })
        .attr("r",function(d) {
          if(!(d3.select(this.parentNode).select("ellipse")).empty()){
              if (d3.select(this.parentNode).select("ellipse").attr("rx") <30){
              return d3.select(this.parentNode).select("ellipse").attr("rx");
          }
          else
            return 30;
          }
          else return 30;
          }
          )
        .attr("fill", function(d){
            if(Object.keys(d).includes("org")){
              return map[d.org]
            }
            else{
              return "orange"
            }})
        .attr("fill-opacity",0.5) ;



    g.append("text")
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
          return d3.select(this.parentNode).select("circle").attr("cx");
        }).
        attr("y", function(d) {
          return d3.select(this.parentNode).select("circle").attr("cy");
          })
        
        .attr("fill", "black")
        .attr("text-anchor","middle");
      
    const bBox = g.select("text").node().getBBox()
  
      g.insert("rect", "text")
        .attr("x", bBox.x -2)
        .attr("y", bBox.y-2)
        .attr("rx", 3)
        .attr("width",bBox.width+4)
        .attr("height", bBox.height+4)
        .attr("fill", function(d){
            if(Object.keys(d).includes("org")){
              return map[d.org]
            }
            else{
              return "orange"
            }})
        .attr("visibility", "hidden");
    })

}


function openWindow(svg,g,data){
  const boxWidth = 350;
  const boxHeight = 250;
  const textEl = g.querySelector("text");
  const objectInfo= searchByName(textEl.textContent,data)
  console.log(textEl.textContent)
  let circleCenterX = parseInt(g.querySelector("circle").getAttribute("cx"));
  let circleCenterY = parseInt(g.querySelector("circle").getAttribute("cy"));
  let circleR = parseInt(g.querySelector("circle").getAttribute("r"))
  const skr = d3.select(".data-circle")
  const infoWindow = svg.append("foreignObject")
  .style("overflow-y", "auto")
  .attr("x", circleCenterX - boxWidth/2)
  .attr("y",function(d){
    console.log("1111111")
    let y = circleCenterY - boxHeight - circleR -20
    if(y<0){
      y= circleCenterY + circleR+20
    }
    return y
  } )
  .attr("class","infoBox")
  .attr("width", boxWidth)
  .attr("height", boxHeight);
  console.log("22222222")
  const div =infoWindow.append("xhtml:div")
  .style("width", "100%")
  .style("height", "100%")
  .style("position", "static")
  .style("margin", "0")  
  .style("background", "#f0f0f0")
  .style("border", "1px solid #ccc")
  .style("padding", "8px")
  .style("overflow-wrap", "anywhere")
  .style("word-break", "break-word")
  .style("overflow-y", "auto");

  for (let i=2;i<Object.keys(objectInfo).length;i++){
    if(Object.keys(objectInfo)[i] ==="name"){
      div.append("h2").text(objectInfo[Object.keys(objectInfo)[i]])
        .style("text-align","center")
    }
    else{
      const p = div.append("p")
      p.append("b")
        .text(Object.keys(objectInfo)[i]+": ");
      p.append("span")
        .text(objectInfo[Object.keys(objectInfo)[i]]);


      //div.append("p").text(Object.keys(objectInfo)[i]+": "+objectInfo[Object.keys(objectInfo)[i]]);
      
    }
    
  }
  console.log("333333")
  div.append("button")
    .text("close")
    .on("click", function(event){
      infoWindow.remove()
      const ellipse =g.querySelector("ellipse");
      const circle = g.querySelector("circle");
      const text = g.querySelector("text");
      const rect=g.querySelector("rect");
      if(ellipse ==null){
        circle.removeAttribute("style");
      }
      
      else{
        ellipse.removeAttribute("style");
      }
      text.removeAttribute("style")
      rect.removeAttribute("style")
      infoBoxState.open=false;
    }
    );
    
}



export{drawData,timeLine,selectionTimeline,selectionDrawData,openWindow};