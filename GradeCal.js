const students = [
    { name: "Alice", score: 90 },
    { name: "Bob", score: 85 },
    { name: "Charlie", score: 95 },
    { name: "David", score: 88 },
    { name: "Eve", score: 92 }  
];

const caclculateGrade = (score) => {
    if (score >= 90) {
        return 'A';
    } else if (score >= 80) {
        return 'B';
    } else if (score >= 70) {
        return 'C';
    } else if (score >= 60) {
        return 'D';
    } else {
        return 'F';
    }
};

const processedStudents = students.map(student => {
    return {
        name: student.name,
        score: student.score,
        grade: caclculateGrade(student.score),
        status: student.grade === 'F' ? 'Fail' : 'Pass'
    };
});

const passed = processedStudents.filter((s) => s.status === 'Pass').length;

const topStudent = processedStudents.reduce((top, student) => {
    return (top.score > student.score) ? top : student;
}, processedStudents[0]);

const ranked = processedStudents.sort((a, b) => b.score - a.score);

const output = document.getElementById('output');
output.innerHTML = `
    <h2>Student Grades</h2>
    <ul>
        ${processedStudents.map(student => `
            <li>${student.name}: Score = ${student.score}, Grade = ${student.grade}, Status = ${student.status}</li>
        `)}
    </ul>
    <p>Total Passed Students: ${passed}</p>
    <p>Top Student: ${topStudent.name} with Score = ${topStudent.score}</p>
    <h3>Ranked Students</h3>
    <ol>
        ${ranked.map(student => `
            <li>${student.name}: Score = ${student.score}, Grade = ${student.grade}</li>
        `)}
    </ol>
`;