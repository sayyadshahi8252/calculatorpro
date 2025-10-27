let decbutton = document.getElementById('decrement');
let incbutton = document.getElementById('increment');
let clearcounts = document.getElementById('clear');
let display = document.getElementById('countsDisplay');
let errormsg = document.querySelector('.error-message');

decbutton.addEventListener("click", () => {
  let count = parseInt(display.innerText);

  if (count > 0) {
    count--;
    display.innerText = count;
    errormsg.style.display = count === 0 ? "block" : "none"; 
    clearcounts.style.display = "block";
  }
  decbutton.disabled = count === 0;
});

incbutton.addEventListener("click", () => {
  let count = parseInt(display.innerText);
  count++;
  display.innerText = count;
  decbutton.disabled = false;
  errormsg.style.display = "none";
  clearcounts.style.display = "block";
});

clearcounts.addEventListener("click", () => {
  display.innerText = 0;
  errormsg.style.display = "block";
  clearcounts.style.display = "none";
  decbutton.disabled = true;
});
