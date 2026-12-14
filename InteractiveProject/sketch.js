//global variables
// player stats
let TP = 0;
let PercentTP;
let playerHP = 160;
let playerPercentHP;

let playerX = 720;
let playerY = 375;
let playerPosition;
let playerBorder;
let defending = false;

//enemy stats
let enemyHP = 400;
let mercy = 0;
let mercyCheck = false;


//turn stats
let turnPart = 0;
let duration = 0;

let playerChoice = 0;
let shiftChoice = false;
let choiceLevel = 1;
let buttonLock = false;

let actSelect = 0;
let shiftAct = false;

//turn dialogue
let turnNum = 0;
let turnText = [
  'You feel watched.',
  'Its eyes darted around in all directions...',
  'Lights flicker across its body.',
  'You feel uncomfortable near it...',
  'Its lights pierce the darkness around you.',
  'The hum of technology radiates from it.'
];
let actText;

let backgroundMusic; 
let krisNeutral;
let krisDefend;
let krisAct;
let flockSprite;
let soulSprite;

let iconKris;
let iconFight, iconAct, iconItem, iconMercy, iconDefend;

//preload all needed sprites and audio
function preload () {
  backgroundMusic = loadSound('media/BGmusic.mp3');
  krisNeutral = loadImage('media/KrisNeutral.png');
  krisDefend = loadImage('media/KrisDefend.png');
  krisAct = loadImage('media/KrisAct.png')
  flockSprite = loadImage('media/FlockSprite.png');
  soulSprite = loadImage('media/soul.png');

  iconKris = loadImage('media/iconKris.png');
  iconFight = loadImage('media/iconFight.png');
  iconAct = loadImage('media/iconAct.png');
  iconItem = loadImage('media/iconItem.png');
  iconMercy = loadImage('media/iconMercy.png');
  iconDefend = loadImage('media/iconDefend.png');
}

function setup () {
  //additional setup
  rectMode(CENTER);
  imageMode(CENTER);
  frameRate(30);
}

function draw () {
  //putting create canvas in draw makes it interactive sizing to the window
  //centres canvas to window
  let gameWorld = createCanvas(1440, 1080);
  gameWorld.position((windowWidth-width)/2, (windowHeight-height)/2 + 50);

  if (backgroundMusic.isPlaying() == false) {
    backgroundMusic.loop();
    backgroundMusic.amp(0.5);
  }

  constantUI();

  //turn choice
  if (turnPart == 0) {
    PlayerTurn();
  }
  if (turnPart == 0.5) {
    choiceDialogue();
  }
  if (turnPart == 1) {
    EnemyTurn();
    choiceLevel = 1;
    buttonLock = false;
  }

  if (turnPart == -1) {
    endGame();
  }
}



function keyPressed () {
  //button menu movement
  if (keyCode === 37 || keyCode === 39) {
    //only triggers if the player is able to move choices
    if (buttonLock == false) {
      shiftChoice = true;
    }
  } 
  //item and act menu movement
  else if (keyCode === 38 || keyCode === 40) {
    shiftAct = true;
    shiftItem = true;
  } 
  //enter key, selects choice by increasing choice level
  else if (keyCode === 13) {
    choiceLevel = choiceLevel + 1;
    buttonLock = true;
  } 
  //backspace key, deselects choice by going back a level
  else if (keyCode === 8) {
    buttonLock = false;
    choiceLevel = choiceLevel - 1;
    //prevents spamming backspace by setting minimum to 1
    if (choiceLevel < 1) {
      choiceLevel = 1;
    }
  }
}





