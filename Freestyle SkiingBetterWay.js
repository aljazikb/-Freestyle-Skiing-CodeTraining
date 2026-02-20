** start of script.js **

function isValidTrick(trickName) {

  const validArray=["Misty","Ghost","Thunder","Solar","Sky","Phantom","Frozen","Polar"]

  const validTWO=["Twister","Icequake","Avalanche","Vortex","Snowstorm","Frostbite","Blizzard","Shadow"]

  
let[first,second]=trickName.split(" ")

  return validArray.includes(first) && validTWO.includes(second);

}

** end of script.js **

