const play = document.getElementById('play');

function Display(value){
    play.value+=value;
}

function Clear(){
    play.value = "";
}

function calculate(){
    try{
        play.value = eval(play.value);
    }
    catch(error){
        play.value = "Error";
    }
}