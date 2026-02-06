document.addEventListener("DOMContentLoaded",()=>{
  createParticles();
  setupTilt();
});

// Accept any password, play animation, music, and go to page2
function checkPassword(){
  const input = document.getElementById('passwordInput').value.trim();

  if(input.length > 0){  // Accept any input
    document.getElementById('lock-screen').style.display = 'none'; // hide lock screen
    secretAnimation();    // play heart animation
    playMusic();          // start music
    setTimeout(()=>{      // wait 1 second, then navigate
      goToPage('page2.html');
    }, 1000);
  } else {
    document.getElementById('error').textContent = "Please enter the password 😊";
  }
}

// Navigation with fade
function goToPage(page){
  document.body.style.opacity = 0;
  setTimeout(()=> window.location.href = page, 500);
}

// Music autoplay
function playMusic(){
  const music=document.getElementById("music");
  if(music){music.volume=0.5; music.play().catch(()=>{});}
}

// Secret hearts animation
function secretAnimation(){
  for(let i=0;i<30;i++){
    const heart=document.createElement('img');
    heart.src='heart.png'; // Replace with your floating heart image
    heart.className='particle';
    heart.style.left=Math.random()*100+'vw';
    heart.style.width=(20+Math.random()*20)+'px';
    heart.style.animationDuration=(3+Math.random()*5)+'s';
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),5000);
  }
}

// 3D tilt effect
function setupTilt(){
  if(window.DeviceOrientationEvent){
    window.addEventListener('deviceorientation',(e)=>{
      document.querySelectorAll('.card').forEach(card=>{
        card.style.transform=rotateY(${e.gamma/10}deg) rotateX(${e.beta/20}deg);
      });
    });
  }else{
    document.addEventListener('mousemove',(e)=>{
      document.querySelectorAll('.card').forEach(card=>{
        const x=(window.innerWidth/2-e.clientX)/50;
        const y=(window.innerHeight/2-e.clientY)/50;
        card.style.transform=rotateY(${x}deg) rotateX(${y}deg);
      });
    });
  }
}

// Floating hearts/petals
function createParticles(){
  const images=['heart.png','flower.png','petal.png'];
  for(let i=0;i<40;i++){
    const p=document.createElement('img');
    p.src=images[Math.floor(Math.random()*images.length)];
    p.className='particle';
    p.style.left=Math.random()*100+'vw';
    p.style.width=(20+Math.random()*20)+'px';
    p.style.animationDuration=(3+Math.random()*5)+'s';
    document.body.appendChild(p);
  }
}
function enterGarden(){
  secretAnimation(); // hearts/petals
  playMusic();       // music
  setTimeout(()=>{ goToPage('page2.html'); }, 1000);
}