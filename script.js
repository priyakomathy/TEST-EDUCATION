let subjects = [];

const subjectInput = document.getElementById('subject');
const scoreInput = document.getElementById('score');
const subjectList = document.getElementById('subjectList');
const totalScoreEl = document.getElementById('totalScore');
const averageScoreEl = document.getElementById('averageScore');
const gradeLabelEl = document.getElementById('gradeLabel');

function addSubject() {
    const subject = subjectInput.value.trim();
    const score = parseFloat(scoreInput.value);

    if (!subject) {
        alert('Please enter a subject name.');
        return;
    }
    if (isNaN(score) || score < 0 || score > 100) {
        alert('Please enter a valid score between 0 and 100.');
        return;
    }

    subjects.push({ id: Date.now(), subject, score });
    scoreInput.value = '';
    subjectInput.value = '';
    subjectInput.focus();

    renderList();
    calculateResults(); // Turbo mode: calculate immediately
}

function removeSubject(id) {
    subjects = subjects.filter(s => s.id !== id);
    renderList();
    calculateResults();
}

function renderList() {
    subjectList.innerHTML = '';
    subjects.forEach(item => {
        const li = document.createElement('li');
        li.className = 'subject-item';
        li.innerHTML = `
            <span><strong>${item.subject}</strong>: ${item.score}</span>
            <button class="delete-btn" onclick="removeSubject(${item.id})">&times;</button>
        `;
        subjectList.appendChild(li);
    });
}

function calculateResults() {
    if (subjects.length === 0) {
        totalScoreEl.innerText = '0';
        averageScoreEl.innerText = '0';
        gradeLabelEl.innerText = '-';
        return;
    }

    const total = subjects.reduce((sum, item) => sum + item.score, 0);
    const average = total / subjects.length;

    totalScoreEl.innerText = total;
    averageScoreEl.innerText = average.toFixed(2);
    gradeLabelEl.innerText = getGrade(average);
}

function getGrade(avg) {
    if (avg >= 90) return 'A';
    if (avg >= 80) return 'B';
    if (avg >= 70) return 'C';
    if (avg >= 60) return 'D';
    return 'F';
}

// Allow Enter key to submit
scoreInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addSubject();
    }
});
