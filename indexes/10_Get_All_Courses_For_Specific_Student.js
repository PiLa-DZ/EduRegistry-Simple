// Get all courses for a specific student
import prisma from "../db.js";

const getStudentCourses = async (studentId) => {
  const result = await prisma.enrollment.findMany({ where: { studentId } });

  console.log(result);
};

// getStudentCourses(14);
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

const getStudentCourses_Using_Include = async (studentId) => {
  const result = await prisma.enrollment.findMany({
    where: { studentId },
    include: { course: true },
  });

  console.log(result);
};

// getStudentCourses_Using_Include(14);
// [
//   {
//     studentId: 14,
//     courseId: 4,
//     enrolledAt: 2026-02-09T09:37:18.665Z,
//     grade: null,
//     course: {
//       id: 4,
//       title: 'Java',
//       code: 'CS114',
//       description: 'I Love Java',
//       credits: 3
//     }
//   },
//   {
//     studentId: 14,
//     courseId: 6,
//     enrolledAt: 2026-02-09T09:37:18.665Z,
//     grade: null,
//     course: {
//       id: 6,
//       title: 'C++',
//       code: 'CS112',
//       description: 'I Love C++',
//       credits: 3
//     }
//   },
//   {
//     studentId: 14,
//     courseId: 8,
//     enrolledAt: 2026-02-09T09:37:18.665Z,
//     grade: null,
//     course: {
//       id: 8,
//       title: 'Go',
//       code: 'CS115',
//       description: 'I Love Go',
//       credits: 3
//     }
//   }
// ]

const getStudentCourses_Using_Include_And_Map = async (studentId) => {
  const result = await prisma.enrollment.findMany({
    where: { studentId },
    include: { course: true },
  });

  const mapCourses = result.map((e) => ({
    title: e.course.title,
    description: e.course.description,
    code: e.course.code,
  }));

  console.log(mapCourses);
};

getStudentCourses_Using_Include_And_Map(14);
// [
//   { title: 'Java', description: 'I Love Java', code: 'CS114' },
//   { title: 'C++', description: 'I Love C++', code: 'CS112' },
//   { title: 'Go', description: 'I Love Go', code: 'CS115' }
// ]
