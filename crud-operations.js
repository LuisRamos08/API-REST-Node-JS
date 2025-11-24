import fs from 'fs';

export const readData = () => {
  try {
    const data = fs.readFileSync('db.json');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data:', error);
  }
};

export const writeData = (data) => {
  try {
    fs.writeFileSync('db.json', JSON.stringify(data));
  } catch (error) {
    console.error('Error writing data:', error);
  }
};