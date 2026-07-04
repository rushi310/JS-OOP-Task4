class student{
    result(){
        console.log("Result not available");
    }
}

class SchoolStudent extends student{
    constructor(marks){
        super();
        this.marks = marks;
    }
    result(){
        return this.marks >= 35 ? "Pass" : "Fail";
    }
}

class CollegeStudent extends student{
    constructor(percentage){
        super();
        this.percentage = percentage;
    }
    result(){
        return this.percentage + "%";
    }
}

class UniversityStudent extends student{
    constructor(cgpa){
        super();
        this.cgpa = cgpa;
    }
    result(){
        return this.cgpa;
    }
}

const students = [
    new SchoolStudent(80),
    new CollegeStudent(75),
    new UniversityStudent(8.5)
]

for(const student of students){
    console.log(student.result())
}