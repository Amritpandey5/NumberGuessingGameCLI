import chalk from "chalk";
import promptSync from "prompt-sync";

const prompt = promptSync();

export function startGame() {
  console.clear();
  console.log(chalk.green.bold("\n🎯 Number Guessing Game"));
  console.log(`
Rules:
• I will choose a number between 1 and 100
• You must guess the number
• I will tell you if your guess is too high or too low
• You have limited attempts based on difficulty
`);

  const number = Math.floor(Math.random() * 100) + 1;

  const choice = Number(
    prompt(chalk.blue("Choose difficulty (1-Easy, 2-Medium, 3-Hard): "))
  );

  let chances;
  switch (choice) {
    case 1:
      chances = 10;
      break;
    case 2:
      chances = 5;
      break;
    case 3:
      chances = 3;
      break;
    default:
      console.log(chalk.red("Invalid choice!"));
      return;
  }

  playGame(number, chances);
}

function playGame(number, chances) {
  let attempts = 0;

  while (chances > 0) {
    const guess = Number(prompt("Enter your guess (1–100): "));

    if (isNaN(guess) || guess < 1 || guess > 100) {
      console.log(chalk.yellow("⚠ Please enter a valid number between 1 and 100"));
      continue;
    }

    attempts++;
    chances--;

    if (guess === number) {
      console.log(
        chalk.green(`🎉 Correct! You guessed it in ${attempts} attempts.`)
      );
      return restartGame();
    }

    console.log(
      guess > number
        ? chalk.red("⬆ Too High!")
        : chalk.red("⬇ Too Low!")
    );

    console.log(chalk.gray(`Chances left: ${chances}`));
  }

  console.log(chalk.red(`💀 Game Over! The number was ${number}`));
  restartGame();
}

function restartGame() {
  const again = prompt("\nPlay again? (y/n): ").toLowerCase();
  if (again === "y") startGame();
  else endGame();
}

export function endGame() {
  console.log(chalk.cyan("\nThanks for playing! 👋"));
  process.exit(0);
}