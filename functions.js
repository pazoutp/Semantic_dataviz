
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


export { segmentLength,calculateStarterPoint,numberOfCircles,firstPoint,lastPoint,pixelsPerYear,getRandomInt};