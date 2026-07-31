const questions = [

{
question:"What best describes your lifestyle?",
answers:[
{
text:"I walk a lot in my neighbourhood, parks, and suburban areas",
tags:["suburban","everyday","outdoor","storage"]
},
{
text:"I use public transit, live in a city, or need something compact",
tags:["city","compact","lightweight"]
},
{
text:"I love parks, trails, and outdoor adventures",
tags:["outdoor","terrain","active"]
},
{
text:"I travel often or need something easy to pack",
tags:["travel","compact","lightweight"]
},
{
text:"I need something that can grow with my family",
tags:["growing","double"]
}
]
},

{
question:"How many children are you shopping for?",
answers:[
{
text:"One child",
tags:["single"]
},
{
text:"Planning for another baby",
tags:["growing"]
},
{
text:"Two children or twins",
tags:["double"]
}
]
},

{
question:"What matters most in a stroller?",
answers:[
{
text:"Lightweight and easy to fold",
tags:["lightweight","compact"]
},
{
text:"The smoothest ride possible",
tags:["terrain","premium"]
},
{
text:"Lots of storage space",
tags:["storage"]
},
{
text:"Luxury design and premium features",
tags:["luxury","premium"]
}
]
},

{
question:"How do you usually travel?",
answers:[
{
text:"Mostly by car",
tags:["everyday","suburban"]
},
{
text:"Walking from home to parks, shops, and neighbourhoods",
tags:["suburban","everyday","storage"]
},
{
text:"Public transit, elevators, and tight spaces",
tags:["city","compact","lightweight"]
},
{
text:"Frequent flights and travel",
tags:["travel","compact","lightweight"]
}
]
},

{
question:"Do you need your stroller to grow with your family?",
answers:[
{
text:"Yes, I want options for another child",
tags:["growing","double"]
},
{
text:"No, just one child",
tags:["single"]
},
{
text:"I need a double stroller now",
tags:["double"]
}
]
}

];


// STROLLER DATABASE

