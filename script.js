function playGame(userchoice){
    const choices=['stone','paper','scissor']
    const computerchoice=choices[Math.floor(Math.random()*3)]
    // console.log(userchoice)
    // console.log(computerchoice)

    document.getElementById("user-choice").textContent=userchoice
    document.getElementById("computer-choice").textContent=computerchoice

    let result=""

    if(userchoice===computerchoice){
        result="It's a Draw Match"
    }
    else if((userchoice==="stone" && computerchoice==="scissor")
         || (userchoice==="paper" && computerchoice==="stone")
         || (userchoice==="scissor" && computerchoice==="paper"))
        {
            result+="You Win!!!"
        }
    else{
        result+="Computer Wins!!!"
    }
    document.getElementById("winner").textContent=result
}