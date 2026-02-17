const zodiacSigns = [
    "Capicorn","Aquarius","Pisces","Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius"
];
//size is 31
const compliments = [
  "You have a great sense of humor.",
  "Your smile makes everyone feel welcome.",
  "You are incredibly thoughtful and kind.",
  "You have a natural leadership quality.",
  "Your confidence is inspiring.",
  "You bring positive energy wherever you go.",
  "You are very intelligent and sharp-minded.",
  "Your creativity sets you apart.",
  "You have a calming presence.",
  "You are honest and trustworthy.",
  "Your hard work truly pays off.",
  "You are a great listener.",
  "You have an amazing personality.",
  "Your ideas are always valuable.",
  "You make people feel appreciated.",
  "You have a beautiful way of thinking.",
  "You are emotionally strong.",
  "Your dedication is admirable.",
  "You have a warm and caring heart.",
  "You handle challenges gracefully.",
  "You are very dependable.",
  "Your positivity is contagious.",
  "You have excellent problem-solving skills.",
  "You are naturally talented.",
  "Your presence makes a difference.",
  "You have a bright future ahead.",
  "You are unique in your own way.",
  "You inspire people around you.",
  "You are mentally strong and focused.",
  "Your kindness never goes unnoticed.",
  "You deserve all the good things in life."
];
//size is 20
const victimCompliments = [
  "You always treat people with kindness, even when they don’t return it.",
  "You give your best to others, but rarely get the same care in return.",
  "You stand by people in tough times, even when no one stands by you.",
  "You are always understanding, even when others misunderstand you.",
  "You help others grow, even while being ignored yourself.",
  "You put others first, even when you are the one who needs support.",
  "You forgive easily, even when people don’t deserve it.",
  "You carry a good heart, but life hasn’t always been fair to you.",
  "You stay loyal to people who forget your value.",
  "You spread positivity, even when you feel empty inside.",
  "You listen to everyone, but few truly listen to you.",
  "You give second chances, even when others walk away.",
  "You sacrifice your comfort so others can be happy.",
  "You stay genuine in a world that often takes advantage of you.",
  "You care deeply, even when people take you for granted.",
  "You support others’ dreams while yours remain unnoticed.",
  "You are strong for everyone, but rarely get to be weak.",
  "You do good without expecting anything, yet still get overlooked.",
  "You keep giving love, even after being hurt.",
  "You deserve the kindness you always give to others."
];
//size is 30
const recommendations = [
  "Feed a street dog today and show it some love.",
  "Help someone in need without expecting anything in return.",
  "Call or message an old friend and ask how they are doing.",
  "Donate food or clothes to someone who needs them.",
  "Spend some time with your parents or elders.",
  "Offer water or food to birds on your balcony or terrace.",
  "Smile and be polite to people you usually ignore.",
  "Help a stranger if you get the chance today.",
  "Plant a tree or take care of a plant at home.",
  "Compliment someone genuinely today.",
  "Avoid judging others and practice patience.",
  "Share your food with someone less fortunate.",
  "Take a break from negativity and choose peace today.",
  "Listen carefully when someone talks to you.",
  "Forgive someone to lighten your heart.",
  "Help a colleague or classmate without being asked.",
  "Be kind to animals you see on the street.",
  "Donate a small amount to charity or a cause you believe in.",
  "Clean your surroundings or help keep a public place tidy.",
  "Support a local small business.",
  "Express gratitude to someone who has helped you.",
  "Avoid arguments and choose calm communication today.",
  "Offer help to an elderly person nearby.",
  "Reduce food waste and value what you have.",
  "Teach or guide someone who is struggling.",
  "Spend a few minutes in silence and self-reflection.",
  "Share knowledge instead of showing superiority.",
  "Encourage someone who feels low.",
  "Do one good deed secretly without telling anyone.",
  "Take care of yourself as kindly as you care for others."
];
//size is 30
const futurePredictions = [
  "You will achieve financial success and live a comfortable life.",
  "You have strong chances of becoming a crorepati in the future.",
  "Your hard work will soon bring you great wealth and stability.",
  "A big opportunity will change your financial journey positively.",
  "You will earn respect and success through your own efforts.",
  "Your future holds luxury, peace, and happiness.",
  "You will rise higher than your current expectations.",
  "Money problems will slowly fade away from your life.",
  "You will build assets that secure your future.",
  "Your skills will make you financially independent.",
  "You will enjoy success that others once doubted.",
  "Your patience will be rewarded with prosperity.",
  "A powerful decision will shape your successful future.",
  "You will create multiple sources of income.",
  "Your name will be known for success and achievement.",
  "You will overcome struggles and reach a stable life.",
  "Your future is bright and filled with opportunities.",
  "You will enjoy a life of comfort and freedom.",
  "Your dedication will bring long-term financial growth.",
  "You will turn your dreams into reality.",
  "A major breakthrough is coming in your career.",
  "You will live a life many people dream of.",
  "Your efforts today will create a wealthy tomorrow.",
  "You will attract abundance and prosperity.",
  "You will become an inspiration for others.",
  "You will achieve success at the right time in life.",
  "Your future holds big achievements and recognition.",
  "You will enjoy both success and inner peace.",
  "Wealth and stability will follow your path.",
  "You are destined for growth, success, and abundance."
];

const form = document.getElementById('astroForm');
form.addEventListener('submit',(event)=>{
    event.preventDefault();
    const Name = document.getElementById('fname').value;
    const SurName = document.getElementById('lname').value;
    const Day = Number(document.getElementById('day').value);
    const Month = Number(document.getElementById('month').value);
    const Year = Number(document.getElementById('year').value);
    const result = document.getElementById("resultBox");
    result.style.display = "block";
    const first_message = `Hello ${Name} ${SurName}`;
    const second_message = `Your Zodiac sign is ${zodiacSigns[Month-1]}`;
    const third_message = compliments[Day-1];
    let  index = Math.floor(Math.random()*20);
    const forth_message = victimCompliments[index];
    index = (Name.length*SurName.length*Year)%30;
    const fifth_mesage = recommendations[index];
    index = (Day*Month*Year)%30;
    const sixth_message = futurePredictions[index]; 
    result.innerText = `${first_message} ${second_message} ${third_message} ${forth_message} Our Recommendation for you :  ${fifth_mesage} Future Prediction : ${sixth_message}`;
})