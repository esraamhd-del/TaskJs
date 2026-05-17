let hexArray=[0,1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F'];

//console.log(Math.floor(Math.random()*hexArray.length));  دة بيمثل ال index

let ARRcolor=[];

for(let i=0; i<6;i++)
{
    ARRcolor.push(hexArray[Math.floor(Math.random()*hexArray.length)]);
}

//console.log(ARRcolor);

let stcolor=`#${ARRcolor.join("")}`; //array to string

document.body.append(stcolor);

document.body.style.backgroundColor=stcolor;