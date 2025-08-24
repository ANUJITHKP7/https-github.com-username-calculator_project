function insert(num) {
  let result = document.getElementById("result");
  
  if (num === '^2') {
    result.value = Math.pow(result.value, 2);
  } else if (num === '^3') {
    result.value = Math.pow(result.value, 3);
  } else {
    result.value += num;
  }
}

function clearScreen() {
  document.getElementById("result").value = "";
}

function del() {
  let result = document.getElementById("result");
  result.value = result.value.slice(0, -1);
}

function calculate() {
  try {
    let result = document.getElementById("result");
    result.value = eval(result.value);
  } catch {
    alert("Invalid Input!");
  }
}