const strollers = [

{
name:"Vista V3",
brand:"UPPAbaby",
tags:["growing","storage","premium","everyday","suburban"],
description:"A premium stroller designed for growing families with excellent storage and flexibility."
},

{
name:"Cruz V3",
brand:"UPPAbaby",
tags:["everyday","storage","premium","city","suburban"],
description:"A versatile everyday stroller for families who want comfort and easy handling."
},

{
name:"Kona",
brand:"UPPAbaby",
tags:["everyday","city","compact"],
description:"A practical everyday stroller designed for easy manoeuvring."
},

{
name:"Minu V3",
brand:"UPPAbaby",
tags:["travel","compact","lightweight"],
description:"A lightweight stroller for families who need portability."
},

{
name:"Minu Duo",
brand:"UPPAbaby",
tags:["travel","compact","double"],
description:"A compact double stroller for families with two children."
},

{
name:"Ridge V2",
brand:"UPPAbaby",
tags:["outdoor","terrain","active","jogging"],
description:"An all-terrain stroller for active families and outdoor adventures."
},


{
name:"Mixx Next",
brand:"Nuna",
tags:["everyday","city","premium","storage"],
description:"A premium everyday stroller with comfort and versatility."
},

{
name:"Demi Next",
brand:"Nuna",
tags:["growing","double","premium"],
description:"A flexible stroller designed for families who may expand."
},

{
name:"Swiv",
brand:"Nuna",
tags:["city","compact","lightweight"],
description:"A compact stroller designed for urban lifestyles."
},

{
name:"Triv Next",
brand:"Nuna",
tags:["city","compact","lightweight","premium"],
description:"A lightweight premium stroller for everyday city use."
},

{
name:"Trvl Lx",
brand:"Nuna",
tags:["travel","compact","lightweight"],
description:"A travel stroller designed for easy folding and portability."
},

{
name:"Trvl Dubl",
brand:"Nuna",
tags:["travel","compact","double"],
description:"A compact travel-friendly double stroller."
},
{
name:"Wave 3",
brand:"Silver Cross",
tags:["growing","double","premium","newborn","storage"],
description:"A premium expandable stroller designed to grow with your family."
},

{
name:"Reef 2",
brand:"Silver Cross",
tags:["everyday","city","premium","storage","suburban"],
description:"A versatile everyday stroller with premium comfort."
},

{
name:"Breez",
brand:"Silver Cross",
tags:["travel","compact","lightweight"],
description:"A lightweight stroller for families on the move."
},

{
name:"Nia",
brand:"Silver Cross",
tags:["city","everyday","compact"],
description:"A practical everyday stroller for urban families."
},

{
name:"Clic",
brand:"Silver Cross",
tags:["travel","compact","lightweight"],
description:"A compact stroller designed for convenience."
},

{
name:"Jet Double",
brand:"Silver Cross",
tags:["travel","double","compact"],
description:"A compact double stroller ideal for travelling families."
},


{
name:"Aer2",
brand:"Joolz",
tags:["travel","compact","lightweight","city"],
description:"A lightweight travel stroller designed for families who want easy folding and portability."
},

{
name:"Hub2",
brand:"Joolz",
tags:["city","everyday","compact","premium"],
description:"A compact urban stroller designed for everyday city life."
},


{
name:"Ypsi",
brand:"Peg Perego",
tags:["everyday","growing","storage","premium"],
description:"A versatile stroller designed for families who want flexibility as their family grows."
},


{
name:"Gazelle S",
brand:"Cybex",
tags:["growing","double","storage","everyday"],
description:"A flexible stroller designed for growing families with expandable seating options."
},

{
name:"eGazelle S",
brand:"Cybex",
tags:["growing","double","storage","electric","premium"],
description:"An electric-assisted version designed for families needing extra flexibility."
},

{
name:"Priam",
brand:"Cybex",
tags:["luxury","premium","city","newborn"],
description:"A luxury stroller with premium features and a smooth urban ride."
},

{
name:"ePriam",
brand:"Cybex",
tags:["luxury","premium","electric","city"],
description:"A luxury electric-assisted stroller designed for effortless everyday use."
},

{
name:"Priam/ePriam Frame",
brand:"Cybex",
tags:["luxury","premium","custom"],
description:"A premium stroller frame option for customizable Cybex setups."
},

{
name:"Balios S Lux",
brand:"Cybex",
tags:["city","everyday","terrain","storage"],
description:"A versatile stroller designed for everyday comfort and flexibility."
},

{
name:"Libelle",
brand:"Cybex",
tags:["travel","airplane","compact","lightweight"],
description:"An ultra-compact travel stroller designed for families on the go."
},


{
name:"Fox 5 Renew",
brand:"Bugaboo",
tags:["premium","terrain","everyday","newborn","suburban"],
description:"A premium all-terrain stroller with a smooth ride and comfort-focused design."
},

{
name:"Kangaroo",
brand:"Bugaboo",
tags:["growing","double","storage","premium"],
description:"A flexible stroller designed for families who want room to grow."
},

{
name:"Dragonfly Plus",
brand:"Bugaboo",
tags:["city","compact","everyday","premium"],
description:"A city stroller designed for easy handling and convenient storage."
},

{
name:"Donkey 6",
brand:"Bugaboo",
tags:["double","growing","storage","newborn"],
description:"A flexible side-by-side stroller for growing families."
},

{
name:"Butterfly 2 Plus",
brand:"Bugaboo",
tags:["travel","compact","lightweight","airplane"],
description:"A compact travel stroller designed for easy transport."
},


{
name:"Oxford",
brand:"Maxi-Cosi",
tags:["everyday","city","premium","storage","suburban"],
description:"A comfortable everyday stroller designed for families who want a smooth ride and practical features."
},

{
name:"Oxford Cabin",
brand:"Maxi-Cosi",
tags:["travel","compact","lightweight"],
description:"A compact travel-friendly stroller designed for easy transportation."
},


{
name:"City Select 2",
brand:"Baby Jogger",
tags:["growing","double","storage","everyday"],
description:"A flexible stroller system designed to grow with your family."
},

{
name:"City Select Eco",
brand:"Baby Jogger",
tags:["growing","double","storage","everyday"],
description:"An eco-conscious stroller option designed for growing families."
},
{
name:"Switch&Jog",
brand:"Mountain Buggy",
tags:["jogging","terrain","outdoor","active"],
description:"A stroller designed for active families who enjoy running and outdoor adventures."
},

{
name:"Switch&Roll",
brand:"Mountain Buggy",
tags:["outdoor","terrain","everyday"],
description:"An adaptable stroller designed for active lifestyles and everyday use."
},


{
name:"Era",
brand:"Bumbleride",
tags:["everyday","terrain","outdoor","premium","suburban"],
description:"A versatile all-terrain stroller designed for comfort and everyday adventures."
},

{
name:"Indie",
brand:"Bumbleride",
tags:["terrain","outdoor","everyday"],
description:"An all-terrain stroller for active families who enjoy exploring."
},

{
name:"Indie Twin",
brand:"Bumbleride",
tags:["terrain","outdoor","double"],
description:"A double all-terrain stroller for active families with two children."
},


{
name:"Urban Glide 3",
brand:"Thule",
tags:["jogging","terrain","outdoor","active"],
description:"A popular jogging stroller built for runners and active families."
},

{
name:"Urban Glide 3 Double",
brand:"Thule",
tags:["jogging","terrain","outdoor","double"],
description:"A double jogging stroller for active families."
},

{
name:"Urban Glide 4",
brand:"Thule",
tags:["jogging","terrain","outdoor","active"],
description:"An advanced all-terrain jogging stroller for active lifestyles."
}

];



