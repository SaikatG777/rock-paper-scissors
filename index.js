//javascript file for rock-paper-scissors 

if (!localStorage.getItem('scores')) {
  resetScores();
}
displayScores(); // for initial load

function rockPaperScrissors(userChoice) {
  if (!localStorage.getItem('scores')) {
    resetScores();
  }

  let currentScores = JSON.parse(localStorage.getItem('scores'));
  const computerChoice = getComputerChoice();

  if (userChoice === computerChoice) {
    alert('It\'s a tie!');
    currentScores.tied++;
  } else if ((userChoice === 'Rock' && computerChoice === 'Paper') || (userChoice === 'Paper' && computerChoice === 'Scissors') || (userChoice === 'Scissors' && computerChoice === 'Rock')) {
    alert('Oops! You Lose!');
    currentScores.lost++;
  } else {
    alert('Yay! You win!');
    currentScores.won++;
  }

  localStorage.setItem('scores', JSON.stringify(currentScores));
  displayScores();
}

function resetScores() {
  const resetScores = {
    won: 0,
    lost: 0,
    tied: 0
  };
  localStorage.setItem('scores', JSON.stringify(resetScores));
  // alert('Scores have been reset to 0.\n' + localStorage.getItem('scores'));
  displayScores();
}

function displayScores() {
  const updatedScores = JSON.parse(localStorage.getItem('scores'));
  document.querySelector('.scoreboard').innerHTML =
    `Won: ${updatedScores.won} &middot; Lost: ${updatedScores.lost} &middot; Tied: ${updatedScores.tied}`;
  console.log(JSON.parse(localStorage.getItem('scores')));
}

function getComputerChoice() {
  const choice = Math.random();

  if (choice < 0.334) return 'Rock';
  else if (choice < 0.667) return 'Paper';
  else return 'Scissors';
}