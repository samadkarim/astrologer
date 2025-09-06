const zodiac = [ "Aries ♈", "Taurus ♉", "Gemini ♊", "Cancer ♋", "Leo ♌", "Virgo ♍", "Libra ♎", "Scorpio ♏",
"Sagttarius ♐","Capricorn ♑","Aquarius ♒","Pisces ♓" ];
  //size is 10;
  const compliments = [
    "You have a great sense of humor!",
    "You light up the room when you walk in.",
    "Your smile is contagious.",
    "You are so creative and imaginative.",
    "You make people feel comfortable and valued.",
    "You have a kind and generous heart.",
    "You are really good at what you do.",
    "You inspire others to be their best selves.",
    "You have an amazing ability to listen.",
    "You bring out the best in other people.",
    "Your positivity is infectious.",
    "You are stronger than you think.",
    "You always know how to make people laugh.",
    "You are a wonderful friend.",
    "Your ideas are always so interesting.",
    "You make the world a better place.",
    "You have a calming presence.",
    "You’re a natural leader.",
    "You handle challenges with so much grace.",
    "You are truly one of a kind."
  ];
  const moonSigns = [
    "Aries Moon ♈🌙",
    "Taurus Moon ♉🌙",
    "Gemini Moon ♊🌙",
    "Cancer Moon ♋🌙",
    "Leo Moon ♌🌙",
    "Virgo Moon ♍🌙",
    "Libra Moon ♎🌙",
    "Scorpio Moon ♏🌙",
    "Sagittarius Moon ♐🌙",
    "Capricorn Moon ♑🌙",
    "Aquarius Moon ♒🌙",
    "Pisces Moon ♓🌙"
  ];
  const aspects = [
    "Conjunction (0°) – Planets blend energy",
    "Sextile (60°) – Harmony, opportunities",
    "Square (90°) – Tension, challenges",
    "Trine (120°) – Easy flow, talents",
    "Opposition (180°) – Polarities, balance needed"
  ];
  const lunarNodes = [
    "North Node ☊",
    "South Node ☋"
  ];
  const lunarNodePlacements = [
    "North Node in Aries / South Node in Libra",
    "North Node in Taurus / South Node in Scorpio",
    "North Node in Gemini / South Node in Sagittarius",
    "North Node in Cancer / South Node in Capricorn",
    "North Node in Leo / South Node in Aquarius",
    "North Node in Virgo / South Node in Pisces",
    "North Node in Libra / South Node in Aries",
    "North Node in Scorpio / South Node in Taurus",
    "North Node in Sagittarius / South Node in Gemini",
    "North Node in Capricorn / South Node in Cancer",
    "North Node in Aquarius / South Node in Leo",
    "North Node in Pisces / South Node in Virgo"
  ];
  const result=document.getElementById('astroForm')
  result.addEventListener('submit',(event)=>{
   event.preventDefault();
  const first = document.getElementById("firstName").value;
  const sur   =document.getElementById("surname").value;
  const year  = document.getElementById("year").value;
  const month = document.getElementById("month").value;
  const day   = document.getElementById("day").value;
 const  newresult=document.getElementById('result')
  
  const val=(first.length*sur.length*month)%20;
  const moon=(first.length*sur.length*month)%10;
  newresult.innerHTML=`Hello: ${first}  ${sur} Your zodiac is: ${zodiac[month-1]} and compliment is: ${compliments[val]} and your Moon sign is: ${moon}`;
  
})