let currentQuestion = 0;
let selectedTags = [];
let selectedAnswer = null;


const questionBox = document.getElementById("question");
const answersBox = document.getElementById("answers");
const nextButton = document.getElementById("next");


function showQuestion(){

let current = questions[currentQuestion];

questionBox.innerHTML = current.question;

answersBox.innerHTML = "";

selectedAnswer = null;


current.answers.forEach(answer=>{

let button = document.createElement("button");

button.className = "answer";

button.innerHTML = answer.text;


button.onclick = function(){

document.querySelectorAll(".answer")
.forEach(btn => btn.classList.remove("selected"));

button.classList.add("selected");

selectedAnswer = answer;

};


answersBox.appendChild(button);

});

}



nextButton.onclick = function(){

if(!selectedAnswer){

alert("Please choose an answer first.");

return;

}


selectedTags.push(...selectedAnswer.tags);

currentQuestion++;


if(currentQuestion < questions.length){

showQuestion();

}

else{

showResults();

}

};



function showResults(){

document.getElementById("quiz").style.display="none";

document.getElementById("results").style.display="block";


const priorityTags = {

double:5,
growing:4,
jogging:5,
terrain:4,
travel:4,
compact:3,
lightweight:3,
luxury:3,
premium:2,
storage:2,
suburban:2,
outdoor:3,
city:2,
everyday:2

};


let results = strollers.map(stroller=>{

let score = 0;


stroller.tags.forEach(tag=>{

if(selectedTags.includes(tag)){

score += priorityTags[tag] || 1;

}

});


return {
...stroller,
score,
percentage:Math.min(Math.round((score/20)*100),99)
};


})
.sort((a,b)=>b.score-a.score);



document.getElementById("recommendations").innerHTML =

results.slice(0,3).map(stroller=>`

<div class="result">

<h3>${stroller.name}</h3>

<p><strong>${stroller.percentage}% Match</strong></p>

<p>${stroller.description}</p>

</div>

`).join("");

}



showQuestion();