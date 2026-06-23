const workoutList =
document.getElementById("workoutList");

const mealList =
document.getElementById("mealList");

function addWorkout(){

    const input =
    document.getElementById("workoutInput");

    if(input.value==="") return;

    let li =
    document.createElement("li");

    li.textContent = input.value;

    workoutList.appendChild(li);

    saveData();

    input.value="";
}

function addMeal(){

    const input =
    document.getElementById("mealInput");

    if(input.value==="") return;

    let li =
    document.createElement("li");

    li.textContent = input.value;

    mealList.appendChild(li);

    saveData();

    input.value="";
}

function saveData(){

    localStorage.setItem(
        "workouts",
        workoutList.innerHTML
    );

    localStorage.setItem(
        "meals",
        mealList.innerHTML
    );
}

function loadData(){

    workoutList.innerHTML =
    localStorage.getItem("workouts") || "";

    mealList.innerHTML =
    localStorage.getItem("meals") || "";
}

loadData();

document.getElementById("themeBtn")
.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

const ctx =
document.getElementById('weightChart');

new Chart(ctx, {
type: 'line',
data: {
labels: ['Jan','Feb','Mar','Apr','May','Jun'],
datasets: [{
label: 'Weight (kg)',
data: [82,80,78,77,75,73],
borderWidth: 3,
tension:0.4
}]
},
options: {
responsive:true
}
});