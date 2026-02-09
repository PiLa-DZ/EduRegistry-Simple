import prisma from "../db.js";

const getOneCourseById = async (id) => {
  const result = await prisma.course.findUnique({
    where: { id },
  });

  console.log(result);
};

getOneCourseById(3);
// {
//   id: 3,
//   title: 'Python',
//   code: 'CS111',
//   description: 'I Love Python',
//   credits: 3
// }

const getOneCourseById_With_Student_Roster = async (id) => {
  const result = await prisma.course.findUnique({
    where: { id },
    include: {
      students: {
        include: {
          student: true, // Fetch the student details from the join table
        },
      },
    },
  });

  console.log(result);
};

getOneCourseById_With_Student_Roster(3);
// {
//   id: 3,
//   title: 'Python',
//   code: 'CS111',
//   description: 'I Love Python',
//   credits: 3,
//   students: [
//     {
//       studentId: 15,
//       courseId: 3,
//       enrolledAt: 2026-02-09T09:37:18.665Z,
//       grade: null,
//       student: [Object]
//     },
//     {
//       studentId: 16,
//       courseId: 3,
//       enrolledAt: 2026-02-09T09:37:18.665Z,
//       grade: null,
//       student: [Object]
//     }
//   ]
// }

const getOneCourseById_With_Student_Roster_and_Format = async (id) => {
  const result = await prisma.course.findUnique({
    where: { id },
    include: {
      students: {
        include: {
          student: true, // Fetch the student details from the join table
        },
      },
    },
  });

  const formatResult = {
    id: result.id,
    title: result.title,
    code: result.code,
    description: result.description,
    credits: result.credits,
    enrolledStudents: result.students.map((e) => ({
      id: e.student.id,
      fullName: `${e.student.firstName} ${e.student.lastName}`,
      email: e.student.email,
      enrolledAt: e.enrolledAt,
      grade: e.grade,
    })),
  };

  console.log(formatResult);
};

getOneCourseById_With_Student_Roster_and_Format(3);
// {
//   id: 3,
//   title: 'Python',
//   code: 'CS111',
//   description: 'I Love Python',
//   credits: 3,
//   enrolledStudents: [
//     {
//       id: 15,
//       fullName: 'Jol ol',
//       email: 'jol@gmail.com',
//       enrolledAt: 2026-02-09T09:37:18.665Z,
//       grade: null
//     },
//     {
//       id: 16,
//       fullName: 'Mona ona',
//       email: 'mona@gmail.com',
//       enrolledAt: 2026-02-09T09:37:18.665Z,
//       grade: null
//     }
//   ]
// }
