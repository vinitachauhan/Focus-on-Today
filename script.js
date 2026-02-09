const checkboxList = document.querySelectorAll('.custom-checkbox');
const inputFields = document.querySelectorAll('.goal-input');
const progressValue = document.querySelector('.progress-value');
const errorLabel = document.querySelector('.error-label');

const allgoal = {
    first: {
        name: 'learn js',
        completed: false
    },
    second: {
        name: 'learn js',
        completed: false
    },
    Third: {
        name: 'learn js',
        completed: false
    },
}

function updateProgress() {
    let completed = 0;

    checkboxList.forEach((checkbox, index) => {
        if (checkbox.classList.contains('checked')) {
            completed++;
        }
    });

    const percentage = (completed / 3) * 100;
    progressValue.style.width = `${percentage}%`;
    progressValue.textContent = `${completed}/3 completed`;

    let allFieldsFilled = [...inputFields].every(input => input.value.trim() !== "");

    if (!allFieldsFilled) {
        errorLabel.style.display = 'block';
    } else {
        errorLabel.style.display = 'none';
    }
}

checkboxList.forEach((checkbox, index) => {
    checkbox.addEventListener('click', () => {
        const inputValue = inputFields[index].value.trim();

        if (inputValue === "") {
            alert("Please enter a goal before marking it complete!");
            return;
        }

        checkbox.classList.toggle('checked');
        updateProgress();
    });
});
