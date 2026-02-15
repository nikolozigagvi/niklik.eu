let data = JSON.parse(localStorage.getItem("niklik")) || {
  user:"",
  streak:0,
  xp:0,
  quests:[false,false,false],
  profile:{}
};

function save(){localStorage.setItem("niklik",JSON.stringify(data))}

function login(){
  data.user=username.value;
  save();
  auth.classList.add("hidden");
  app.classList.remove("hidden");
  update();
}

function show(id){
  document.querySelectorAll("section").forEach(s=>s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function study(){
  data.streak++;
  data.xp+=20;
  data.quests[0]=true;
  save();update();
}

function update(){
  streak.innerText=data.streak;
  xp.innerText=data.xp;
  level.innerText=Math.floor(data.xp/100)+1;

  quests.innerHTML="";
  ["Study","Read","Practice"].forEach((q,i)=>{
    quests.innerHTML+=`<li>${data.quests[i]?"✅":"❌"} ${q}</li>`;
  });

  students.innerHTML=`<li>${data.user} – lvl ${Math.floor(data.xp/100)+1}</li>`;
}

function buy(cost){
  if(data.xp>=cost){data.xp-=cost;alert("Unlocked 🎉")}
  else alert("Not enough XP");
  save();update();
}

function plan(){
  plan.innerHTML="";
  subjects.value.split(",").forEach(s=>{
    plan.innerHTML+=`<li>📘 Study ${s.trim()} for 30 min</li>`;
  });
}

function saveProfile(){
  data.profile={name:name.value,surname:surname.value,dob:dob.value,bio:bio.value};
  save();alert("Saved");
}

update();
