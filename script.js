
let divNumber = 1;
let outerGrid = document.querySelector(".outer-grid");

//This creates a box with associated classnames
for(let i=1; i < 257; i ++){
    let div = document.createElement('div');
    div.classList.add('box','box' + divNumber);
    outerGrid.append(div);
    divNumber += 1;
    
}

let box = document.querySelectorAll(".box");
let setRGB = false;
let rgbButton = document.querySelector(".rgb-button");

let listenForMouseEnter = function () {
    box.addEventListener('mouseenter', () => {
    // What this does is whenever the mouse hovers over the element, the classname 'is-hovered' is added
    // This is constantly checked always listening
    if(box.className != 'color-black'){
        box.classList.add('color-black');

    }  

     if(box.className != 'rgb' && setRGB == true) {
        // turn off color-black
        box.classList.remove('color-black');
        box.classList.add("rgb");
    }

}
document.querySelectorAll('.box').forEach((box) => {
    

    rgbButton.addEventListener("click", () => {
        setRGB = true;
    })
    

   
    box.addEventListener("mouseleave", () => {
        if(box.className == 'color-black'){
            // do nothing, keep it black

        } else if (box.classList == 'rgb'){
            // 
        }
    })
   
})
})

// When I click on the button "Random Colors" I want it to randomly generate colors for the boxes

/* I was thinking of the solution of just having things toggled. */