function summarizeStudent(students) {
    return students.map(student => {
        let grade;

        // Determine letter grade based on a standard scale
        if (student.score >= 90) {
            grade = 'A';
        } else if (student.score >= 80) {
            grade = 'B';
        } else if (student.score >= 70) {
            grade = 'C';
        } else if (student.score >= 60) {
            grade = 'D';
        } else {
            grade = 'F';
        }

        return `${student.name} scored ${student.score} — Grade: ${grade}`;
    });
}


const classList = [
    { name: 'Amara', score: 88 },
    { name: 'David', score: 92 },
    { name: 'Kelechi', score: 74 }
];

console.log(summarizeStudent(classList));