function constantUI () {
  //background
  background(0);            //NOTE: ADD BACKGROUND ASSET
  
  //TP Meter, static red meter and interactive yellow meter that displays how much
  PercentTP = 650 - (510 * (TP / 100));

  noStroke();
  fill(150, 0, 0);
  quad(100, 140, 130, 110, 130, 620, 100, 650);
  fill(255, 200, 0);
  quad(100, PercentTP, 130, (PercentTP - 30), 130, 620, 100, 650);

  fill(255);
  textStyle(BOLDITALIC);
  textSize(25);
  textAlign(CENTER);
  text('T', 60, 180);
  text('P', 60, 210);
  text(TP, 65, 240);

  textStyle(ITALIC);
  text('%', 65, 270);

  //player stats
  //position and border of player's stats change according to turn part
  if (turnPart == 0) {
    playerBorder = [0, 255, 255];
    playerPosition = 700;
  }
  if (turnPart == 0.5 || turnPart == 1) {
    playerBorder = 50;
    playerPosition = 750;
  }
  fill(0);
  stroke(playerBorder);
  strokeWeight(5);
  rect(width/2, playerPosition, 400, 175);

  //player health bar
  noStroke();
  fill(150, 0, 0);
  rect((width/2) + 100, playerPosition - 30, 170, 20);

  playerPercentHP = playerHP / 160;
  fill(0, 255, 255);
  rect((width/2 + 100) - (85 - (playerPercentHP * 85)), playerPosition - 30, (playerPercentHP * 170), 20);

  //additional text in player stats
  fill(255);
  noStroke();
  textStyle(BOLD);
  textSize(35);
  textAlign(LEFT);
  text('KRIS', width/2 - 140, playerPosition - 30);
  image(iconKris, width/2 - 170, playerPosition - 42);

  textSize(20);
  text('HP', width/2 - 20, playerPosition - 22);
  text(playerHP + ' / 160', width/2 + 55, playerPosition - 50);
  
  //text box
  fill(0);
  stroke(255);
  strokeWeight(5);
  rect(width/2, 900, 1380, 300);


  //kris sprite
  if (defending == false) {
    if (playerChoice == 1 && choiceLevel == 3) {
      image(krisAct, 300, 400, 350, 350);
    } else {
      image(krisNeutral, 300, 400, 350, 350);
    }
  } else {
    image(krisDefend, 300, 400, 350, 350);
  }
  //enemy sprite
  image(flockSprite, 1130, 400, 600, 600);
}



function PlayerTurn () {
  //arrows to switch selected button
  //enter to open button

  let buttonX = [-130, -65, 0, 65, 130];

  //base buttons 
  stroke(255, 150, 70);
  strokeWeight(3);
  rect(width/2 - 130, 715, 50, 40);
  rect(width/2 - 65, 715, 50, 40);
  rect(width/2, 715, 50, 40);
  rect(width/2 + 65, 715, 50, 40);
  rect(width/2 + 130, 715, 50, 40);

  //icons
  image(iconFight, width/2 - 130, 715);
  image(iconAct, width/2 - 65, 715);
  image(iconItem, width/2, 715);
  image(iconMercy, width/2 + 65, 715);
  image(iconDefend, width/2 + 130, 715);

  //check if arrows are pressed
  if (shiftChoice == true) {
    shiftChoice = false;

    if (keyCode === 37) {
      playerChoice--
    } else if (keyCode === 39) {
      playerChoice++
    }

    //loops if presses left on the far left key, and right on the far right key
    if (playerChoice < 0) {
      playerChoice = 4;
    } else if (playerChoice > 4) {
      playerChoice = 0;
    }
  }
  
  //active button
  stroke(255, 240, 0);
  noFill();
  rect(width/2 + buttonX[playerChoice], 715, 50, 40);



  //if enter is clicked, checks the index to run correct button
  if (choiceLevel >= 2) {

    if (playerChoice == 0) {
      attack();
    } else if (playerChoice == 1) {
      act();
    } else if (playerChoice == 2) {
      item();
    } else if (playerChoice == 3) {
      spare();
    } else if (playerChoice == 4) {
      defend();
    }
  } else {
    fill(255);
    noStroke();
    textStyle(BOLD);
    textSize(35);
    textAlign(LEFT);
    text(turnText[turnNum], 100, 840);
  }
}



let enemyPercent;

function attack () {
  //check timer when enter is clicked, compare to parameters for dmg
  // check enemy HP after attack, if at 0 end fight
  if (mercy == 100) {
    fill(255, 255, 0);
  } else {
    fill(255);
  }
  noStroke();
  textStyle(BOLD);
  textSize(35);
  textAlign(LEFT);
  text('The Flock', 100, 840);

  fill(255, 0, 0);
  image(soulSprite, 70, 830);

  enemyBars();

  let damage;
  if (choiceLevel == 3) {
    let crit = random(1, 10);
    if (crit == 10) {
      damage = round(random(90, 100));
    } else {
       damage = round(random(45, 55));
    }
    enemyHP = enemyHP - damage;
    turnPart = 0.5;
    actText = 'You hit the Flock for ' + damage + ' Damage!';
  }
}

