import { Command } from 'commander';
const program = new Command();
import chalk from 'chalk';
import {startGame, endGame} from './game.js';

program
.command('start')
.action(()=>{
    startGame();
});

program
.command('end')
.action(()=>{
    console.log(chalk.red('Game Ended!'));
    endGame();
})

program.parse(process.argv);