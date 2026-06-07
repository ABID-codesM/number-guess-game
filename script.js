
var guessbutton=document.querySelector(".button");
var input=document.querySelector("#input");
var masseg=document.querySelector('.masseg');
var attempts=document.querySelector('.attempts')
var score=document.querySelector('.low');
var highscore=document.querySelector(".high");
var hint=document.querySelector(".hint");
var Lhintcontiner=document.querySelector(".masseg-hint");
var hintcontiner=document.querySelector(".hentMasseg");
var guessarry=document.querySelector(".guess");
var lowMessage=document.querySelector(".smalMasseg");
var masimg=document.querySelector(".masseg-congenir img");
var crentmessge=document.querySelector(".masseg-congenir");


//sound
let correctSound= new Audio("correct.m4a");
let wrongSound=new Audio("wrong.wav");

//score 
let scores =0;
function scoreupdet(){score.textContent=scores;};
scoreupdet();
let Highscores=localStorage.getItem("highScore") || 0;

function highscoreupdet(){
    if (scores>Highscores){
        Highscores=scores;
        localStorage.setItem("highScore",Highscores);
    }
    highscore.textContent=Highscores
};
highscoreupdet();

//game lavel
var test=document.querySelector('.test');
var select=document.querySelectorAll('.radio');


// difalt randome number for medium and difalt style
var randomNumber;
document.querySelector('#input').setAttribute("placeholder","Enter a number: (1-50)");
randomNumber=Math.floor((Math.random()*50)+1);

var value;
value=document.querySelector('.radio:checked').value;
guessarry.textContent=`«»`;
function levals(){
        // massige restart
        crentmessge.style.display="none";
        //en this gase arry vel be empate
        yourattempt=[];
        // Hint resat
        Lhintcontiner.style.display="none";
        guessarry.textContent=`«»`;
            value=document.querySelector('.radio:checked').value;
        if (value==="hard"){
            attempt=10;
            attempts.innerText=attempt;
        //randome Number genret
        randomNumber=Math.floor((Math.random()*100)+1);
        document.querySelector('#input').setAttribute("placeholder","Enter a number: (1-100)");

        console.log(randomNumber);
        }
        else if (value==="medium"){
            attempt=7;
            attempts.innerText=attempt;
            randomNumber=Math.floor((Math.random()*50)+1);
            document.querySelector('#input').setAttribute("placeholder","Enter a number: (1-50)");

            console.log(randomNumber);
        }
        else if (value==="easy"){
            attempt=5;
            attempts.innerText=attempt;
            randomNumber=Math.floor((Math.random()*10)+1);
            document.querySelector('#input').setAttribute("placeholder","Enter a number: (1-10)");

            console.log(randomNumber);
        }
        }

select.forEach(function(radio){
        radio.addEventListener("change",levals);
    })

/*test.addEventListener('click',function(){
    console.log(value);
})*/

console.log(randomNumber);

/*input.addEventListener('keypress',function(e){
    var newvalue=e.key; 
    inputvalue +=newvalue;  
});*/


