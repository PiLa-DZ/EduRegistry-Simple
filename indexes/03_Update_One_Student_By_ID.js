import prisma from "../db.js";

const updateOneStudentById = async (id, firstName, lastName, email) => {
  const rusult = await prisma.student.update({
    where: { id },
    data: { firstName, lastName, email },
  });

  console.table(rusult);
};

updateOneStudentById(12, "xAmin", "xmin", "xamin@gmail.com");
// ┌───────────┬───────────────────┐
// │ (index)   │ Values            │
// ├───────────┼───────────────────┤
// │ id        │ 12                │
// │ email     │ 'xamin@gmail.com' │
// │ firstName │ 'xAmin'           │
// │ lastName  │ 'xmin'            │
// │ createdAt │                   │
// └───────────┴───────────────────┘
