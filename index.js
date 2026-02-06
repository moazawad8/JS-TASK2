function hours() {
	let hours = +prompt("Enter hours:");
	let cost = 0;
	if (hours <= 2) {
		cost = 10;
		console.log("Cost for first 2 hours: " + cost);
	} else {
		cost = 10 + (hours - 2) * 5;
		console.log("Cost for additional hours: " + cost);
	}
	let total = cost + cost * 0.14;
	console.log("Total cost including tax: " + total);
}
