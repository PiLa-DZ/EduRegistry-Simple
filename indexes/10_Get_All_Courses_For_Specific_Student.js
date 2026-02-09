// Get all courses for a specific student
import prisma from "../db.js";

const getStudentCourses = async (studentId) => {
  const result = await prisma.enrollment.findMany({ where: { studentId } });

  console.log(result);
};

getStudentCourses(14);
// [
//   {
//     studentId: 14,
//     courseId: 4,
//     enrolledAt: 2026-02-09T09:37:18.665Z,
//     grade: null
//   },
//   {
//     studentId: 14,
//     courseId: 6,
//     enrolledAt: 2026-02-09T09:37:18.665Z,
//     grade: null
//   },
//   {
//     studentId: 14,
//     courseId: 8,
//     enrolledAt: 2026-02-09T09:37:18.665Z,
//     grade: null
//   }
// ]
