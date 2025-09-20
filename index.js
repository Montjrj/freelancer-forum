/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function randOf(arr){
    return arr[Math.floor(Math.random() * arr.length)];
}


function randInt(min, max){
    return Math.floor(Math.random() * (max - min +1 )) + min; 
}

function makeFreelancer (){
    const name = randOf(NAMES); 
    const occupation = randOf(OCCUPATIONS); 
    const rate = randInt(PRICE_RANGE.min, PRICE_RANGE.max)
    
    const freeLancerObj = {name,occupation,rate} 
    return freeLancerObj; 
    
}

const freeLancer_Array = Array.from({length: NUM_FREELANCERS}, () => makeFreelancer());

function aveRate(){
  let total = 0; 
  for(let i =0; i < freeLancer_Array.length; i++){
    total += freeLancer_Array[i].rate
  }
  return total/freeLancer_Array.length; 
}
const aveRateOfALL = aveRate(); 

function Elfree(freeLancerObj){

  let app = document.querySelector("#app")
  let freelancercomp = document.createElement("div")
  freelancercomp.innerHTML = `<h1> name: ${freeLancerObj.name} </h1>
  <h1>occupation: ${freeLancerObj.occupation}</h1>
  <h1> rate: ${freeLancerObj.rate}</h1>
  `
  return freelancercomp; 


}
function FreelancerCard(freelancer) {
  const card = document.createElement("div");
  card.className = "freelancer";
  card.innerHTML = `
    <h3>${freelancer.name}</h3>
    <p>Occupation: ${freelancer.occupation}</p>
    <p>Rate: $${freelancer.rate}/hr</p>
  `;
  return card;
}
function FreelancersList(freelancers) {
  const list = document.createElement("div");
  list.className = "freelancers-list";

  freelancers.forEach(f => {
    list.appendChild(FreelancerCard(f));
  });

  return list;
}
function AverageRate(freelancers) {
  const total = freelancers.reduce((sum, f) => sum + f.rate, 0);
  const avg = freelancers.length ? total / freelancers.length : 0;

  const wrap = document.createElement("div");
  wrap.className = "average-rate";
  wrap.innerHTML = `<h2>Average Rate: $${avg.toFixed(2)}/hr</h2>`;
  return wrap;
}
function render() {
  const app = document.querySelector("#app");
  if (!app) {
    console.error("No element with id='app' found.");
    return;
  }