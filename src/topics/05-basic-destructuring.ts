interface AudioPlayer {
    audioVolume: number;
    songDuration: number;
    song: string;
    details: details;
}

interface details{
    author: string;
    year: number;
}

const audioPlayer: AudioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: "Monster",
    details: {
        author: "Skillet",
        year: 2009
    }
}

// Destructuring assignment
/*const {song, 
    songDuration:duration, 
    audioVolume:volume, 
    details} = audioPlayer;
const {author, year} = details;*/

// Alternative: Nested destructuring (Difficult to read)
/*const {song, 
    songDuration:duration, 
    audioVolume:volume, 
    details:{author, year}} = audioPlayer; */


//console.log("Song:", audioPlayer.song);
/*console.log("Song:", song);
console.log("Duration:", duration);
console.log("Volume:", volume);
console.log("Author:", author);
console.log("Year:", year);*/

//Part 2 - Function destructuring

//const dbz: string[] = ["Goku", "Vegeta", "Trunks"];
//console.error("Personaje 3:", dbz[3] || "No hay personaje");
//const trunks = dbz[3] || "No hay personaje";

const [,,trunks = 'Not found']: string[] = ["Goku", "Vegeta"];
console.log("Personaje 3:", trunks);


export {};