import prisma from "../db.js";

const createNewStudent = async (firstName, lastName, email) => {
  const rusult = await prisma.student.create({
    data: { firstName, lastName, email },
  });

  console.table(rusult);
};

createNewStudent("Amin", "min", "amin1@gmail.com");
// ┌───────────┬───────────────────┐
// │ (index)   │ Values            │
// ├───────────┼───────────────────┤
// │ id        │ 8                 │
// │ email     │ 'amin1@gmail.com' │
// │ firstName │ 'Amin'            │
// │ lastName  │ 'min'             │
// │ createdAt │                   │
// └───────────┴───────────────────┘
