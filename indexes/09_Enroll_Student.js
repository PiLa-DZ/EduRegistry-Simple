// Enroll a student in a course
import prisma from "../db.js";

const enrollStudent = async (studentId, courseId) => {
  const result = await prisma.enrollment.create({
    data: { studentId, courseId },
  });

  console.table(result);
};

enrollStudent(13, 2);
// ┌────────────┬────────┐
// │ (index)    │ Values │
// ├────────────┼────────┤
// │ studentId  │ 13     │
// │ courseId   │ 2      │
// │ enrolledAt │        │
// │ grade      │ null   │
// └────────────┴────────┘
