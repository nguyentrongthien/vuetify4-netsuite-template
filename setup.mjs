import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = (file) => resolve(__dirname, file);

const rl = readline.createInterface({ input, output });

function toTitleCase(str) {
    return str.replace(/\b\w/g, (c) => c.toUpperCase());
}

async function askProjectName() {
    while (true) {
        const answer = (await rl.question('Enter project name (1-2 words, letters only): ')).trim();
        if (/^[a-zA-Z]+( [a-zA-Z]+)?$/.test(answer)) return answer;
        console.log('  Invalid input. Use 1-2 words with letters only.');
    }
}

async function askNonEmpty(prompt) {
    while (true) {
        const answer = (await rl.question(prompt)).trim();
        if (answer) return answer;
        console.log('  This field cannot be empty.');
    }
}

async function askEmail() {
    while (true) {
        const answer = (await rl.question('Enter your email address: ')).trim();
        if (answer.includes('@')) return answer;
        console.log('  Please enter a valid email address.');
    }
}

// ── Step 1: Project name ──────────────────────────────────────────────────────
console.log('\n=== Project Initialization ===\n');
const projectName = await askProjectName();
const words = projectName.toLowerCase().split(' ');
const kebabName = words.join('-');
const snakeName = words.join('_');
const titleName = toTitleCase(projectName);

// ── Step 2: Update files with the project name ───────────────────────────────────

// README.md — reset to project template (title and description replaced below)
const readmePath = root('README.md');
writeFileSync(readmePath, [
    '# Boilerplate for NetSuite + Vue 3',
    '',
    'This template should help get you started developing NetSuite\'s suitelet in Vue 3 and it\'s designed specifically for Mailplus Pty ltd.',
    '',
    '## Development',
    '',
    '```sh',
    'npm run dev      # Start Vite dev server (hot-reload)',
    'npm run build    # Build and upload dist/index.html to NetSuite',
    'npm run lint     # ESLint with auto-fix',
    '```',
    '',
].join('\n'));

// package.json
const pkgPath = root('package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
pkg.name = `netsuite-${kebabName}`;
pkg['netsuite']['projectName'] = snakeName;
writeFileSync(pkgPath, JSON.stringify(pkg, null, 4) + '\n');
console.log(`\nupdated package.json  →  name: "netsuite-${kebabName}", projectName: "${snakeName}"`);

// README.md (heading only — description updated in step 6)
let readme = readFileSync(readmePath, 'utf8');
readme = readme.replace(/^# .+/m, `# ${titleName}`);
writeFileSync(readmePath, readme);
console.log(`updated README.md     →  heading: "# ${titleName}"`);

// src/utils/utils.mjs
const utilsPath = root('src/utils/utils.mjs');
let utils = readFileSync(utilsPath, 'utf8');
utils = utils.replace(/pageTitle:\s*'[^']*'/, `pageTitle: '${titleName}'`);
writeFileSync(utilsPath, utils);
console.log(`updated utils.mjs     →  pageTitle: '${titleName}'`);

// ── Step 3: Author name + email ───────────────────────────────────────────────
console.log('');
const authorName = await askNonEmpty('Enter your full name: ');
const authorEmail = await askEmail();

// ── Step 3.5: Update .env files with author email ────────────────────────────
function updateEnvFile(filePath, email) {
    let content = readFileSync(filePath, 'utf8');
    if (/^VITE_NS_AUTHOR_EMAIL=/m.test(content)) {
        content = content.replace(/^VITE_NS_AUTHOR_EMAIL=.*/m, `VITE_NS_AUTHOR_EMAIL="${email}"`);
    } else {
        content = content.trimEnd() + `\n\nVITE_NS_AUTHOR_EMAIL="${email}"\n`;
    }
    writeFileSync(filePath, content);
}

updateEnvFile(root('.env'), authorEmail);
updateEnvFile(root('.env.example'), authorEmail);
console.log(`\nupdated .env          →  VITE_NS_AUTHOR_EMAIL="${authorEmail}"`);
console.log(`updated .env.example  →  VITE_NS_AUTHOR_EMAIL="${authorEmail}"`);

// ── Step 4: Update SuiteScript comment blocks ─────────────────────────────────
const today = new Date();
const dateStr = today.getDate().toString().padStart(2, '0') + '/' + (today.getMonth() + 1).toString().padStart(2, '0') + '/' + today.getFullYear();
const suiteScripts = [
    'SuiteScripts/client_script.js',
    'SuiteScripts/suitelet_script.js',
    'SuiteScripts/mare_script.js',
];

for (const file of suiteScripts) {
    const filePath = root(file);
    let content = readFileSync(filePath, 'utf8');
    content = content
        .replace('{author_name}', authorName)
        .replace('{project_name}', projectName)
        .replace('{date}', dateStr);
    writeFileSync(filePath, content);
    console.log(`updated ${file}`);
}

// ── Step 5: Project description ───────────────────────────────────────────────
console.log('');
const description = await askNonEmpty('Enter a short project description: ');

// ── Step 6: Update README.md with description ─────────────────────────────────
readme = readFileSync(readmePath, 'utf8');
readme = readme.replace(
    /^This template should help get you started[^\n]*/m,
    description,
);
writeFileSync(readmePath, readme);
console.log(`\nupdated README.md     →  description updated`);

// ── Step 7: npm install ───────────────────────────────────────────────────────
console.log('\nRunning npm install...\n');
execSync('npm install', { stdio: 'inherit', cwd: __dirname });

// ── Step 8: Self-cleanup ──────────────────────────────────────────────────────
unlinkSync(root('setup.mjs'));

// ── Step 9: Done ──────────────────────────────────────────────────────────────
rl.close();
console.log('\n=== Initialization complete! ===\n');
