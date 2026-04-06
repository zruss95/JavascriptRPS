//Math.ceil represenmts that i want to generate a number from one to whatever i set the ceiling to in this case 3.
//Math.random telss JS that it needs to select a number at random from the parameters set by the Math.ceil.
//This function is for the Rock, Paper, Scissors Game
function RPS(){
    var player1 = Math.ceil(Math.random() *3);
    var player2 = Math.ceil(Math.random() *3);

    var rockImage = "Rock.JPG";
    var paperImage = "Paper.JPG";
    var scissorsImage = "Scissors.JPG";
    //Var represents the individual vaariables or "pieces" of the game.
    //The variables linked to the pictures act sort of like a HTML id, where you can tell JS to us "rockImage" instead of linking the file name.
    
    //document.getElementById is how you pull a specific portion of the HTML code to make it do something.
    //result is the id created on my html page that Js will overwrite.
    //.innerHTML is the portion that actually places the changes inside of the HTML
    document.getElementById("result").innerHTML = " ";

    //If, else if, else statements are a way to set conditions or parameters for your code to follow "rules" 
    if(player1 == 1){
        document.getElementById("player1Image").src=rockImage;
    }
    else if(player1 ==2){
        document.getElementById("player1Image").src=paperImage;
    }
    else{
        document.getElementById("player1Image").src=scissorsImage;
    }


    if(player2 == 1){
        document.getElementById("player2Image").src=rockImage;
    }
    else if(player2 ==2){
        document.getElementById("player2Image").src=paperImage;
    }
    else{
        document.getElementById("player2Image").src=scissorsImage;
    }

    // || Means OR
    if (player1 == player2){
        document.getElementById("result").innerHTML = "DRAW!!";
    }
    else if((player1 ==1 && player2 ==3) || (player1 ==2 && player2 ==1) || (player1 ==3 && player2 ==2)){
        document.getElementById("result").innerHTML = "Player 1 Wins!!"
    }
    else{
        document.getElementById("result").innerHTML = "Player 2 Wins!!"
    }
}

// This function is for the Craps game to represent more JS math.
function play()
{
    var die1;
    var die2;
    var sum;

    die1 = Math.ceil(Math.random() *6); //1-6 
    die2 = Math.ceil(Math.random() *6); 

    sum = die1+die2;

    // Had to get creative here to combine the applications of the other game and link the same photo in 2 spots activated off the same button.
    var diceImage = "dice.gif"

    document.getElementById("die1").innerHTML = "The 1st Die Rolled A " + die1;
    document.getElementById("die2").innerHTML = "The 2nd Die Rolled A " + die2;
    

    if(sum ==7 || sum ==11){
        document.getElementById("Result").innerHTML = "7 or 11 CRAPS YOU LOSE!";
        document.getElementById("player1Img").src=diceImage
        document.getElementById("player2Img").src=diceImage
    }
    else if(die1 ==die2 && die1 %2 ==0){
        document.getElementById("Result").innerHTML = "Doubles you WIN!";
        document.getElementById("player1Img").src=diceImage
        document.getElementById("player2Img").src=diceImage
    }
    else{
        document.getElementById("Result").innerHTML = "PUSH - No Win/ No Loss."
        document.getElementById("player1Img").src=diceImage
        document.getElementById("player2Img").src=diceImage
    }
}