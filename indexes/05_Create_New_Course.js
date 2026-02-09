import prisma from "../db.js";

const createNewCourse = async (title, description, code, credits) => {
  const rusult = await prisma.course.create({
    data: { title, description, code, credits },
  });

  console.table(rusult);
};

createNewCourse("Learn JavaScript", "I Love JavaScript", "CS101");
// ┌─────────────┬─────────────────────┐
// │ (index)     │ Values              │
// ├─────────────┼─────────────────────┤
// │ id          │ 1                   │
// │ title       │ 'Learn JavaScript'  │
// │ code        │ 'CS101'             │
// │ description │ 'I Love JavaScript' │
// │ credits     │ 3                   │
// └─────────────┴─────────────────────┘
