const decrease = document.getElementById("decrease");
const reset = document.getElementById("reset");
const increase = document.getElementById("increase");
const countLabel = document.getElementById("countLabel");

let count = 0;
increase.onclick = function(){
  count++;
  countLabel.textContent = count;
  if(count === 10){
    document.body.style.backgroundColor = "yellow"
  }
    if(count > 10){
    document.body.style.backgroundColor = ""
  }
}
decrease.onclick = function(){
  count--;
  countLabel.textContent = count;
  let results = "You're Going DownWard!"
  if(count < 10){
    document.body.style.backgroundColor = ""
  }
  if(count === -1){
    document.getElementById("result").textContent = results
  }
  if(count > -1){
    document.getElementById("result").textContent = ""
  }
    if(count < -1){
    document.getElementById("result").textContent = ""
  }
}
reset.onclick = function(){
  count = 0;
  countLabel.textContent = count;
  document.body.style.backgroundColor = ""
}