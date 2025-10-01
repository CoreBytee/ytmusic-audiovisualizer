// analyser.smoothingTimeConstant = 0.8;
// analyser.fftSize = 256 * 2;

import { waitForTheElement } from "wait-for-the-element";

// const data = new Uint8Array(analyser.frequencyBinCount);
// const ctx = canvas.getContext('2d')!;

// function draw() {
//     requestAnimationFrame(draw);

//     analyser.getByteFrequencyData(data);

//     canvas.height = window.innerHeight;
//     canvas.width = window.innerWidth;

//     ctx.clearRect(0, 0, canvas.width, canvas.height);

//     const barWidth = (canvas.width / data.length) * 2.5;
//     let x = 0;

//     for (let i = 0; i < data.length; i++) {
//         const bar = data[i];
//         const height = bar / 255 * canvas.height;
//         console.log(height)
//         ctx.fillStyle = `hsl(${bar},100%,50%)`;
//         ctx.fillRect(x, canvas.height, barWidth, -(height));
//         x += barWidth;
//     }

// }

// draw()

async function main() {
    const player = document.getElementById("player")!
    const canvas = document.createElement('canvas')!
    const ctx = canvas.getContext('2d')!;
    player.appendChild(canvas);
    console.log(player)

    Object.assign(canvas.style, {
        width: "100%",
        height: "100%",
        zIndex: 9999,
        position: "absolute",
        top: 0,
        left: 0
    });

    const audio = await waitForTheElement("audio, video") as HTMLMediaElement

    console.log(audio)

    const context = new AudioContext()
    const source = context.createMediaElementSource(audio);
    const analyser = context.createAnalyser();
    source.connect(analyser);
    analyser.connect(context.destination);

    analyser.smoothingTimeConstant = 0.8;
    analyser.fftSize = 256;

    const data = new Uint8Array(analyser.frequencyBinCount);

    function draw() {
        requestAnimationFrame(draw);
        analyser.getByteFrequencyData(data);

        canvas.height = canvas.clientHeight;
        canvas.width = canvas.clientWidth;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const barWidth = (canvas.width / data.length);
        let x = 0;

        for (let i = 0; i < data.length; i++) {
            const bar = data[i];
            const height = bar / 255 * canvas.height / 3;
            ctx.fillStyle = `hsl(${bar},100%,50%)`;
            ctx.fillRect(x, canvas.height, barWidth, -(height));
            x += barWidth;
        }
    }

    draw()
}

main()