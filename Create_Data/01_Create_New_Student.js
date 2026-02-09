import prisma from "../db.js";

const createNewStudent = async (firstName, lastName, email) => {
  const rusult = await prisma.student.create({
    data: { firstName, lastName, email },
  });

  console.table(rusult);
};

createNewStudent("Amin", "min", "amin@gmail.com");
createNewStudent("Sara", "ara", "sara@gmail.com");
createNewStudent("Mona", "ona", "mona@gmail.com");
createNewStudent("Ali", "li", "ali@gmail.com");
createNewStudent("Jol", "ol", "jol@gmail.com");
createNewStudent("Amada", "mada", "amada@gmail.com");
createNewStudent("Inna", "nna", "inna@gmail.com");
createNewStudent("Akon", "kon", "akon@gmail.com");
createNewStudent("Frank", "rank", "frank@gmail.com");
// +----+-----------------+-----------+----------+-------------------------+
// | id | email           | firstName | lastName | createdAt               |
// +----+-----------------+-----------+----------+-------------------------+
// | 14 | sara@gmail.com  | Sara      | ara      | 2026-02-09 09:29:30.015 |
// | 15 | jol@gmail.com   | Jol       | ol       | 2026-02-09 09:29:30.015 |
// | 16 | mona@gmail.com  | Mona      | ona      | 2026-02-09 09:29:30.015 |
// | 17 | amin@gmail.com  | Amin      | min      | 2026-02-09 09:29:30.015 |
// | 18 | ali@gmail.com   | Ali       | li       | 2026-02-09 09:29:30.015 |
// | 19 | frank@gmail.com | Frank     | rank     | 2026-02-09 09:29:30.015 |
// | 20 | inna@gmail.com  | Inna      | nna      | 2026-02-09 09:29:30.015 |
// | 21 | amada@gmail.com | Amada     | mada     | 2026-02-09 09:29:30.015 |
// | 22 | akon@gmail.com  | Akon      | kon      | 2026-02-09 09:29:30.015 |
// +----+-----------------+-----------+----------+-------------------------+