let actions = [
  //[name, TP cost, description, mercy gain, dialogue]
  ['Check', 0, 'enemy information', 0, 'The Flock, mechanical monstrosity staring at you. 30 Defense, 12 Attack.'],
  ['Disconnect', 16, '16 TP, disconnect camera', 30, 'You disconnected some wires! It began to move slower.'],
  ['Shutdown', 100, '100 TP, shut it down', 100, 'You overloaded it, the Flock suddenly shuts down!'],
]

function act () {
  let textPosition = 840;
  
  //creating menu by iterating through actions array
  for (let i = 0; i < actions.length; i++) {
    //checks if player has enough TP for an action, greys out if not
    if (TP < actions[i][1]) {
      fill(150);
    } else {
      fill(255);
    }
    noStroke();
    textStyle(BOLD);
    textSize(35);
    textAlign(LEFT);
    text(actions[i][0], 100, textPosition)
    textPosition = textPosition + 75;
  }

  let actX = [830, 905, 980];

  if (shiftAct == true) {
    shiftAct = false;

    if (keyCode === 38) {
      actSelect--
    } else if (keyCode === 40) {
      actSelect++
    }

    //loops if presses left on the far left key, and right on the far right key
    if (actSelect < 0) {
      actSelect = actions.length - 1;
    } else if (actSelect >= actions.length) {
      actSelect = 0;
    }
  }

  fill(255, 0, 0);
  image(soulSprite, 70, actX[actSelect]);

  fill(100);
  textWrap(WORD);
  text(actions[actSelect][2], 1200, 840, 200);

  if (choiceLevel == 3 && TP >= actions[actSelect][1]) {
    turnPart = 0.5;
    actText = actions[actSelect][4];

    TP = TP - actions[actSelect][1];
    mercy = mercy + actions[actSelect][3];
    if (mercy > 100) {
      mercy = 100;
    }
  } else {
    if (choiceLevel == 3) {
      choiceLevel = 2;
    }
  }
}

let itemList = [
  //[itemName, health/TP gain, TP or HP, description]
  ['LancerCookie', 50, 0, 'Heal 50 HP'],
  ['ChocDiamond', 80, 0, 'Varied Healing'],
  ['HeartDonut', 20, 0, 'Varied Healing'],
  ['Darkburger', 70, 0, 'Heal 70 HP'],
  ['ReviveMint', 999, 0, 'Fully Heal'],
  ['TensionBit', 32, 1, 'Gain 32 TP'],
]

let shiftItem = false;
let itemSelect = 0;

function item () {
  let textX = 100;
  let textY = 840;

  //iterating through the itemList array to make all the existing options
  for (let i = 0; i < itemList.length; i++) {
    //if there are more than 3 options left, it puts them in a second column
    if (i == 3) {
      textX = textX + 550;
      textY = 840;
    }
    fill(255);
    noStroke();
    textStyle(BOLD);
    textSize(35);
    textAlign(LEFT);
    text(itemList[i][0], textX, textY)
    textY = textY + 75;
  }

  let itemY = [830, 905, 980, 830, 905, 980];
  let itemX = [70, 70, 70, 620, 620, 620];

  //player movement in the menu, triggered by shiftItem being turned on in the keyPressed function
  if (shiftItem == true) {
    //turns off shiftItem so it doesnt constantly loop
    shiftItem = false;

    if (keyCode === 38) {
      itemSelect--
    } else if (keyCode === 40) {
      itemSelect++
    }

    //loops selection if presses left on the far left key, and right on the far right key
    if (itemSelect < 0) {
      itemSelect = itemList.length - 1;
    } else if (itemSelect >= itemList.length) {
      itemSelect = 0;
    }
  }
  //soul sprite as indicator
  fill(255, 0, 0);
  image(soulSprite, itemX[itemSelect], itemY[itemSelect]);

  //item description of the selected item
  fill(100);
  textWrap(WORD);
  text(itemList[itemSelect][3], 1200, 840, 200);

  if (choiceLevel == 3) {
    turnPart = 0.5;
    actText = 'You ate the ' + itemList[itemSelect][0];

    if (itemList[itemSelect][2] == 1) {
      TP = TP + itemList[itemSelect][1];
      if (TP > 100) {
        TP = 100;
      }
    } else {
      playerHP = playerHP + itemList[itemSelect][1];
      if (playerHP > 160) {
        playerHP = 160;
      }
    }
    itemList.splice(itemSelect, 1);
  }
}

