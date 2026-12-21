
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


let opacityButton = document.querySelector(".opacity");
let setOpacity = false;

let isHovered = true;

rgbButton.addEventListener("click", () => {
        setRGB = true;
        console.log("Rgb button clicked");
    })
    
opacityButton.addEventListener("click", () => {
    setOpacity = true;
    console.log("opacity button clicked");

})



function randomRGBColor() {
    let r = Math.random() * 255;
    let g = Math.random() * 255;
    let b = Math.random() * 255;

    return "rgb(" +  r + "," + g + "," + b + ")";
}


box.forEach((box) => {
    box.addEventListener('mouseenter', () => {
    
    if(setRGB) {
        isHovered = false;
        setOpacity = false;
        box.style.backgroundColor = randomRGBColor();
        console.log(setRGB);
    }
    
    if(setOpacity) {
        isHovered = false;
        setRGB = false;
        // I am confused on how to setopacity to get darker each time
        // should i use a function? 
         /* 
            What will the function do? 
            The function sets the box.style.opacity to be + 0.1
            When I tried that it permanently sets the opacity higher so every next box is darker

        */
       box.style.backgroundColor = "grey";
        
    }

    if(isHovered) {
        setRGB = false;
        setOpacity = false;
        box.style.backgroundColor = "#000000";
    }
    
    


   
})
})

