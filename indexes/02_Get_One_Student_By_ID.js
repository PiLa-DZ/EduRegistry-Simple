import prisma from "../db.js";

const getOneStudentById = async (id) => {
  const rusult = await prisma.student.findUnique({
    where: { id },
  });

  console.table(rusult);
};

getOneStudentById(12);
// ┌───────────┬───────────────────┐
// │ (index)   │ Values            │
// ├───────────┼───────────────────┤
// │ id        │ 12                │
// │ email     │ 'amin1@gmail.com' │
// │ firstName │ 'Amin'            │
// │ lastName  │ 'min'             │
// │ createdAt │                   │
// └───────────┴───────────────────┘
