// Please don't change the pre-written code
const fs = require('fs');

const Solution = () => {
  const filePath = 'notes.txt';

  // i) Create notes.txt and write initial phrase
  fs.writeFileSync(filePath, 'The world has enough coders', 'utf-8');

  // ii) Read and display contents of notes.txt
  let data = fs.readFileSync(filePath, 'utf-8');
  console.log(data);

  // iii) Append new phrase
  fs.appendFileSync(filePath, 'BE A CODING NINJA!', 'utf-8');

  // iv) Read and display updated contents
  data = fs.readFileSync(filePath, 'utf-8');
  console.log(data);
};
Solution();
module.exports = Solution;
