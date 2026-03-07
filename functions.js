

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
  var difference=getLastDecade(data)-getFirstDecade(data);
 // var difference=getMaxYear(data)-getMinYear(data)
  return difference;
}

function getMaxYear(data){
  var currentMax=0;
  for (let i = 0; i < Object.keys(data).length ; i++) {
  if(data[i].end>currentMax){
      currentMax = data[i].end;
  }
}
  for (let i = 0; i < Object.keys(data).length ; i++) {
  if(data[i].start>currentMax){
      currentMax = data[i].start;
  }
}
return currentMax;
}


function getFirstDecade(data){
  var decade = Math.floor((getMinYear(data)/10))*10;
  return decade;
}

function getLastDecade(data){
  var decade = Math.ceil((getMaxYear(data)/10))*10;
  return decade;

}

function firstPoint(data){
  const n= digitCount(getYearDif(data));
  const calculation = Math.floor(getFirstDecade(data)/(10**(n-1)))*(10**(n-1))
  if (getYearDif(data) % (10**n) ==0 ){
    return calculation
  }
  else{

  
  var firstPoint=Math.floor(getFirstDecade(data)/(10 ** n))*(10**n);
  
return firstPoint}
}


function lastPoint(data){
  const n= digitCount(getYearDif(data));
  const calculation = Math.ceil(getLastDecade(data)/(10**(n-1)))*(10**(n-1))
  if (getYearDif(data) % (10**n) ==0 ){
    return calculation
  }
  else{
  var lastPoint=Math.ceil(getLastDecade(data)/(10 ** n))*(10**n);
  return lastPoint;}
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
  var exponent = digitCount(lastPoint(data)-firstPoint(data))
  var numberCircles = Math.ceil((lastPoint(data)-firstPoint(data))/(10 ** exponent ))
  /*if(((getYearDif(data)) % (10** exponent)==0) ) {
    let result = Math.ceil((lastPoint(data)-firstPoint(data))/(10**(exponent-1)))
    console.log("result 1",result)
    return result
    
  }
  else {*/
    return numberCircles
  //}
  
}





//function for calculating the end point for the zoom
function selectionEnd(data,n,previusSelectionStart,previusSelectionEnd){
 // console.log("selectionEnd")
let start = firstPoint(data)
let previousStartLength=previusSelectionStart.length
let selectionArrayStart = previusSelectionStart[previousStartLength -1] //the last added thing into previousSelection=[]
  if (previusSelectionEnd.length === 0){
  //console.log("1 -----------------")
 let end = (((lastPoint(data)-start) /numberOfCircles(data))*(n+1))+start
 //console.log(end)
 return end;
}
else{
  let startSelection=0
  if(start == selectionArrayStart){
    startSelection = selectionArrayStart + ((previusSelectionEnd[previusSelectionEnd.length -1]-selectionArrayStart)/10)*(n+1)
  }
  else{
    startSelection = selectionArrayStart + ((previusSelectionEnd[previusSelectionEnd.length -1]-selectionArrayStart)/10)*(n)
  }
  //console.log("2-------------------")
  //not sure musim domyslet
//console.log(startSelection)
return startSelection
}
 
}

function selectionStart(data,n,previusSelectionStart,previusSelectionEnd){
  //console.log("selectionStart")
  
  let start = firstPoint(data)
  let previousStartLength=previusSelectionStart.length
  let selectionArrayStart = previusSelectionStart[previousStartLength -1] //the last added thing into previousSelection=[]
  //console.log("previousStartLength",previousStartLength)
  //console.log("selectionArrayStart",selectionArrayStart)
  if(previousStartLength === 0){
      console.log("1 -----------------",n)
      let startSelection = start + (((lastPoint(data)-start) /numberOfCircles(data))* n)
      console.log("option 0",startSelection)
      return startSelection
  }
  else{
    let startSelection=0
    if(start == selectionArrayStart){
      startSelection = selectionArrayStart + ((previusSelectionEnd[previusSelectionEnd.length -1]-selectionArrayStart)/10)*(n)
    }
    else{
      startSelection = selectionArrayStart + ((previusSelectionEnd[previusSelectionEnd.length -1]-selectionArrayStart)/10)*(n-1)
    }
    //console.log("2 -----------------")
    //console.log("selectionArrayEnd",previusSelectionEnd[previusSelectionEnd.length -1])
      //not sure musim domyslet
    console.log("option 1",startSelection)
    return startSelection
}

}

function segmentCount(start,end){
  var segments = Math.ceil((end-start)/(10 ** digitCount(end-start)))
  return segments;

}

