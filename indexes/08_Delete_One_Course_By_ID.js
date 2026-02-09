import prisma from "../db.js";

const deleteOneCourseById = async (id) => {
  const result = await prisma.course.delete({ where: { id } });
  console.table(result);
};

deleteOneCourseById(1);
// ┌─────────────┬────────────────────────────┐
// │ (index)     │ Values                     │
// ├─────────────┼────────────────────────────┤
// │ id          │ 1                          │
// │ title       │ 'Learn JavaScript/NodeJS'  │
// │ code        │ 'CS101'                    │
// │ description │ 'I Love JavaScript/NodeJS' │
// │ credits     │ 2                          │
// └─────────────┴────────────────────────────┘
