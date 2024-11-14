const fs = require('fs');
const path = require('path');

const type = process.argv[2];

if (!type || (type !== 'component' && type !== 'fragment')) {
  console.error('Please provide a valid type.');
  process.exit(1);
}

const name = process.argv[3];

if (!name) {
  console.error('Please provide a component name.');
  process.exit(1);
}

const dir = path.join(__dirname, `../src/${type}s/${name}`);

const props = `${capitalize(name)}Props`;
const typeFile = `${name}.types`
const files = [
  {
    name: 'index.ts',
    content: `export * from './${name}.${type}';\nexport * from './${typeFile}';\n`,
  },
  {
    name: `${name}.${type}.tsx`,
    content: `import type { ${props} } from './${typeFile}';\nexport const ${capitalize(name)} = ({}: ${props}) => <>${capitalize(name)}</>;\n`,
  },
  {
    name: typeFile + '.ts',
    content: `export type ${props} = {};\n`,
  },
];

fs.mkdirSync(dir, { recursive: true });

files.forEach(file => {
  const filePath = path.join(dir, file.name);
  fs.writeFileSync(filePath, file.content);
  console.log(`created ${filePath}`);
});

function capitalize(str) {
  parsedStr = ''
  for (let i = 0; i < str.length; i++) {
    if (i === 0) parsedStr += str[0].toUpperCase()
    else if (str[i] === '-') parsedStr += str[++i].toUpperCase()
    else parsedStr += str[i]
  }
  return parsedStr;
}