function spare () {
  if (mercy == 100) {
    fill(255, 255, 0);
  } else {
    fill(255);
  }
  noStroke();
  textStyle(BOLD);
  textSize(35);
  textAlign(LEFT);
  text('The Flock', 100, 840);

  fill(255, 0, 0);
  image(soulSprite, 70, 830);

  enemyBars();

  if (choiceLevel == 3) {
    if (mercy == 100) {
      mercyCheck = true;
      turnPart = 0.5;

      actText = 'You spared the Flock.'
    } else {
      choiceLevel = 2;
    }
  }
}

function defend () {
  TP = TP + 16;
  if (TP > 100) {
    TP = 100;
  }

  // ADD ANIMATION 
  
  turnPart = 0.5;
  actText = 'You defended, halved incoming damage this turn.'
  defending = true;
}

function enemyBars () {
  //HEALTH BAR 
  noStroke();
  fill(150, 0, 0);
  rect((width/2) + 350, 900, 170, 40);
  enemyPercent = enemyHP / 400;
  fill(0, 255, 0);
  rect((width/2 + 350) - (85 - (enemyPercent * 85)), 900, (enemyPercent * 170), 40);

  //MERCY BAR
  noStroke();
  fill(150, 0, 0);
  rect((width/2) + 550, 900, 170, 40);
  mercyPercent = mercy / 100;
  fill(255, 200, 0);
  rect((width/2 + 550) - (85 - (mercyPercent * 85)), 900, (mercyPercent * 170), 40);
}


let timer = 0;

function choiceDialogue () {
  timer++
  //duration of dialogue is 5 seconds by dividing the timer (added every frame) by frame rate, to get the seconds elapsed
  if (timer/30 > 5) {
    //checks all end game possibities before enemy turn starts
    if (playerHP <= 0 || mercyCheck == true || enemyHP <= 0) {
      turnPart = -1;
    } else {
      turnPart = 1;
    }
  }

  fill(255);
  noStroke();
  textStyle(BOLD);
  textSize(35);
  textAlign(LEFT); 
  text(actText, 100, 840);
}




//enemy turn variables declared
let cycle = 1;
let seconds = 0;
let iframes = false;
let iframeDuration;

function EnemyTurn () {
  //creates attack box
  fill(0);
  stroke(0, 255, 0);
  strokeWeight(5);
  square(width/2, 375, 400);

  //detect arrow keys for player movement
  if (keyIsDown(UP_ARROW) === true) {
    playerY = playerY - 7;
  } 
  if (keyIsDown(LEFT_ARROW) === true) {
    playerX = playerX - 7;
  }  
  if (keyIsDown(DOWN_ARROW) === true) {
    playerY = playerY + 7;
  } 
  if (keyIsDown(RIGHT_ARROW) === true) {
    playerX = playerX + 7;
  }

  //checks player's coords to keep them in the box
  if (playerX > 905) {
    playerX = 905;
  } 
  if (playerX < 535) {
    playerX = 535;
  }
  if (playerY > 560) {
    playerY = 560;
  } 
  if (playerY < 190) {
    playerY = 190;
  }

  //creates soul at new position
  fill(255, 0, 0);
  noStroke();
  image(soulSprite, playerX, playerY);

  enemyAttack(cycle);

  //checks how long its beenm since player has gotten hit to remove iframes
  if (iframeDuration < seconds ) {
    iframes = false;
  }

  //duration of attack
  duration = duration + 1;
  seconds = duration/30;

  if (seconds == 12) {
    //cycles to the next attack, preparing for the next enemy turn
    cycle = cycle + 1;
    if (cycle > 3) {
      cycle = 1;
    }

    //resetting all variables needed for player's turn
    turnPart = 0;
    duration = 0;
    timer = 0;

    playerX = 720;
    playerY = 375;

    defending = false;
    playerChoice = 0;

    iframes = false;

    turnNum++
    if (turnNum > 5) {
      turnNum = 0;
    }
  }
}



//enemy attack variables
let attackX;
let attackY;
let beamDuration;
let popUps = [];
let addPop = [];
let damaged = false;

