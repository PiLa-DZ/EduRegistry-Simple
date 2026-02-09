import prisma from "../db.js";

const getAllCourses = async () => {
  const result = await prisma.course.findMany();

  console.table(result);
};

getAllCourses();
// ┌─────────┬────┬────────────────────┬─────────┬─────────────────────┬─────────┐
// │ (index) │ id │ title              │ code    │ description         │ credits │
// ├─────────┼────┼────────────────────┼─────────┼─────────────────────┼─────────┤
// │ 0       │ 1  │ 'Learn JavaScript' │ 'CS101' │ 'I Love JavaScript' │ 3       │
// │ 1       │ 2  │ 'Learn Python'     │ 'CS102' │ 'I Love Python'     │ 3       │
// └─────────┴────┴────────────────────┴─────────┴─────────────────────┴─────────┘
