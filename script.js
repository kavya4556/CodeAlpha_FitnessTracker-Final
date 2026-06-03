let activities =
JSON.parse(localStorage.getItem("activities")) || [];

let chart;

displayActivities();
updateDashboard();
createChart();

function addActivity(){

const exercise =
document.getElementById("exercise").value;

const duration =
Number(document.getElementById("duration").value);

const calories =
Number(document.getElementById("calories").value);

const steps =
Number(document.getElementById("steps").value);

const date =
document.getElementById("date").value;

if(
!exercise ||
!duration ||
!calories ||
!steps ||
!date
){
alert("Fill all fields");
return;
}

activities.push({
exercise,
duration,
calories,
steps,
date
});

localStorage.setItem(
"activities",
JSON.stringify(activities)
);

displayActivities();
updateDashboard();
createChart();

document
.querySelectorAll("input")
.forEach(i=>i.value="");
}

function displayActivities(){

let table =
document.getElementById("activityTable");

table.innerHTML="";

activities.forEach((a,index)=>{

table.innerHTML += `
<tr>
<td>${a.date}</td>
<td>${a.exercise}</td>
<td>${a.duration}</td>
<td>${a.calories}</td>
<td>${a.steps}</td>
<td>
<button onclick="deleteActivity(${index})">
🗑
</button>
</td>
</tr>
`;

});
}

function deleteActivity(index){

activities.splice(index,1);

localStorage.setItem(
"activities",
JSON.stringify(activities)
);

displayActivities();
updateDashboard();
createChart();
}

function updateDashboard(){

let totalSteps=0;
let totalCalories=0;
let totalDuration=0;

activities.forEach(a=>{

totalSteps+=a.steps;
totalCalories+=a.calories;
totalDuration+=a.duration;

});

document.getElementById("totalSteps")
.innerText=totalSteps;

document.getElementById("totalCalories")
.innerText=totalCalories;

document.getElementById("totalDuration")
.innerText=totalDuration+" mins";

let goal=10000;

let percent=
Math.min((totalSteps/goal)*100,100);

document.getElementById("progressFill")
.style.width=percent+"%";

document.getElementById("progressText")
.innerText=percent.toFixed(0)+"% Completed";
}

function createChart(){

const labels=
activities.map(a=>a.exercise);

const data=
activities.map(a=>a.calories);

const ctx=
document.getElementById("fitnessChart");

if(chart){
chart.destroy();
}

chart=
new Chart(ctx,{
type:"bar",
data:{
labels:labels,
datasets:[{
label:"Calories Burned",
data:data
}]
}
});
}