function enemyAttack (i) {
  // resets attack patterns
  if (duration == 0) {
    //refreshes popUps at start of fight
    popUps = [];
  }

  if (i == 1) {
    // Attack 1 - Horizontal Beams
    if (seconds % 2 == 0) {
      attackX = 720;
      attackY = random([225, 325, 425, 525]);
      //adds to list of popUps for it to iterate through
      addPop = [attackX, attackY, seconds];
      popUps.push(addPop);

    }
    for (let x = 0; x < popUps.length; x++) {
      //each beam only runs for 3 seconds
      if (popUps[x][2] + 3 > seconds) {
        //first .5 seconds, it is grey and cannot damage as an indicator
        if (popUps[x][2] + .5 > seconds) {
          fill(80);
          rect(attackX, attackY, 400, 100);
        } else {
          fill(255);
          rect(attackX, attackY, 400, 100);
          //checks if player is within the Y coordinates of the beam to damage them
          if (playerY > popUps[x][1] - 55 && playerY < popUps[x][1] + 55) {
            if (iframes == false && popUps[x][2] + 2 > seconds) {
              playerDamage(38);
              iframes = true;
              iframeDuration = seconds + 2;
            }
          }
        }
      }
    }

  } else if (i == 2) {
    //Attack 2 - Diving Birds
    if (seconds % .5 == 0) {
      attackX = random(620, 820);
      attackY = 130;
      //adds to list of popUps, remembering all of them
      addPop = [attackX, attackY, seconds];
      popUps.push(addPop);
    }
    for (let x = 0; x < popUps.length; x++) {
      //only spawns the projectiles while they are lower than Y 630
      if (popUps[x][1] < 630) {
        //creates 3 projectiles aligned on the same Y coords
        fill(255);
        circle(popUps[x][0], popUps[x][1], 50);
        circle(popUps[x][0] + 130, popUps[x][1], 50);
        circle(popUps[x][0] - 130, popUps[x][1], 50);

        //checks the player's coordinates to the coords of all 3 projectiles
        if (iframes == false) {
          if (dist(playerX, playerY, popUps[x][0], popUps[x][1]) < 40) {
            damaged = true;
          } else if (dist(playerX, playerY, popUps[x][0] + 130, popUps[x][1]) < 40) {
            damaged = true;
          } else if (dist(playerX, playerY, popUps[x][0] - 130, popUps[x][1]) < 40) {
            damaged = true;
          }
        }
        //damage dealt if player is hit by any of them
        if (damaged == true) {
          playerDamage(24);
          damaged = false;
          iframes = true;
          iframeDuration = seconds + 2;
        }
        
        //adds to the Y coordinate of the projectile, letting it move each frame
        popUps[x][1] = popUps[x][1] + 12;
      }
    }

  } else {
    // Attack 3 - Map PopUps
    //spawns new one each .5 seconds
    if (seconds % 0.5 == 0) {
      attackX = random(535, 905);
      attackY = random(190, 560);
      //adds to list of popUps
      addPop = [attackX, attackY, seconds];
      popUps.push(addPop);
    }
    //cycles through all popUps to make them all
    for (let x = 0; x < popUps.length; x++) {
      // only spawns popUp for 3 seconds before despawning it
      if (popUps[x][2] + 4 > seconds) {

        //grey indicator so player has time to dodge
        if (popUps[x][2] + .5 > seconds) {
          fill(80);
          circle(popUps[x][0], popUps[x][1], 40);
        } else {
          //damage check by seeing how far the player is from the circles
          if (dist(playerX, playerY, popUps[x][0], popUps[x][1]) < 30 && iframes == false) {
              playerDamage(30);
              iframes = true;
              iframeDuration = seconds + 2;
          }
          fill(255);
          circle(popUps[x][0], popUps[x][1], 40);
        }
      }
    }
  }
}

function playerDamage (i) {
  //called when player is hit, checks whether player defended this turn to deal corresponding damage
  if (defending == true) {
    playerHP = playerHP - i/2;
  } else {
    playerHP = playerHP - i;
  }

  //check if player has died
  if (playerHP <= 0) {
    playerHP = 0;
    turnPart = -1;
  }
}



let endMessage;

function endGame () {
  //ran if one of these conditions are met; if else to filter which condition was met
  if (playerHP <= 0) {
    endMessage = 'GAME OVER'
  } else if (mercyCheck == true) {
    endMessage = 'YOU WIN! You spared the Flock'
  } else if (enemyHP <= 0) {
    endMessage = 'YOU WIN! You defeated the Flock'
  }

  //black background with corresponding text to how fight ended
  background(0);
  noStroke();
  textAlign(CENTER);
  fill(255);
  textSize(80);
  text(endMessage, width/2, height/2);
  textSize(40);
  text('Refresh Page to Retry!', width/2, height/2 + 50);
}