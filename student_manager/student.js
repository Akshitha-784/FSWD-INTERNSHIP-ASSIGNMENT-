let students = [
    {
        name: "Akshitha",
        marks: [85, 90, 88]
    },
    {
        name: "Lilly",
        marks: [78, 82, 80]
    },
    {
        name: "Grey",
        marks: [92, 89, 95]
    }
];

students.forEach(student => {
    let total = 0;

    student.marks.forEach(mark => {
        total += mark;
    });

    let average = total / student.marks.length;

    console.log("Name:", student.name);
    console.log("Average Marks:", average);
    console.log("-----------------------");
});