const farts = [
    new Audio("fart-4-228244.flac"),
    new Audio("fart-83471.flac")
]

let shaking = false;
let counter = 0;
function finishFart() {
    shaking = false;
}

for (let fart of farts) {
    fart.onended = finishFart;
}

clickMe.onmousedown = () => {
    counter += 1;
    if (counter > 15) {
	clickMe.innerText = "stop already.";
    } else if (counter > 10) {
	clickMe.innerText = "Oh man...";
    } else if (counter > 5) {
	clickMe.innerText = "Oh... you're into that?";
    } else {
	clickMe.innerText = "Gotchu!!!";
    }
    const fartIndex = Math.floor(Math.random()*farts.length);
    farts[fartIndex].currentTime = 0;
    farts[fartIndex].play()
    shaking = true;
}

let prevTimestamp = 0;
function frame(timestamp) {
    const deltaTime = (timestamp - prevTimestamp)/1000;
    prevTimestamp = timestamp;
    if (shaking) {
	const x = Math.random()*2 - 1 + 50;
	const y = Math.random()*2 - 1 + 50;
	clickMe.style.left = `${x}%`;
	clickMe.style.top  = `${y}%`;
	shaking -= deltaTime;
    } else {
	clickMe.style.left = "50%";
	clickMe.style.top  = "50%";
    }
    window.requestAnimationFrame(frame);
}

window.requestAnimationFrame((timestamp) => {
    prevTimestamp = timestamp;
    window.requestAnimationFrame(frame);
});