function selectionPointArray(selectionStart,selectionEnd,data){
  //console.log(selectionStart)
  //console.log(selectionEnd)
    let selectionPointArray=[]
    selectionPointArray[0]=firstPoint(data)
    let increment = (selectionEnd-selectionStart)/10
    if(firstPoint(data)==selectionStart){
      //first segment
      let sum = selectionStart
      let i = 1
      while (sum != selectionEnd){
        sum = sum + increment
        selectionPointArray[i]=sum
        i++
      }
      selectionPointArray[i]=lastPoint(data)
      return selectionPointArray
    }
    else if (lastPoint(data)==selectionEnd){
      //last segment
      let sum = selectionStart
      selectionPointArray[1]=selectionStart
      let i = 2
      while (sum != selectionEnd){
        sum = sum + increment
        selectionPointArray[i]=sum
        i++
      }
      return selectionPointArray
    }
    else{
      //between
      let sum = selectionStart
      selectionPointArray[1]=selectionStart
      let i = 2
      while (sum != selectionEnd){
        sum = sum + increment
        selectionPointArray[i]=sum
        i++
      }
      selectionPointArray[i]=lastPoint(data)
      return selectionPointArray
    }
};


function pixelSelection(startWidth,endWidth,data,year,n,circleAmount,previusSelectionStart,previusSelectionEnd){
  let segmentLengthSelection = (endWidth - startWidth)/circleAmount
  let StartSelection = selectionStart(data,n,previusSelectionStart,previusSelectionEnd)
  let endSelection = selectionEnd(data,n,previusSelectionStart,previusSelectionEnd)
  let firstYear = firstPoint(data)
  let lastYear = lastPoint(data)
  if (year <StartSelection ){
    let pixelsPerYear = segmentLengthSelection / (StartSelection - firstYear)
    let point = startWidth + (year - firstYear)*pixelsPerYear
   return point 
  }
  else if ((year>= StartSelection) && (year <= endSelection )){
    let pixelsPerYear = (10* segmentLengthSelection) /(endSelection - StartSelection)
    if(StartSelection == firstYear){
      
      let point = startWidth+ (year - StartSelection)*pixelsPerYear
      
      return point
    }
    else {
      let point = startWidth+segmentLengthSelection+ (year - StartSelection)*pixelsPerYear
    
      return point
    }
   
    

  }
   else {
      if (endSelection == lastYear){
        let pixelsPerYear = (10* segmentLengthSelection) /(endSelection - StartSelection)
        let point = startWidth+segmentLengthSelection+ (year - StartSelection)*pixelsPerYear
       
        return point
      }
      else{
        let pixelsPerYear = segmentLengthSelection / (lastYear - endSelection)
        let point = startWidth + (segmentLengthSelection*circleAmount) + (year-lastYear)*pixelsPerYear
        return point
      }
    }

}

function searchByName(name,data){
  for( let i=0; i<Object.keys(data).length;i++){
    if (data[i].name == name){
      return data[i]
    }
  }

}


function typeCount(data){
  let values=[]
  let count=0
  for(let item of data){
    if (!(values.includes(item.type))){
      values.push(item.type);
      count++;
    }
  }
  return count
}

function typeArray(data){
  let values=[]
  for(let item of data){
    if (!(values.includes(item.type))){
      values.push(item.type);
    }
  }
  return values
}

function typeMap(data,timeLineHeight){
  let map={}
  let count=typeCount(data)
  let array=typeArray(data)
  let segmentLength=timeLineHeight/count
  for (let i=1;i<count+1;i++){
    map[array[i-1]]=i*segmentLength;
  }
  return map
}

function orgCount(data){
  let values=[]
  let count=0
  for(let item of data){
    if (!(values.includes(item.org))){
      if (Object.keys(item).includes("org")){
        values.push(item.org);
        count++;
      }
      
    }
  }
  return count
}

function orgArray(data){
  let values=[]
  for(let item of data){
    if (!(values.includes(item.org))){
      values.push(item.org);
    }
  }
  return values
}

function orgMap(data,timeLineHeight){
  let map={}
  let count=orgCount(data)
  let array=orgArray(data)
  let amountTypes=typeCount(data)
  let segmentLength=((timeLineHeight/amountTypes)-60)/(count-1)
  for (let i=0;i<count;i++){
    map[array[i]]=i*segmentLength +30;
  }
  return map
}




export { segmentLength,calculateStarterPoint,numberOfCircles,firstPoint,lastPoint,pixelsPerYear,getRandomInt,selectionEnd,selectionStart,segmentCount,getYearDif,getFirstDecade,getLastDecade,digitCount,selectionPointArray,pixelSelection,searchByName,typeCount,typeMap,typeArray,orgMap};