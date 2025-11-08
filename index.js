document.getElementById('submit').addEventListener('click', checkscore);

function checkscore() {
  const score = parseInt(document.getElementById('score').value);
  const result = document.getElementById('result');

  if (score >=80) {
    result.textContent = 'A';
  }
  else if (score >=70) {
    result.textContent = 'B';
  } 
  else if (score >=60) {
    result.textContent = 'C';
  } 
  else if (score >=50) {
    result.textContent = 'D';
  } 
  else if (score >=40) {
    result.textContent = 'E';
  } 
  else if (score <40) {
    result.textContent = 'F';
  } 
  else {
    result.textContent = 'Invalid Score';
  }
}