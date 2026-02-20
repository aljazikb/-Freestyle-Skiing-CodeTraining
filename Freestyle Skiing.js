** start of script.js **

function isValidTrick(trickName) {

  const validArray=["Misty","Ghost","Thunder","Solar","Sky","Phantom","Frozen","Polar"]

  const validTWO=["Twister","Icequake","Avalanche","Vortex","Snowstorm","Frostbite","Blizzard","Shadow"]

  let letter=trickName.split(" ")

  for(let i=0 ;i<= validArray.length;i++) {

     if(letter[0] ==validArray[i]) {

      for(let j=0;j <= validTWO.length;j++){
         if(letter[1] ==validTWO[j]) {
           return true; }}
     }
  }


  return false;
}

** end of script.js **

