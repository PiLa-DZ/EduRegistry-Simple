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
