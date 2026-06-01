function addingToPlate(event){

    event.preventDefault();
      
    let red = document.getElementById("redSpectrumColor").value ;
    let green = document.getElementById("greenSpectrumColor").value ;
    let blue = document.getElementById("blueSpectrumColor").value ;

if(red === "" || green === "" || blue === "" ){
    alert("Invalid Enter number from 0-255")
    return; 

}
let tbody = document.getElementById("colorTableBody");

tbody.innerHTML += `
<tr>
<td style="color: red"> ${red}</td>
<td style="color: green">  ${green} </td>
<td style="color: blue"> ${blue} </td>
<td style="background-color: rgb(${red}, ${green}, ${blue})"></td>
<td>${new Date()}</td> 

</tr>
`; 

let colors = JSON.parse(localStorage.getItem("colors")) || []

colors.push({ red: red, green: green, blue: blue })


let rowCount = document.getElementById("rowCountDisplay")

rowCount.textContent = colors.length


localStorage.setItem("colors",JSON.stringify(colors));

}

function loadColors(){

let tbody = document.getElementById("colorTableBody");
let colors = JSON.parse(localStorage.getItem("colors")) || []

for(const color of colors ) {

tbody.innerHTML += `
<tr>
<td style="color: red"> ${color.red}</td>
<td style="color: green">  ${color.green} </td>
<td style="color: blue"> ${color.blue} </td>
<td style="background-color: rgb(${color.red}, ${color.green}, ${color.blue})"></td>
<td>${new Date()}</td> 

</tr>
`; 

}
let rowCount = document.getElementById("rowCountDisplay")

rowCount.textContent = colors.length


}

loadColors()
