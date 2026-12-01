
import calculatorInfo, {
    add,
    subtract,
    multiply,
    divide
} from "./calculator.js";

const firstNumber = document.getElementById("firstNumber");
const secondNumber = document.getElementById("secondNumber");
const operation = document.getElementById("operation");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.getElementById("result");

document.getElementById("title").textContent =
    calculatorInfo();

calculateBtn.addEventListener("click", () => {

    const firstValue = firstNumber.value.trim();
    const secondValue = secondNumber.value.trim();

    try {

        if (firstValue === "" || secondValue === "") {
            throw new Error("Please enter both numbers!");
        }

        const a = Number(firstValue);
        const b = Number(secondValue);

        if (!Number.isFinite(a) || !Number.isFinite(b)) {
            throw new Error("Please enter valid numbers!");
        }

        let answer;

        switch (operation.value) {

            case "add":
                answer = add(a, b);
                break;

            case "subtract":
                answer = subtract(a, b);
                break;

            case "multiply":
                answer = multiply(a, b);
                break;

            case "divide":
                answer = divide(a, b);
                break;

            default:
                throw new Error("Invalid operation!");
        }

        result.textContent = "Result: " + answer;
        result.style.color = "green";

    } catch (error) {

        result.textContent = "Error: " + error.message;
        result.style.color = "red";

    }

});
