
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
        setOpacity = false;
        console.log("Rgb button clicked");
    })
    
blackButton.addEventListener("click", (event) => {
    setBlack = true;
    setRGB = false;
    setOpacity = false;
    // console.log("black button clicked");
    

})

opacityButton.addEventListener("click", (event) => {
    setOpacity = true;
    setBlack = false; 
    setRGB = false;
    // reset grid to original color;
    
    // console.log("opacity button clicked");


})





function randomRGBColor() {
    let r = Math.random() * 255;
    let g = Math.random() * 255;
    let b = Math.random() * 255;

    return "rgb(" +  r + "," + g + "," + b + ")";
}




box.forEach((box) => {
    box.addEventListener('mouseenter', (event) => {
    
    if(setRGB) {
        
        box.style.backgroundColor = randomRGBColor();
    }

    if(setBlack){
        if(setOpacity == true){
            setOpacity = false;
            
            console.log("this runs!");
        }
        
        event.currentTarget.style.opacity = 1; // this is referring to the box
        event.currentTarget.classList.add("set-opacity-black");
        box.style.backgroundColor = "#000000";
        
        console.log(event.currentTarget.style.opacity);

    }
    
    if(setOpacity){
        // reset the grid back to original color
    
        // when you toggle this, when the box is grey, the opacity is something like 0.1
        // so when you change the box.style.background = black its black but with opacity 0.1
    
        event.currentTarget.classList.remove("set-opacity-black");
        let currentOpacity = Number(event.currentTarget.style.opacity);
    
        console.log(currentOpacity);
        box.style.backgroundColor = "#000000";
        event.currentTarget.style.opacity = Math.min(currentOpacity + 0.1, 1);      

      
        
    }

    


   
})
})

