import fs from "node:fs";

function readData(cb) {
  fs.readFile("data/movies.json", "utf-8", cb);
}

function writeData(data, cb) {
  const json = JSON.stringify(data, null, 2);

  fs.writeFile("data/movies.json", json, "utf-8", cb);
}

function readDataPromise() {
  return new Promise((resolve, reject) => {
    readData((err, data) => {
      if (err) {
        return reject(err);
      }
      return resolve(data);
    });
  });
}

function writeDataPromise(data) {
  return new Promise((resolve, reject) => {
    writeData(data, (err) => {
      if (err) {
        return reject(err);
      }

      resolve();
    });
  });
}

export { readData, writeData, readDataPromise, writeDataPromise };
