const chalk = require('chalk');

const name = 'Студент';

console.log(chalk.green('='.repeat(40)));
console.log(chalk.blue.bold(`Дарова, ${name}!`));
console.log(chalk.yellow(' Ты освоил npm!'));
console.log(chalk.cyan(' Теперь ты можешь использовать любые пакеты'));
console.log(chalk.green('='.repeat(40)));

const date = new Date().toLocaleDateString('ru-RU');
console.log(chalk.dim(` Дата: ${date}`));