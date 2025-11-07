const container = document.querySelector('#container');
const button = document.querySelector('#buttonContainer'); 

function getRandomHexColor() {
  return '#' + Math.floor(Math.random() * 16777215).toString(16);
}

function createGrid(num) {
    if (num > 100) {
        num = 100
        alert('100 x 100 is the maximum grid numbers')
    } 
    container.textContent = '';

    let total = num * num;
    
    for (let index = 1; index <= total; index++) {
        const div = document.createElement('div');
        div.setAttribute('class', 'child');
        div.style.setProperty('--number', num);
        div.addEventListener('mouseover', () => {
            div.style.backgroundColor = getRandomHexColor();
        })
        container.append(div);
    }

}



const btn = document.createElement('button');
btn.textContent = 'New Canvas';
button.append(btn);
btn.addEventListener('click', () => {
    const newGrid = prompt('How many box row & column would you like?')
    if (newGrid > 0) {
        createGrid(parseInt(newGrid));
    }
})

let grid = 16;
createGrid(grid);

// if (newGrid) {
//     createGrid(newGrid);
// } else {
//     createGrid(grid);
// }

// LOOP create X number of div 
// SET a class for the div
// CREATE grid like structure X * X based on number X
    // set height and width of child div
        // get the number of box in each side
        // 100% / number of box => in css
    // set specific number of col and row in flexbasis
// ADDEVENTLISTENER change color when mouseover