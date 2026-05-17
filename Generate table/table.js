let data=[["Esraa","Mahmoud",19],
         ["Mustafa","Mahmoud",15],
         ["Mariam","Mahmoud",10]
];


let table=document.createElement('table');
table.className='table';

let row=document.createElement('tr');

let head=['first name','last name','age'];
head.forEach(element=>{
    let cell=document.createElement('th');
    let context=document.createTextNode(element);
    cell.appendChild(context);
    row.appendChild(cell);
})

table.appendChild(row);


data.forEach(element=>{
    generateTable(element);
    
})



function generateTable(arrData)
{
    let row=document.createElement('tr');

    arrData.forEach(element => {
    let cell=document.createElement('td');
        cell.textContent=element;
        row.appendChild(cell);
    });

    table.appendChild(row);
}

document.body.append(table);

table.style.cssText=`
    border:2px solid black;
    border-spacing:10px;
    width:500px;
    height:300px;
    background-color:#eee;
    color:black;
    padding : 5px;
    text-align:center;
    margin:auto;
    border-collapse:collapse;  
    
`

let cells=document.querySelectorAll('td,th');

cells.forEach(cell=>{
    cell.style.cssText=`
    padding:3px;
    border:1px solid black;
    text-align:center;
    vertical-align:middle;
    
    color:red;
    font-size:20px;
    
`
})

document.body.style.background='#ccc'
