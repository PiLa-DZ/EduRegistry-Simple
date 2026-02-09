import prisma from "../db.js";

const deleteOneStudentById = async (id) => {
  const rusult = await prisma.student.delete({
    where: { id },
  });

  console.table(rusult);
};

deleteOneStudentById(12);
// ┌───────────┬───────────────────┐
// │ (index)   │ Values            │
// ├───────────┼───────────────────┤
// │ id        │ 12                │
// │ email     │ 'xamin@gmail.com' │
// │ firstName │ 'xAmin'           │
// │ lastName  │ 'xmin'            │
// │ createdAt │                   │
// └───────────┴───────────────────┘
