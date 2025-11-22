const form = document.getElementById('quadratic-form');
const equationDiv = document.getElementById('equation');
const solutionDiv = document.getElementById('solution');
const resultDiv = document.getElementById('result');

form.addEventListener('submit', (e) => {
	e.preventDefault();
	const a = parseFloat(document.getElementById('a').value);
	const b = parseFloat(document.getElementById('b').value);
	const c = parseFloat(document.getElementById('c').value);

	// Display the equation
	equationDiv.innerText = `Equation: ${a}x^2 + ${b}x + ${c} = 0`;

	// Calculate the discriminant
	const discriminant = b**2 - 4*a*c;

	// Display the solution
	if (discriminant < 0) {
		solutionDiv.innerText = 'No real solutions';
		resultDiv.innerText = '';
	} else if (discriminant === 0) {
		const root = -b / (2*a);
		solutionDiv.innerText = 'Solution:';
		resultDiv.innerText = `x = ${root}`;
	} else {
		const root1 = (-b + Math.sqrt(discriminant)) / (2*a);
		const root2 = (-b - Math.sqrt(discriminant)) / (2*a);
		solutionDiv.innerText = 'Solutions:';
		resultDiv.innerText = `x1 = ${root1}, x2 = ${root2}`;
	}
});


