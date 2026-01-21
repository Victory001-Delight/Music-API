const express = require ('express')
const app = express();
const port = 5300;
const music = [
    {id:1, artistName:'Frank Edwards', songName:'Ogene Doh', genre:'Gospel', linkToSong:'https://res.cloudinary.com/dt9uv7wxr/video/upload/v1767976110/04_Ogene_Doh_umdpnl.mp3', songImage: 'https://i0.wp.com/www.ceenaija.com/wp-content/uploads/2022/01/Dunsin-Oyekan-Always-God.webp?fit=500%2C463&ssl=1'},
    {id:2, artistName:'Neeja', songName:'I_Still_Got_Joy_In_Chaos', genre:'Gospel', linkToSong:'https://res.cloudinary.com/dt9uv7wxr/video/upload/v1767974752/Neeja_-_I_Still_Got_Joy_In_Chaos_Gospelafri1.com_xeurx0.mp3', songImage: 'https://i0.wp.com/gospelsong.com.ng/wp-content/uploads/2023/06/images-8.jpeg'},
    {id:3, artistName:'Victoria Orenze', songName:'I_Get Backing', genre:'Gospel', linkToSong:'https://res.cloudinary.com/dt9uv7wxr/video/upload/v1767976129/Victoria_Orenze_-_I_Get_Backing_CeeNaija.com__xufdhn.mp3', songImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLWWjy0iVo1AKTcaRCvymcVmlCl-YjjXoXNw&s'},
    {id:4, artistName:'Victoria Orenze', songName:'Covenant Keeping God', genre:'Gospel', linkToSong:'https://res.cloudinary.com/dt9uv7wxr/video/upload/v1767976116/Victoria_Orenze_-_Covenant_Keeping_Godmp3_Castnigeria.com__1_q2oqc4.mp3', songImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLWWjy0iVo1AKTcaRCvymcVmlCl-YjjXoXNw&s'},
    {id:5, artistName:'Koseunti', songName:'Koseunti', genre:'Gospel', linkToSong:'https://res.cloudinary.com/dt9uv7wxr/video/upload/v1767976105/Koseunti_fab0g6.mp3', songImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLWWjy0iVo1AKTcaRCvymcVmlCl-YjjXoXNw&s'},
    {id:6, artistName:'Best Friends in the World', songName:'What Best friends do', genre:'Gospel', linkToSong:'https://res.cloudinary.com/dt9uv7wxr/video/upload/v1767976104/04-what-best-friends-do_247Hitz.Com_s6fdye.mp3', songImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLWWjy0iVo1AKTcaRCvymcVmlCl-YjjXoXNw&s'},
    {id:7, artistName:'Neon Adejo', songName:'Eze Ebube', genre:'Gospel', linkToSong:'https://res.cloudinary.com/dt9uv7wxr/video/upload/v1767976100/Neon-Adejo_Eze-Ebube_iylqnn.mp3', songImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLWWjy0iVo1AKTcaRCvymcVmlCl-YjjXoXNw&s'},
    {id:8, artistName:'Choir', songName:'In Christ Alone', genre:'Hymn', linkToSong:'https://res.cloudinary.com/dt9uv7wxr/video/upload/v1767976094/A_In_Christ_Alone_qookqg.mp3', songImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLWWjy0iVo1AKTcaRCvymcVmlCl-YjjXoXNw&s'},
]

app.get('/', (req, res) => {
    res.send(music)
});

app.listen(port, () => {
    console.log(`app is listening on ${port}`);
});