// Example of OOPs
/*
We define a Task class with properties id, title, description, dueDate, and completed,
 along with methods complete() and incomplete() to mark tasks as completed or incomplete. 
 We create instances of the Task class (task1 and task2) representing different tasks.
We demonstrate marking task1 as completed and then output the details of both tasks.
*/

class Task {
  // Define properties of class that is accesable inside the class only
  private id: number;
  private title: string;
  private description: string;
  private dueDate: Date;
  private completed: boolean;

  // Constructor
  constructor(taskInfo: {
    id: number;
    title: string;
    description: string;
    dueDate: Date;
  }) {
    this.id = taskInfo.id;
    this.title = taskInfo.title;
    this.description = taskInfo.description;
    this.dueDate = taskInfo.dueDate;
    this.completed = false; // By default task is not completed
  }

  // Method to mark task as complete
  complete() {
    this.completed = true;
  }

  //Method to mark class as incomplete
  incomplete() {
    this.completed = false;
  }
}

//Create instance of class using object as paaram
const task1 = new Task({
  id: 1,
  title: "Learn OOps",
  description: "learning Oops",
  dueDate: new Date("2020-03-23"),
});
const task2 = new Task({
  id: 1,
  title: "Learn OOps",
  description: "learning Oops",
  dueDate: new Date("2020-03-23"),
});

// Mark task1 as completed
task1.complete();

// Output task details
console.log(task1);
console.log(task2);

// ---------------------------------
class Student {
  public name: string;
  private _marks: number; // underscore is just convention we use to declare private field

  constructor(name: string, marks: number) {
    this.name = name;
    this._marks = marks;
  }

  //Setter for Validation
  set marks(value: number) {
    if (value < 0 || value > 100) {
      console.log("Marks should be in between 0 to 100");
      console.log(`Marks is : ${value}`);
    } else {
      this._marks = value;
    }
  }

  //getter to read/access the marks
  get marks(): number {
    return this._marks;
  }
}

//Usage
const student = new Student("Alice", 90);
console.log(student.marks); // 90

student.marks = 105; // Invalid, prints warning
console.log(student.marks);
student.marks = 95; // Valid update
console.log(student.marks); // 95
