function calculateGrade() {
    let total = 0;

  
    for (let i = 1; i <= 5; i++) {
        let marks = parseFloat(prompt(`Enter marks for Subject ${i}:`));

       
        if (isNaN(marks) || marks < 0 || marks > 100) {
            alert("Invalid input! Please enter a number between 0 and 100.");
            return; 
        }
        total += marks;
    }

    
    let average = total / 5;
    let grade;

    
    if (average >= 90) {
        grade = "A+";
    } else if (average >= 80) {
        grade = "A";
    } else if (average >= 70) {
        grade = "B";
    } else if (average >= 60) {
        grade = "C";
    } else if (average >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    
    alert(`Total Marks: ${total}\nAverage: ${average}\nGrade: ${grade}`);
}
