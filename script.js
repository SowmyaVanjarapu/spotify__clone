//initialed the variable
let songIndex=0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');

let myProgressBar= document.getElementById('myProgressBar');
let gif= document.getElementById('gif');
let masterSongName=document.getElementById('masterSongName')
let songItem = Array.from(document.getElementsByClassName('songItem'));

let songs=[
    {songName:"Mater-bgm", filepath:"songs/1.mp3", coverPath: "cover/1.webp"},
     {songName:"kotha bangaram lokam", filepath:"songs/2.mp3", coverPath: "cover/2.webp"},
      {songName:"Leo bgm", filepath:"songs/3.mp3", coverPath: "cover/3.jpeg"},
       {songName:"flute bgm", filepath:"songs/4.mp3", coverPath: "cover/4.jpg"},
        {songName:"adaram  madhuram", filepath:"songs/5.mp3", coverPath: "cover/5.jpeg"},
         {songName:"Manike", filepath:"songs/6.mp3", coverPath: "cover/6.jpg"},
    ]
    
    songItem.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});


//audioElement.play();

//handle play pause click
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
        masterSongName.innerText = songs[songIndex].songName;
    }
    else{
        audioElement.pause();
masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
audioElement.addEventListener('ended', () => {
masterPlay.classList.remove('fa-pause-circle');
masterPlay.classList.add('fa-play-circle');
 myProgressBar.value = 0;
gif.style.opacity = 0;
});
 

})

//listen to events
audioElement.addEventListener('timeupdate', ()=>{
    //seek update
    progress = parseInt((audioElement.currentTime/audioElement.duration) *100);
    myProgressBar.value = progress;
})

myProgressBar.addEventListener('input', () => {
    if (audioElement.duration) {
        audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
    }
});

// Reset all play buttons to 'play' icon
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    });
};

// Add event listener for each small play button
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element, i) => {
    element.addEventListener('click', (e) => {
        makeAllPlays(); // reset others
            
        songIndex = i;  // set the clicked song index
        

        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');

        audioElement.src = songs[songIndex].filepath;  //  dynamic source
            
        audioElement.currentTime = 0;
        audioElement.play();
        masterSongName.innerText = songs[songIndex].songName;

        // Update master play button
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        masterSongName.innerText = songs[songIndex].songName;

        // Show gif when playing
        gif.style.opacity = 1;
    });
});

document.getElementById('next').addEventListener('click' , ()=>{
    if(songIndex >=5)
        songIndex = 0;
    else{
        songIndex += 1;
    }
    audioElement.src = songs[songIndex].filepath;  // dynamic source
        
        audioElement.currentTime = 0;
        audioElement.play();

        // Update master play button
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        masterSongName.innerText = songs[songIndex].songName;

})

document.getElementById('previous').addEventListener('click' , ()=>{
    if(songIndex <= 0)
        songIndex = 0;
    else{
        songIndex -= 1;
    }
    audioElement.src = songs[songIndex].filepath;  // dynamic source
    
        audioElement.currentTime = 0;
        audioElement.play();

        // Update master play button
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        masterSongName.innerText = songs[songIndex].songName;

})


