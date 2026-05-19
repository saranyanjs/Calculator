class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
    }

    delete() {
        if (this.currentOperand === '0' || this.currentOperand.length === 1) {
            this.currentOperand = '0';
            return;
        }
        if (this.currentOperand === 'Error') {
            this.clear();
            return;
        }
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
    }

    appendNumber(number) {
        if (this.currentOperand === 'Error') this.clear();
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
            return;
        }
        this.currentOperand = this.currentOperand.toString() + number.toString();
    }

    chooseOperation(operation) {
        if (this.currentOperand === 'Error') return;
        if (this.currentOperand === '0' && this.previousOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    this.currentOperand = 'Error';
                    this.operation = undefined;
                    this.previousOperand = '';
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        
        // Handle floating point precision issues
        computation = Math.round(computation * 10000000000) / 10000000000;
        
        this.currentOperand = computation.toString();
        this.operation = undefined;
        this.previousOperand = '';
    }

    getDisplayNumber(number) {
        if (number === 'Error') return number;
        if (number === '-') return '-';
        if (number === '') return '';
        
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '0';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        if (this.currentOperand === 'Error') {
            this.currentOperandElement.innerText = 'Error';
            this.previousOperandElement.innerText = '';
            return;
        }

        if (this.currentOperand === '') {
            this.currentOperandElement.innerText = '0'; // Display 0 when empty after operator
        } else {
            this.currentOperandElement.innerText = this.getDisplayNumber(this.currentOperand);
        }

        if (this.operation != null) {
            this.previousOperandElement.innerText = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const numberButtons = document.querySelectorAll('.number');
    const operationButtons = document.querySelectorAll('.operator');
    const equalsButton = document.querySelector('.equals');
    const deleteButton = document.getElementById('delete');
    const clearButton = document.getElementById('clear');
    const previousOperandElement = document.getElementById('previous-operand');
    const currentOperandElement = document.getElementById('current-operand');

    const calculator = new Calculator(previousOperandElement, currentOperandElement);

    // Add animation class on click and remove it after animation
    const addPulseAnimation = (button) => {
        button.classList.add('pressed');
        setTimeout(() => button.classList.remove('pressed'), 300);
    };

    numberButtons.forEach(button => {
        button.addEventListener('click', () => {
            calculator.appendNumber(button.dataset.number);
            calculator.updateDisplay();
            addPulseAnimation(button);
        });
    });

    operationButtons.forEach(button => {
        button.addEventListener('click', () => {
            calculator.chooseOperation(button.dataset.operator);
            calculator.updateDisplay();
            addPulseAnimation(button);
        });
    });

    equalsButton.addEventListener('click', () => {
        calculator.compute();
        calculator.updateDisplay();
        addPulseAnimation(equalsButton);
    });

    clearButton.addEventListener('click', () => {
        calculator.clear();
        calculator.updateDisplay();
        addPulseAnimation(clearButton);
    });

    deleteButton.addEventListener('click', () => {
        calculator.delete();
        calculator.updateDisplay();
        addPulseAnimation(deleteButton);
    });

    // Keyboard support
    document.addEventListener('keydown', e => {
        if (e.key >= 0 && e.key <= 9 || e.key === '.') {
            calculator.appendNumber(e.key);
            calculator.updateDisplay();
            
            // Optional: trigger button animation for keyboard press
            const btn = Array.from(numberButtons).find(b => b.dataset.number === e.key);
            if (btn) addPulseAnimation(btn);
        }
        if (e.key === '=' || e.key === 'Enter') {
            e.preventDefault();
            calculator.compute();
            calculator.updateDisplay();
            addPulseAnimation(equalsButton);
        }
        if (e.key === 'Backspace') {
            calculator.delete();
            calculator.updateDisplay();
            addPulseAnimation(deleteButton);
        }
        if (e.key === 'Escape') {
            calculator.clear();
            calculator.updateDisplay();
            addPulseAnimation(clearButton);
        }
        if (e.key === '+' || e.key === '-') {
            calculator.chooseOperation(e.key);
            calculator.updateDisplay();
            const btn = Array.from(operationButtons).find(b => b.dataset.operator === e.key);
            if (btn) addPulseAnimation(btn);
        }
        if (e.key === '*' || e.key === 'x') {
            calculator.chooseOperation('×');
            calculator.updateDisplay();
            const btn = Array.from(operationButtons).find(b => b.dataset.operator === '×');
            if (btn) addPulseAnimation(btn);
        }
        if (e.key === '/') {
            e.preventDefault();
            calculator.chooseOperation('÷');
            calculator.updateDisplay();
            const btn = Array.from(operationButtons).find(b => b.dataset.operator === '÷');
            if (btn) addPulseAnimation(btn);
        }
    });
});
