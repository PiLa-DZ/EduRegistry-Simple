import prisma from "../db.js";

const updateOneCourseById = async (id, title, description, code, credits) => {
  const result = await prisma.course.update({
    where: { id },
    data: { title, description, code, credits },
  });

  console.table(result);
};

updateOneCourseById(
  1,
  "Learn JavaScript/NodeJS",
  "I Love JavaScript/NodeJS",
  "CS101",
  2,
);
// ┌─────────────┬────────────────────────────┐
// │ (index)     │ Values                     │
// ├─────────────┼────────────────────────────┤
// │ id          │ 1                          │
// │ title       │ 'Learn JavaScript/NodeJS'  │
// │ code        │ 'CS101'                    │
// │ description │ 'I Love JavaScript/NodeJS' │
// │ credits     │ 2                          │
// └─────────────┴────────────────────────────┘
