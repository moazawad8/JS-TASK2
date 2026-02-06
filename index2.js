let isPowerOn = true;
let currentTemp = 24;

const modes = ["❄", "☀", "💧", "🍃"];
const fans = ["AUTO", "LOW", "MED", "HIGH"];

let modeIndex = 0;
let fanIndex = 0;

const screen = document.getElementById("screen");
const remote = document.getElementById("remote");

function togglePower() {
	isPowerOn = !isPowerOn;
	screen.classList.toggle("screen-off");
	remote.classList.toggle("off");
}

function changeTemp(value) {
	if (!isPowerOn) return;

	currentTemp += value;
	if (currentTemp > 30) currentTemp = 30;
	if (currentTemp < 16) currentTemp = 16;

	updateScreen();
}

function changeMode() {
	if (!isPowerOn) return;

	modeIndex = (modeIndex + 1) % modes.length;
	updateScreen();
}

function changeFan() {
	if (!isPowerOn) return;

	fanIndex = (fanIndex + 1) % fans.length;
	updateScreen();
}
let timerTimeout = null;

function setTimer() {
	if (!isPowerOn) return;

	let minutes = prompt("بعد كام دقيقة يتم إيقاف التكييف؟", "10");

	minutes = parseInt(minutes);

	if (isNaN(minutes) || minutes <= 0) {
		alert("ادخل رقم صحيح");
		return;
	}

	if (timerTimeout) {
		clearTimeout(timerTimeout);
	}

	timerTimeout = setTimeout(() => {
		togglePower();
		alert("تم إيقاف التكييف بواسطة المؤقت");
	}, minutes * 60000);

	alert("تم ضبط المؤقت على " + minutes + " دقيقة");
}

function updateScreen() {
	document.getElementById("tempDisplay").innerText = currentTemp;
	document.getElementById("modeIcon").innerText = modes[modeIndex];
	document.getElementById("fanSpeed").innerText = fans[fanIndex];
}

function updateClock() {
	const now = new Date();
	let h = now.getHours();
	let m = now.getMinutes();

	if (h < 10) h = "0" + h;
	if (m < 10) m = "0" + m;

	document.getElementById("clockDisplay").innerText = h + ":" + m;
}

setInterval(updateClock, 1000);
updateClock();
updateScreen();
