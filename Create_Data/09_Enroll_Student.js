// Enroll a student in a course
import prisma from "../db.js";

const enrollStudent = async (studentId, courseId) => {
  const result = await prisma.enrollment.create({
    data: { studentId, courseId },
  });

  console.table(result);
};

enrollStudent(14, 4);
enrollStudent(14, 6);
enrollStudent(14, 8);
enrollStudent(15, 3);
enrollStudent(15, 6);
enrollStudent(16, 3);
enrollStudent(16, 7);
enrollStudent(17, 5);
enrollStudent(17, 6);
enrollStudent(18, 5);
// +-----------+----------+-------------------------+-------+
// | studentId | courseId | enrolledAt              | grade |
// +-----------+----------+-------------------------+-------+
// |        14 |        4 | 2026-02-09 09:37:18.665 | NULL  |
// |        14 |        6 | 2026-02-09 09:37:18.665 | NULL  |
// |        14 |        8 | 2026-02-09 09:37:18.665 | NULL  |
// |        15 |        3 | 2026-02-09 09:37:18.665 | NULL  |
// |        15 |        6 | 2026-02-09 09:37:18.665 | NULL  |
// |        16 |        3 | 2026-02-09 09:37:18.665 | NULL  |
// |        16 |        7 | 2026-02-09 09:37:18.665 | NULL  |
// |        17 |        5 | 2026-02-09 09:37:18.665 | NULL  |
// |        17 |        6 | 2026-02-09 09:37:18.665 | NULL  |
// |        18 |        5 | 2026-02-09 09:37:18.665 | NULL  |
// +-----------+----------+-------------------------+-------+
