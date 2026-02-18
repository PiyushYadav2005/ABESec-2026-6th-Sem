import { readFile, writeFile } from "../day_04/readAndWritefile.js";
const FILE = "../day_04/students.json";
const updateFileData = async (id, data) => {
  const students = await readFile(FILE);
  if (!students) {
    console.log("user is not existing");
    return;
  }
  const filteredData = students.map((student) => 
     student.id === id ? {...student, ...data} : student);
  console.log(filteredData);
}
updateFileData(1, { first_name: "ABC", last_name: "XYZ" });