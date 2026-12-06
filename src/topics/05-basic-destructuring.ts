
interface AudioPlayer {
    audioVolume: number;
    songDuration: number;
    song: string;
    details: Details;
}

interface Details {
    author: string;
    year: number;
}

const audioPlayer: AudioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: "Mess",
    details: {
        author: 'Ed Sheeran',
        year: 2015
    }
}


const song = 'New Song';

// Destructuring objects, renoming the song property to anotherSong, and songDuration to duration
const { song: anotherSong, songDuration: duration, details: { author } } = audioPlayer;
//const { author } = details;

// console.log('Song: ', anotherSong );
// console.log('Duration: ', duration );
// console.log('Author: ', audioPlayer.details.author );
// console.log('Author: ', author );


// Destructuring arrays, trunks no esta definido, por lo que se le asigna un valor por defecto
const [, , trunks = 'Not found']: string[] = ['Goku', 'Vegeta'];


console.error('Personaje 3:', trunks);






export { };