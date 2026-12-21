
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


let blackButton = document.querySelector(".is-hovered");
let setBlack = false;

rgbButton.addEventListener("click", () => {
        setRGB = true;
        setBlack = false;
        console.log("Rgb button clicked");
    })
    
blackButton.addEventListener("click", () => {
    setBlack = true;
    setRGB = false;
    console.log("black button clicked");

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
        
        box.style.backgroundColor = randomRGBColor();
    }

    if(setBlack){
        
        box.style.backgroundColor = "#000000";
    }
    

    


   
})
})

