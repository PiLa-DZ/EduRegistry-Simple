import prisma from "../db.js";

const createNewCourse = async (title, description, code, credits) => {
  const rusult = await prisma.course.create({
    data: { title, description, code, credits },
  });

  console.table(rusult);
};

createNewCourse("JavaScript", "I Love JavaScript", "CS110");
createNewCourse("Python", "I Love Python", "CS111");
createNewCourse("C++", "I Love C++", "CS112");
createNewCourse("C#", "I Love C#", "CS113");
createNewCourse("Java", "I Love Java", "CS114");
createNewCourse("Go", "I Love Go", "CS115");
// +----+------------+-------+-------------------+---------+
// | id | title      | code  | description       | credits |
// +----+------------+-------+-------------------+---------+
// |  3 | Python     | CS111 | I Love Python     |       3 |
// |  4 | Java       | CS114 | I Love Java       |       3 |
// |  5 | JavaScript | CS110 | I Love JavaScript |       3 |
// |  6 | C++        | CS112 | I Love C++        |       3 |
// |  7 | C#         | CS113 | I Love C#         |       3 |
// |  8 | Go         | CS115 | I Love Go         |       3 |
// +----+------------+-------+-------------------+---------+
