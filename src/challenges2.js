// Desafio 11
function generatePhoneNumber(numberArray) {
  // seu código aqui


}

// Desafio 12
function triangleCheck(linhaA, linhaB, linhaC) {
    // seu código aqui
    let checkA = linhaA < linhaB + linhaC && linhaA > Math.abs(linhaB - linhaC);
    // check linhaB
    let checkB = linhaB < linhaA + linhaC && linhaB > Math.abs(linhaA - linhaC);
    // check linhaC
    let checkC = linhaC < linhaB + linhaA && linhaC > Math.abs(linhaB - linhaA);
  
    return checkA && checkB && checkC;
  }

// Desafio 13
function hydrate(drink) {
  // seu código aqui
  let amountOfDrinks = drink.match(/\d+/g).map(Number);
  let glassOfWater = amountOfDrinks.reduce((a, b) => a + b, 0);
  let result = '';
  if (glassOfWater === 1) {
    result = `${glassOfWater} copo de água`;
  } else {
    result = `${glassOfWater} copos de água`;
  }
  return result;
}


module.exports = {
  generatePhoneNumber,
  hydrate,
  triangleCheck,
};
