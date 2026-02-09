import prisma from "../db.js";

const studentUnenrullCourse = async (studentId, courseId) => {
  const result = await prisma.enrollment.delete({
    where: {
      // This is how you target a composite primary key in Prisma
      studentId_courseId: {
        studentId,
        courseId,
      },
    },
  });

  console.log(result);
};

studentUnenrullCourse(14, 4);
// {
//   studentId: 14,
//   courseId: 4,
//   enrolledAt: 2026-02-09T09:37:18.665Z,
//   grade: null
// }
