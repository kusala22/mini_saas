const fs = require('fs')
const path = require('path')

const dataDirectory = path.join(__dirname, '..', 'data')
const dataFile = path.join(dataDirectory, 'app-data.json')

const defaultData = {
  users: [],
  tasks: [],
}

function ensureDataFile() {
  if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(dataDirectory, { recursive: true })
  }

  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify(defaultData, null, 2))
  }
}

function readData() {
  ensureDataFile()
  const content = fs.readFileSync(dataFile, 'utf8')
  return JSON.parse(content)
}

function writeData(data) {
  ensureDataFile()
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2))
}

module.exports = {
  ensureDataFile,
  readData,
  writeData,
}
