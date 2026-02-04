let temperature = 1;  
let maxTemp = 3;
let minTemp = 1;


  const degree = document.querySelector(".degree h1");

  const minusBtn = document.querySelector(".two2 .mostatel:first-child");
  const plusBtn = document.querySelector(".two2 .mostatel:last-child");

 
  plusBtn.addEventListener("click", () => {
    let current = parseInt(degree.textContent);
    if(current < 30) {  
      degree.textContent = current + 1;
    }
  });

  minusBtn.addEventListener("click", () => {
    let current = parseInt(degree.textContent);
    if(current > 16) { 
      degree.textContent = current - 1;
    }
  });