//hint button
hint.addEventListener("click",function(){
    if (randomNumber>0 && randomNumber<=10){
        hintcontiner.textContent="💡Hint: The number is between 0 and 10";
        Lhintcontiner.style.display="block";
    }
    else if (randomNumber>10 && randomNumber<=20){
        hintcontiner.textContent="💡Hint: The number is between 10 and 20";
        Lhintcontiner.style.display="block";
    }
    else if (randomNumber>20 && randomNumber<=30){
        hintcontiner.textContent="💡Hint: The number is between 20 and 30";
        Lhintcontiner.style.display="block";
    }
    else if (randomNumber>30 && randomNumber<=40){
        hintcontiner.textContent="💡Hint: The number is between 30 and 40";
        Lhintcontiner.style.display="block";
    }
    else if (randomNumber>40 && randomNumber<=50){
        hintcontiner.textContent="💡Hint: The number is between 40 and 50";
        Lhintcontiner.style.display="block";
    }
    else if (randomNumber>50 && randomNumber<=60){
        hintcontiner.textContent="💡Hint: The number is between 50 and 60";
        Lhintcontiner.style.display="block";
    }
    else if (randomNumber>60 && randomNumber<=70){
        hintcontiner.textContent="💡Hint: The number is between 60 and 70";
    }
    else if (randomNumber>70 && randomNumber<=80){
        hintcontiner.textContent="💡Hint: The number is between 70 and 80";
        Lhintcontiner.style.display="block";
    }
    else if (randomNumber>80 && randomNumber<=90){
        hintcontiner.textContent="💡Hint: The number is between 80 and 90";
        Lhintcontiner.style.display="block";
    }
    else if (randomNumber>90 && randomNumber<=100){
        hintcontiner.textContent="💡Hint: The number is between 90 and 100";
        Lhintcontiner.style.display="block";
    }
})
// attempt arry
var yourattempt=[];
// masseg and attempt
var attempt=7;
attempts.innerText=attempt;
guessbutton.addEventListener('click',function(){
    var inputvalue=input.value;
    // attempt arry push
    inputvalue === "" ? yourattempt=yourattempt : yourattempt.push(inputvalue);
    
    guessarry.textContent=`«  ${yourattempt}  »`;

    inputvalue === "" ? attempt=attempt : attempt-=1;
    
    if(inputvalue===""){
        alert("pless enter a number");   
    }
    else if (inputvalue<randomNumber){
        wrongSound.play();
        if (attempt===0){
            crentmessge.style.display="flex"
            masseg.innerText="Game Over";
            console.log(masseg.classList);
            masseg.classList.remove("gren");
            masseg.classList.add("red");
            console.log("This is worck");
            lowMessage.innerText="";
            masimg.src="image/finish.png";
            input.disabled=true;
            guessbutton.disabled=true;
        }
        else{
            crentmessge.style.display="flex"
            masseg.innerText="Too Low";
            masseg.classList.remove("gren");
            masseg.classList.add("red");
            lowMessage.innerText="try a high number";
            masimg.src="image/low.png";
            // hint
            if(attempt===3 && randomNumber%2===0){
                Lhintcontiner.style.display="block";

                hintcontiner.textContent="💡Hint:  Evan number";
            }
            else if(attempt===3 && randomNumber%2!==0){
                Lhintcontiner.style.display="block";

                hintcontiner.textContent="💡Hint:  Aude number";
            }  
        }   
    }
    else if (inputvalue==randomNumber){
        correctSound.play();
        crentmessge.style.display="flex"
        masseg.innerText="correct";
        masseg.classList.add("gren");
        masseg.classList.remove("red");
        masimg.src="image/correct.png";
        scores+=(attempt+1)*10;
        scoreupdet();
        highscoreupdet();
        input.disabled=true;
        guessbutton.disabled=true;
    }
    else if (inputvalue>randomNumber){
        wrongSound.play();
        if (attempt===0){
            crentmessge.style.display="flex"
            masseg.innerText="Game Over";
            masseg.classList.remove("gren");
            masseg.classList.add("red");
            lowMessage.innerText="";
            masimg.src="image/finish.png";
            input.disabled=true;
            guessbutton.disabled=true;
        }
        else{
            crentmessge.style.display="flex"
            masseg.innerText="Too high";
            masseg.classList.remove("gren");
            masseg.classList.add("red");
            lowMessage.innerText="try a low number";
            masimg.src="image/high.png";
            // hint
            if(attempt===3 && randomNumber%2===0){
                Lhintcontiner.style.display="block";

                hintcontiner.textContent="💡Hint:  Evan number";
            }
            else if(attempt===3 && randomNumber%2!==0){
                Lhintcontiner.style.display="block";

                hintcontiner.textContent="💡Hint:  Aude number";
            } 
        }   
    }
        
    attempts.innerText=attempt;
    inputvalue="";
    input.focus();
    input.value=inputvalue
});

document.querySelector(".restart-button").addEventListener('click',function(){
    //location.reload();
    // arre empt
    yourattempt=[];
    guessarry.textContent=`Your guess is : «»`;

    //masseg rest
    crentmessge.style.display="none"
    

    //scores resat;
    scores=0;
    scoreupdet();

    // Hint resat
    Lhintcontiner.style.display="none";

    //inable the inpurt
    input.disabled=false;
    input.focus();
    guessbutton.disabled=false;

    attempt=0;
    attempts.innerText=attempt;
    randomNumber=Math.floor((Math.random()*100)+1);
    levals();

})

/*document.addEventListener('keypress',function(event){
    if(event.keyCode===13 || event.which===13){
    ctrlAddItem();
    }*/