const tracks = [
    {
        "title": "Emotional High",
        "artist": "BNXN & Sarz",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f9/5c/ea/f95cea65-9a6d-3435-a2aa-e58903f77cec/mzaf_2772854303178518428.plus.aac.p.m4a",
        "link": "https://music.apple.com/us/album/emotional-high/1895423589?i=6763661474&uo=4"
    },
    {
        "title": "Time (feat. Deborah Prest)",
        "artist": "Brymo",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/c4/a2/b8/c4a2b8a8-e459-2c97-0c97-6d3981bc93d2/mzaf_4421813891971391574.plus.aac.p.m4a",
        "link": "https://music.apple.com/us/album/time-feat-deborah-prest/1538271062?i=1538271488&uo=4"
    },
    {
        "title": "Hustle",
        "artist": "Pheelz",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/81/d2/f6/81d2f63b-fe40-f77e-e7db-96104795b52f/mzaf_9985325971957948246.plus.aac.p.m4a",
        "link": "https://music.apple.com/us/album/hustle/1048366357?i=1048366371&uo=4"
    },
    {
        "title": "Blessings (Remix)",
        "artist": "Fridayy & Asake",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/67/c3/aa/67c3aa45-f5d0-c013-dbfd-96eabfcc6023/mzaf_12720751968718023409.plus.aac.p.m4a",
        "link": "https://music.apple.com/us/album/blessings-remix/1658655455?i=1658655593&uo=4"
    },
    {
        "title": "Happy",
        "artist": "Pharrell Williams",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bf/cd/7c/bfcd7c4b-b11c-b375-f6a3-63c860b07132/mzaf_11249934828225316946.plus.aac.p.m4a",
        "link": "https://music.apple.com/us/album/happy/652254891?i=652255046&uo=4"
    },
    {
        "title": "Adua (Remix)",
        "artist": "Liya & Simi",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/8e/24/a1/8e24a1d1-4c99-4521-49ab-f1e1cef8b62a/mzaf_3139605046764398660.plus.aac.p.m4a",
        "link": "https://music.apple.com/us/album/adua-remix/1616889387?i=1616889389&uo=4"
    },
    {
        "title": "If You Like",
        "artist": "BNXN",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fe/50/58/fe505819-2376-b5d7-3934-63df342d2449/mzaf_4566345465910510091.plus.aac.p.m4a",
        "link": "https://music.apple.com/us/album/if-you-like/6794221106?i=6794221509&uo=4"
    }
];

const audio = document.querySelector("#track-audio");
const play = document.querySelector("#track-play");
const title = document.querySelector("#track-title");
const artist = document.querySelector("#track-artist");
const storeLink = document.querySelector("#track-store");
const progress = document.querySelector("#track-progress");
const error = document.querySelector("#track-error");
const fallback = document.querySelector(".music-fallback");
const previewFrame = fallback.querySelector("iframe");
const popout = document.querySelector("#track-popout");
const initialTrack = Number(new URLSearchParams(location.search).get("track"));
let index = Number.isInteger(initialTrack) && initialTrack >= 0 && initialTrack < tracks.length ? initialTrack : 0;

popout?.addEventListener("click", () => {
    audio.pause();
    fallback.open = false;
});

function showPreviewFallback() {
    error.textContent = "The audio preview couldn’t load. Try the Apple Music player below.";
    error.hidden = false;
    fallback.hidden = false;
}

fallback.addEventListener("toggle", () => {
    if (!fallback.open) {
        previewFrame.removeAttribute("src");
        return;
    }
    const link = new URL(tracks[index].link);
    const id = link.searchParams.get("i") || link.pathname.split("/").pop();
    previewFrame.src = `https://embed.music.apple.com/us/song/${id}`;
});

async function playPreview() {
    error.hidden = true;
    const source = audio.src;
    try {
        await audio.play();
    } catch (reason) {
        if (reason.name === "AbortError" || audio.src !== source) return;
        showPreviewFallback();
    }
}

function selectTrack(step) {
    const keepPlaying = !audio.paused && !audio.ended;
    index = (index + step + tracks.length) % tracks.length;
    const track = tracks[index];
    audio.src = track.preview;
    title.textContent = track.title;
    artist.textContent = track.artist;
    storeLink.href = track.link;
    if (popout) popout.href = `listen.html?track=${index}`;
    progress.value = 0;
    error.hidden = true;
    fallback.open = false;
    fallback.hidden = true;
    previewFrame.removeAttribute("src");
    if (keepPlaying) playPreview();
}

function togglePlaybackIcon() {
    const playing = !audio.paused && !audio.ended;
    const label = playing ? "Pause preview" : "Play preview";
    play.setAttribute("aria-label", label);
    play.title = label;
    play.querySelector(".player-play-icon").hidden = playing;
    play.querySelector(".player-pause-icon").hidden = !playing;
}

document.querySelector("#track-back").addEventListener("click", () => selectTrack(-1));
document.querySelector("#track-next").addEventListener("click", () => selectTrack(1));
play.addEventListener("click", () => {
    if (audio.paused) playPreview();
    else audio.pause();
});
for (const event of ["play", "pause", "ended", "emptied"]) {
    audio.addEventListener(event, togglePlaybackIcon);
}
audio.addEventListener("timeupdate", () => {
    progress.value = Number.isFinite(audio.duration) && audio.duration > 0
        ? audio.currentTime / audio.duration : 0;
});
selectTrack(0);
audio.addEventListener("error", showPreviewFallback);
for (const button of document.querySelectorAll(".transport button")) button.disabled = false;
