// Shared by the live player, sandboxed previews and standalone downloads.
const giftCSS = giftArtCSS + keepsakeCSS + String.raw`
/* Foundation */
* {
  box-sizing: border-box;
}
:root {
  color-scheme: dark;
  --cream: #fff2d9;
  --ink: #30232c;
  --display: cormorant-garamond, Georgia, serif;
  --ui: dm-sans, system-ui, sans-serif;
}
[hidden] {
  display: none !important;
}
html {
  background: #0a1c36;
}
body {
  margin: 0;
  color: var(--cream);
  text-align: center;
  font: 500 16px/1.45 var(--ui);
  overflow-x: hidden;
}
main {
  isolation: isolate;
  overflow: clip;
}
p,
h1,
h2,
figure {
  margin: 0;
}
button,
input,
summary,
textarea {
  font: inherit;
  color: inherit;
}
button,
summary {
  touch-action: manipulation;
  cursor: pointer;
}
button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 46px;
  max-width: 100%;
  border: 1px solid #fff1cf73;
  border-radius: 60px;
  background: #101d34b8;
  color: var(--cream);
  padding: 11px 22px;
  font-size: 15px;
  font-weight: 500;
  transition:
    transform 0.2s,
    background-color 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}
button:disabled {
  cursor: default;
}
:focus-visible {
  outline: 3px solid var(--gold);
  outline-offset: 5px;
}
h1:focus {
  outline: none;
}
@media (hover: hover) {
  button:enabled:hover,
  summary:hover {
    transform: translateY(-2px);
    border-color: var(--cream);
  }
}
button:enabled:active,
summary:active {
  transform: scale(0.96);
}
.icon {
  flex: none;
  width: 21px;
  height: 21px;
}
.icon.star {
  fill: currentColor;
  stroke-width: 0.65;
}
.sky,
.sky > img,
.sky > svg,
.fireflies,
.sky:after {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
.sky {
  z-index: -1;
  background-color: #10192f;
}
.sky.lake {
  background-image: var(--lake);
  background-size: 100% 100%;
  background-position: center;
}
.sky.art:after,
.sky.lake:after {
  content: "";
  background: radial-gradient(ellipse at center, #080b20a3, #13132757 85%);
}
.sky.lake:after {
  background: #050e23;
  opacity: 0;
  transition: opacity 0.6s;
}
main:has(section:not(.cover)) .lake:after {
  opacity: 0.28;
}
@media (max-aspect-ratio: 4/5) {
  .sky.lake {
    background-image: var(--portrait);
  }
}
@media (min-aspect-ratio: 4/5) and (max-aspect-ratio: 13/10) {
  .sky.lake {
    background-size: 130% 100%;
    background-position: 59% center;
  }
}
@media (min-aspect-ratio: 11/5) {
  .sky.lake {
    background-size: cover;
    background-position: center 72%;
  }
}
.fireflies i {
  position: absolute;
  color: #ffdb97;
  animation: twinkle 5.7s infinite ease-in-out;
  opacity: 0;
  filter: drop-shadow(0 0 4px #ffc965);
}
.fireflies svg {
  width: 9px;
  height: 9px;
}
.fireflies i:nth-child(3n) svg {
  width: 15px;
  height: 15px;
}
@keyframes twinkle {
  0%,
  70%,
  100% {
    opacity: 0;
    transform: scale(0.4);
  }
  35% {
    opacity: 0.85;
    transform: scale(1.15);
  }
}
header {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  padding: max(env(safe-area-inset-top), clamp(18px, 3.5vh, 36px))
    clamp(20px, 4.3vw, 76px) 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 3;
}
.wordmark {
  font: italic 500 38px/1 var(--display);
  letter-spacing: -0.06em;
  color: #fff5df;
  text-shadow: 0 2px 6px #0c1634;
}
.wordmark span {
  color: var(--accent);
}
.tools,
.nav,
footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}
.circle {
  padding: 0;
  width: 46px;
  height: 46px;
  flex: none;
  border-color: #fff2d960;
  background: #0a173d47;
  backdrop-filter: blur(10px);
}
.circle .icon {
  width: 20px;
  height: 20px;
}
#pages {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100svh;
}
section {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 88px 24px 28px;
  gap: clamp(22px, 4.2vh, 42px);
  overflow-wrap: anywhere;
}
section.cover {
  padding-top: 82px;
  padding-bottom: 42px;
}
.scene {
  width: min(100%, 690px);
  animation: arrive calc(var(--speed) * 0.62) cubic-bezier(0.2, 0.8, 0.2, 1)
    both;
}
.story {
  margin: auto;
  text-shadow: 0 2px 14px #051026ad;
  max-width: 100%;
}
h1 {
  font: 500 clamp(40px, 4.7vw, 68px)/1.06 var(--display);
  letter-spacing: -0.034em;
  margin: 0 auto clamp(18px, 3.5vh, 34px);
  text-wrap: balance;
}
.cover h1,
.locked h1 {
  font-size: clamp(70px, min(8.6vw, 13.3vh), 126px);
  line-height: 1;
  margin: 0 auto 10px;
  letter-spacing: -0.042em;
  color: #fff3dc;
}
h1 em {
  font-weight: 500;
  color: #ffe1ab;
}
#note,
.stack p,
.locked p {
  white-space: pre-line;
  text-wrap: pretty;
  font: 400 clamp(18px, 1.65vw, 23px)/1.64 var(--reading);
  max-width: 42ch;
  margin: 22px auto 0;
}
.hand #note,
.hand .stack p {
  font-size: clamp(24px, 2.8vw, 30px);
}
#note:empty {
  display: none;
}
.cover #note {
  font: 500 clamp(22px, 2.15vw, 30px)/1.3 var(--display);
  letter-spacing: 0.005em;
  margin: 0 auto;
  color: #fff0d6;
  text-wrap: balance;
}
.nav {
  animation: arrive calc(var(--speed) * 0.65) both;
  max-width: 100%;
}
#next {
  background: var(--cream);
  color: #222336;
  min-height: 55px;
  font-size: 16px;
  font-weight: 600;
  padding: 14px 28px;
  border: 1px solid #fffcf4;
  gap: 18px;
  box-shadow:
    0 6px 20px #09162d54,
    0 0 32px #ffc99b22;
}
#next .icon {
  transition: transform 0.3s;
}
@media (hover: hover) {
  #next:hover {
    background: white;
    box-shadow:
      0 6px 20px #040b2052,
      0 0 34px #ffd38b55;
  }
  #next:hover .next {
    transform: translateX(4px);
  }
}
#prev {
  width: 53px;
  height: 53px;
  background: #0a173d70;
}
footer {
  gap: 13px;
  min-height: 32px;
  padding-bottom: max(26px, env(safe-area-inset-bottom), 4.8svh);
  font-size: 14px;
  letter-spacing: 0.14em;
  text-shadow: 0 1px 4px #090a25;
}
footer span {
  width: 6px;
  height: 6px;
  background: #ffefd177;
  border-radius: 50%;
  box-shadow: 0 1px 4px #090a2577;
}
footer .past {
  background: #ffefd1;
}
footer .here {
  display: grid;
  place-content: center;
  width: 16px;
  height: 16px;
  color: #ffe0a1;
  background: none;
  box-shadow: none;
  filter: drop-shadow(0 0 6px #ffcd74);
}
footer .icon {
  width: 20px;
  height: 20px;
}
#feedback:not(:empty) {
  position: fixed;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 22px;
  color: var(--cream);
  background: #081629;
  border: 1px solid #ffe5af66;
  border-radius: 18px;
  min-width: min(90%, 340px);
  font-size: 15px;
  z-index: 8;
}

/* A sealed letter, hinged at the upper fold */
.keepsake,
.disk,
.book {
  margin: clamp(32px, 5.4vh, 68px) auto 8px;
  position: relative;
  cursor: pointer;
}
.keepsake {
  width: min(73vw, clamp(295px, 43vh, 410px));
  perspective: 1100px;
  isolation: isolate;
  --fold: polygon(2% 3%, 98% 3%, 98% 6%, 94% 14%, 50% 69%, 6% 14%, 2% 6%);
}
.mailbox {
  width: 100%;
  aspect-ratio: 1610/977;
  position: relative;
  transform: rotate(-5deg);
  transition: transform 0.52s cubic-bezier(0.22, 0.8, 0.27, 1);
  filter: drop-shadow(0 24px 24px #02091b70) drop-shadow(0 0 20px #ffd29017);
}
@media (hover: hover) {
  .keepsake:hover .mailbox {
    transform: translateY(-6px) rotate(-2deg) scale(1.035);
  }
}
.mailbox > div {
  position: absolute;
  inset: 0;
}
.lining {
  background: #c0986e;
  clip-path: polygon(3% 5%, 97% 5%, 97% 85%, 3% 85%);
}
.mailbox .paper {
  inset: 8% 7% 15%;
  background: #fff7e3;
  border-radius: 4px;
  box-shadow:
    inset 0 0 0 7px #fff7e3,
    inset 0 0 0 8px #d9ad78;
  display: grid;
  place-items: center;
  color: #a33c3d;
}
.pocket,
.flap,
.seal {
  background: var(--letter) center/100% 100% no-repeat;
}
.pocket {
  clip-path: polygon(
    0 0,
    2% 0,
    2% 5%,
    6% 13%,
    50% 67%,
    94% 13%,
    98% 5%,
    98% 0,
    100% 0,
    100% 100%,
    0 100%
  );
}
.flap {
  clip-path: var(--fold);
  transform-origin: 50% 4%;
}
.seal {
  clip-path: ellipse(10.2% 16.7% at 49.8% 57.7%);
}
.mailbox:after {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--letter) center/100% 100% no-repeat;
}
.keepsake > .icon {
  position: absolute;
  pointer-events: none;
  color: #ffdc93;
  width: 32px;
  height: 32px;
  filter: drop-shadow(0 0 6px #ffc56599);
  animation: pulse 3.6s ease-in-out infinite;
}
.keepsake > .icon:nth-child(2) {
  top: 22%;
  left: -12%;
}
.keepsake > .icon:nth-child(3) {
  top: 14%;
  left: -6%;
  width: 14px;
  animation-delay: -1s;
}
.keepsake > .icon:nth-child(4) {
  bottom: 26%;
  right: -12%;
  animation-delay: -1.8s;
}
.keepsake > .icon:nth-child(5) {
  bottom: 17%;
  right: -6%;
  width: 14px;
  animation-delay: -2.7s;
}
@keyframes pulse {
  50% {
    opacity: 0.55;
    transform: scale(0.65);
  }
}
.opening .mailbox {
  transform: translateY(12%) rotate(0);
}
.opening .mailbox:after {
  display: none;
}
.opening .seal {
  animation: breakSeal calc(0.28 * var(--speed)) both;
}
.opening .flap {
  animation: unfold calc(0.47 * var(--speed)) calc(0.17 * var(--speed)) both;
}
.opening .paper {
  animation: rise calc(0.5 * var(--speed)) calc(0.45 * var(--speed)) forwards;
}
.opening .pocket {
  z-index: 2;
}
.opening .seal {
  z-index: 4;
}
.opening .paper {
  z-index: 1;
}
.opening .flap {
  z-index: 3;
}
.opening .nav,
.opening h1,
.opening #note,
.opening .keepsake > .icon,
.leaving {
  animation: leave calc(0.2 * var(--speed)) both;
}
.opening .scene {
  animation: leave calc(0.29 * var(--speed)) calc(0.7 * var(--speed)) forwards;
}
@keyframes unfold {
  0% {
    transform: perspective(700px) rotateX(0);
  }
  49% {
    z-index: 3;
  }
  50%,
  100% {
    z-index: 0;
    filter: sepia(0.5) brightness(0.8);
  }
  100% {
    transform: perspective(700px) rotateX(178deg);
  }
}
@keyframes rise {
  to {
    transform: translateY(-84%) rotate(3deg);
  }
}
@keyframes breakSeal {
  to {
    transform: translateY(12%) scale(1.28);
    opacity: 0;
  }
}
@keyframes leave {
  to {
    opacity: 0;
    transform: translateY(-12px);
  }
}
@keyframes arrive {
  from {
    opacity: 0;
    transform: translateY(17px);
  }
}
@keyframes lift {
  from {
    opacity: 0;
    translate: 0 10px;
  }
}
.disk,
.book {
  width: min(52vw, 32vh, 260px);
  aspect-ratio: 1;
}
.disk {
  background: repeating-radial-gradient(
    #181422,
    #181422 3px,
    #3d3140 4px,
    #181422 6px
  );
  border-radius: 50%;
  display: grid;
  place-items: center;
  border: 2px solid #302431;
  box-shadow: 5px 16px 35px #14091b66;
}
.disk:after {
  content: "";
  width: 36%;
  aspect-ratio: 1;
  background: radial-gradient(
    #191526 0 6%,
    var(--accent) 7% 52%,
    #501b2f 53% 54%,
    var(--accent) 55%
  );
  border-radius: 50%;
}
.opening .disk {
  animation: playDisk var(--speed) ease both;
}
@keyframes playDisk {
  to {
    transform: rotate(260deg);
  }
}
.book {
  width: min(43vw, 25vh, 190px);
  aspect-ratio: 0.74;
  transform: rotate(-7deg);
  background: #7d3434;
  box-shadow:
    5px 5px 0 #f9e9c8,
    7px 8px 0 #532227,
    6px 18px 22px #13081666;
}
.book div {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: var(--gold);
  font: 70px Georgia;
  background: #7d3434;
  border-left: 9px solid #5a2031;
  outline: 3px double #dcb270;
  outline-offset: -14px;
  transform-origin: 0 50%;
  transition: transform calc(0.75 * var(--speed));
}
.opening .book div {
  transform: perspective(620px) rotateY(-140deg);
}
.opening .book {
  background: #f8e6bf;
}
/* Stationery and handwriting */
.writing .story,
.stack > div,
.foil {
  background-color: #fff3dd;
  background-image:
    radial-gradient(ellipse at 40% 30%, #fffdf3b0, transparent 77%),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.76' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect opacity='.07' width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  color: var(--ink);
  text-shadow: none;
  box-shadow:
    0 26px 54px #030d2452,
    0 3px 7px #030d242e;
}
.writing .story {
  max-width: 624px;
  border-radius: 5px;
  padding: clamp(35px, 5vh, 63px) clamp(29px, 5vw, 78px)
    clamp(42px, 6.5vh, 70px);
  outline: 1px solid #ab773769;
  outline-offset: -13px;
  position: relative;
}
.writing .story:after {
  content: "";
  position: absolute;
  inset: 17px;
  pointer-events: none;
  border: 1px solid #ba904036;
}
.writing h1 {
  font-size: clamp(36px, 4vw, 56px);
  margin-bottom: 20px;
  line-height: 1.06;
}
.writing #note {
  font-size: clamp(18px, 1.65vw, 22px);
  line-height: 1.7;
  margin-top: 18px;
  color: #4b3533;
}
.letter #note {
  text-align: start;
}
.hand .writing #note {
  font-size: clamp(22px, 2vw, 30px);
  line-height: 1.45;
}
.ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 22px;
  color: var(--gold);
}
.ornament:before,
.ornament:after {
  content: "";
  width: 64px;
  height: 1px;
  background: linear-gradient(to right, transparent, currentColor);
}
.ornament:after {
  transform: scaleX(-1);
}
.writing .ornament,
.paper .ornament {
  color: #af7c44;
}
.ornament .heart {
  fill: #aa3f44;
  color: #aa3f44;
  width: 18px;
  height: 18px;
}
.signature {
  margin: 21px auto 0;
  font:
    500 clamp(36px, 3.5vw, 50px)/1.1 caveat,
    cursive;
}
.writing .signature {
  color: #9c3441;
}
.photo {
  display: block;
  margin: 24px auto;
  max-width: 92%;
  max-height: 40svh;
  object-fit: contain;
  border: 8px solid #fffdf2;
  border-bottom-width: 22px;
  transform: rotate(-2.5deg);
  box-shadow: 0 12px 24px #26151838;
}
article,
video,
audio {
  max-width: 100%;
}
#clock,
#countdown {
  font: 500 clamp(26px, 4vw, 48px)/1.3 var(--display);
  color: var(--gold);
  margin: 24px auto;
  font-variant-numeric: tabular-nums;
}
.revealed {
  animation: lift 0.55s both;
}
.spark {
  position: fixed;
  top: -35px;
  z-index: 3;
  pointer-events: none;
  color: var(--accent);
  animation: shower 2.5s linear both;
}
.spark:nth-child(even) {
  color: var(--gold);
}
.spark:nth-child(3n) svg {
  width: 13px;
  height: 13px;
}
@keyframes shower {
  from {
    transform: translate(0, -30px) rotate(-20deg);
  }
  to {
    opacity: 0.05;
    transform: translate(var(--drift), 105vh) rotate(160deg);
  }
}

/* Things to play with */
#cake {
  display: inline-flex;
  flex-direction: column;
  gap: 12px;
  padding: 0;
  border: 0;
  background: none;
}
#cake span,
#skip,
.score,
#hint {
  font: 500 16px/1.4 var(--ui);
  color: var(--cream);
  text-shadow: 0 1px 6px #07152c;
}
#cake span,
#skip {
  padding: 9px 15px;
  background: #0b183070;
  border: 1px solid #ffe6c45c;
  border-radius: 36px;
}
.deck {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(8px, 1.3vw, 15px);
  width: min(100%, 450px);
  margin: 26px auto;
}
.deck button {
  padding: 5px;
  aspect-ratio: 4/5;
  overflow-wrap: anywhere;
  position: relative;
  box-shadow: 0 8px 20px #02081948;
  border: 1px solid #ebab6a;
  border-radius: 10px;
  background: radial-gradient(#41536e, #152d51);
  outline-offset: -6px;
  outline: 1px solid #ffdb9488;
  color: #ffe0a1;
  font: 500 clamp(23px, 3vw, 35px) Georgia;
  transition: transform 0.35s;
}
.deck button:focus-visible {
  outline-width: 3px;
  outline-offset: 2px;
  outline-color: var(--gold);
}
.deck button:before,
.deck button:after {
  content: "✦";
  font-size: 10px;
  position: absolute;
  left: 10px;
  top: 9px;
}
.deck button:after {
  inset: auto 10px 9px auto;
}
.deck .up {
  background: #fff1d7;
  color: #492130;
  outline-color: #b08756;
}
.deck .up:disabled {
  background: #ffe1b2;
  border-color: #fff4d7;
}
.deck:not(:has(button:nth-child(7))) {
  max-width: 345px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.deck:not(:has(button:nth-child(5))) {
  max-width: 230px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.score,
#hint {
  margin-top: 20px;
}
.foil {
  position: relative;
  border-radius: 9px;
  min-height: 180px;
  display: grid;
  place-items: center;
  margin: 28px auto;
  max-width: 460px;
  overflow: hidden;
  padding: 26px;
}
.foil #note {
  margin: 0;
  text-wrap: balance;
}
.foil canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: crosshair;
}
.spinner {
  width: min(58vw, 220px);
  aspect-ratio: 1;
  border-radius: 50%;
}
.stack > div {
  max-width: 410px;
  animation: lift 0.42s both;
  margin: 24px auto 32px;
  padding: 28px;
  transform: rotate(-2deg);
  outline: 1px solid #c6985d8c;
  outline-offset: -8px;
}
.stack small {
  font: 500 15px var(--ui);
  color: #864c34;
}
.stack p {
  margin: 6px 0;
  font:
    500 clamp(24px, 2.9vw, 32px)/1.25 caveat,
    cursive;
}
.spinner {
  margin: 20px auto;
  position: relative;
  transition: transform 1.1s cubic-bezier(0.14, 0.72, 0.1, 1);
}

.timeline {
  border-left: 1px solid;
  margin: 16px;
  text-align: left;
}
.timeline div {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 0;
  font-size: 20px;
}
.timeline b {
  font: italic 24px Georgia;
  background: #ffe7cd;
  color: #492238;
  border-radius: 50%;
  padding: 10px;
  margin-left: -21px;
}
.board {
  position: relative;
  display: flex;
  max-width: 630px;
  margin: 15px auto 30px;
  align-items: center;
  justify-content: center;
}
.board figure {
  margin: 0 -2%;
  width: 38%;
  padding: 2%;
  background: ivory;
  transform: rotate(-9deg);
  box-shadow: 0 9px 18px #10082166;
}
.board figure:nth-child(2) {
  transform: rotate(4deg) translateY(7%);
}
.board figure:nth-child(3) {
  transform: rotate(12deg);
}
.board figure:hover {
  z-index: 3;
  transform: scale(1.22);
}
.board figcaption {
  font: italic clamp(12px, 2vw, 20px) Georgia;
  color: #402535;
  text-shadow: none;
  overflow-wrap: anywhere;
}
.scene .board img,
.scene .compare img {
  margin: 0;
  transform: none;
  border: 0;
  max-height: none;
  max-width: 100%;
  width: 100%;
  aspect-ratio: 4/5;
  box-shadow: none;
  object-fit: cover;
}
.decal {
  position: absolute;
  font-size: 42px;
  transform: translate(-50%, -50%);
  pointer-events: none;
  color: #ca3353;
  text-shadow: 0 0 4px ivory;
}
div.compare {
  position: relative;
  aspect-ratio: 4/3;
  max-width: 480px;
  margin: auto;
}
.scene .compare img {
  position: absolute;
  inset: 0;
  height: 100%;
}
.compare img + img {
  clip-path: inset(0 calc(100% - var(--split, 50%)) 0 0);
}
.compare + label {
  display: block;
  padding: 18px 0;
}
.compare + label input {
  accent-color: var(--accent);
  width: 55%;
}
video {
  width: 100%;
  max-height: 55vh;
}

.map {
  background: #122740;
  border: 1px solid #ffd6b338;
  border-radius: 24px;
  color: #ffe9d7;
  overflow: hidden;
  padding: 16px 0;
  text-shadow: none;
}
.map canvas {
  display: block;
  width: 100%;
  touch-action: none;
  cursor: grab;
}
.map .cities {
  font: italic clamp(16px, 2vw, 24px) Georgia;
  padding: 0 14px;
}
.cities span {
  color: #ffb9ab;
  margin: 0 6px;
}
.map small {
  font-size: 11px;
  letter-spacing: 0.08em;
  display: block;
  margin: 12px 0 0;
}
.map button,
.controlBar button,
.response button {
  padding: 10px 15px;
  margin: 2px;
  font-size: 14px;
}
.map .controls,
.controlBar {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
}
.stillFrame {
  overflow: hidden;
  border-radius: 18px;
  background: #201229;
  position: relative;
  margin: auto auto 12px;
  max-width: 610px;
  aspect-ratio: 1.6;
}
.scene .stillFrame img,
.stillFrame svg {
  width: 100%;
  height: 100%;
  object-fit: contain;
  margin: 0;
  max-height: none;
  max-width: 100%;
  border: 0;
  transform: none;
}
.stillFrame div {
  width: 100%;
  height: 100%;
  animation: lift 0.55s both;
}
.stillFrame p {
  position: absolute;
  inset: auto 0 0;
  background: linear-gradient(transparent, #13091ded);
  color: white;
  margin: 0;
  padding: 35px 12px 15px;
  font: italic clamp(17px, 2.4vw, 27px) Georgia;
  max-height: 100%;
  overflow: auto;
}
.cinema small {
  display: block;
  margin-top: 10px;
}
.map {
  max-width: min(100%, 58vh);
  margin: auto;
  border-radius: 14px;
  box-shadow: 0 12px 28px #07142544;
}
.map button,
.controlBar button {
  font-size: 16px;
  min-width: 46px;
}
.map button {
  background: #0a1d33;
}
.map .cities {
  font: 500 clamp(22px, 2vw, 28px) var(--display);
}
.map small {
  color: #e2d7c8;
  letter-spacing: 0.01em;
}
#units {
  min-width: 137px;
  font-variant-numeric: tabular-nums;
}
.distance #note {
  font-size: clamp(17px, 1.6vw, 21px);
  line-height: 1.5;
  max-width: 49ch;
}
.stillFrame {
  max-width: min(100%, 68vh);
  border: 7px solid #fff1d6;
  border-radius: 4px;
  background: #0d1b32;
  box-shadow: 0 15px 28px #07142466;
  margin-bottom: 22px;
}
.stillFrame p {
  width: 100%;
  font-size: clamp(16px, 2vw, 22px);
}
.controlBar button:first-child,
.controlBar button:last-child {
  font: 26px/0.85 Georgia;
}
.cinema small {
  color: #ffe6b7;
  letter-spacing: 0.12em;
}
.response {
  margin: 25px auto 0;
  max-width: 460px;
}
.response summary {
  list-style: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  cursor: pointer;
  padding: 10px 20px;
  min-height: 46px;
  border-radius: 26px;
  background: #57182e;
  color: #fff4df;
  transition: transform 0.2s;
}
.response summary::-webkit-details-marker {
  display: none;
}
.response summary:after {
  content: "♡";
  font: 20px/1 Georgia;
}
.response[open] summary:after {
  content: "−";
}
.response p {
  margin: 12px 0;
  font: 500 14px/1.5 var(--ui);
}
.response p:empty {
  display: none;
}
.response textarea {
  background: #ffffff99;
  color: #382128;
  border: 1px solid #8b674e80;
  border-radius: 10px;
  width: 100%;
  padding: 12px 15px;
  font: 500 16px/1.45 var(--ui);
  display: block;
  margin: 12px 0;
  min-height: 105px;
  resize: vertical;
}
.writing :focus-visible:not(h1) {
  outline-color: #841837;
}
.response button {
  background: #f5deca;
  color: #411c27;
  border-color: #a8535444;
  margin: 3px auto;
  padding: 10px 15px;
  font-size: 14px;
}
.response > button {
  background: #57182e;
  color: #fff4df;
}
.response > button.copy {
  background: #1d324b;
}
section:not(.writing) .response button {
  border: 1px solid #fff6;
}
@media (max-width: 640px) {
  header {
    padding: max(env(safe-area-inset-top), 15px) 16px 0;
  }
  .wordmark {
    font-size: 31px;
  }
  .circle {
    width: 44px;
    height: 44px;
  }
  #expand {
    background: none;
    border: none;
    backdrop-filter: none;
  }
  .tools {
    gap: 6px;
  }
  section {
    padding: 76px 18px 24px;
    gap: 27px;
  }
  section.cover {
    padding: 94px 18px 44px;
    gap: 32px;
  }
  .cover h1 {
    font-size: clamp(58px, 18.3vw, 88px);
  }
  .cover #note {
    font-size: clamp(21px, 5.85vw, 26px);
  }
  .keepsake {
    margin-bottom: 4px;
  }
  .keepsake > .icon {
    width: 24px;
    height: 24px;
  }
  .keepsake > .icon:nth-child(3),
  .keepsake > .icon:nth-child(5) {
    width: 12px;
  }
  h1 {
    font-size: clamp(38px, 10.5vw, 50px);
    margin-bottom: 22px;
  }
  .writing .story {
    padding: 36px 30px 42px;
    outline-offset: -9px;
  }
  .writing .story:after {
    inset: 12px;
  }
  .writing #note {
    line-height: 1.57;
  }
  #next {
    font-size: 15px;
    min-height: 52px;
    padding: 12px 24px;
    gap: 15px;
  }
  #prev {
    width: 50px;
    height: 50px;
  }
  .map {
    padding: 12px 0;
  }
  .map small {
    margin-top: 8px;
  }
  .distance h1 {
    font-size: clamp(34px, 9.5vw, 46px);
  }
  .deck {
    max-width: 360px;
  }
  .deck button {
    border-radius: 8px;
  }
  .deck button:before,
  .deck button:after {
    font-size: 8px;
  }
  .stillFrame {
    border-width: 5px;
  }
  .ornament {
    margin-bottom: 16px;
  }
  .foil {
    padding: 20px;
  }
  footer {
    gap: 10px;
  }
}
@media (max-height: 720px) {
  section {
    padding-top: 72px;
    gap: 21px;
  }
  section.cover {
    padding-top: 84px;
    padding-bottom: 22px;
    gap: 25px;
  }
  header {
    padding-top: 12px;
  }
  .cover h1 {
    font-size: clamp(52px, min(18vw, 11vh), 82px);
  }
  .cover #note {
    font-size: clamp(20px, 3.5vh, 24px);
  }
  .keepsake {
    margin-top: 30px;
    width: min(70vw, 44vh, 310px);
  }
  .map {
    max-width: min(100%, 380px);
  }
  .deck {
    max-width: 350px;
  }
  .distance #note {
    font-size: 17px;
    margin-top: 16px;
  }
  .distance h1 {
    font-size: 36px;
    margin-bottom: 18px;
  }
  footer {
    padding-bottom: 22px;
  }
}
@media (max-height: 550px) and (min-aspect-ratio: 3/2) {
  section.cover {
    padding: 54px 15px 10px;
    gap: 10px;
  }
  .cover h1 {
    font-size: 48px;
    margin-bottom: 2px;
  }
  .cover #note {
    font-size: 19px;
  }
  .keepsake {
    margin: 15px auto 4px;
    width: min(41vh, 200px);
  }
  #next {
    min-height: 44px;
    padding: 10px 20px;
  }
  footer {
    padding-bottom: 12px;
  }
}
.still *,
.still *:before,
.still *:after {
  animation: none !important;
  transition: none !important;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *:before,
  *:after {
    animation: none !important;
    transition: none !important;
  }
}

.earbuds {
  display: block;
  width: min(88%, 310px);
  margin: 0 auto;
  color: #994343;
}
.memory:has(.earbuds) .ornament {
  display: none;
}
.memory:has(.earbuds) #note {
  margin-top: 8px;
}
#next.skip {
  min-height: 46px;
  padding: 10px 18px;
  background: #07152b66;
  border-color: #fff2d966;
  color: var(--cream);
  box-shadow: none;
  font-size: 15px;
  font-weight: 500;
  gap: 10px;
}
#next.skip .icon {
  width: 18px;
}
.nav:has(.skip) #prev {
  width: 46px;
  height: 46px;
}
#cake span,
#reveal,
#pick,
#wheel {
  background: var(--cream);
  border: 1px solid #fffcf4;
  color: #302332;
  text-shadow: none;
  font: 600 15px/1.5 var(--ui);
  padding: 12px 21px;
}
.map .cities {
  padding-bottom: 10px;
}
.map .controls {
  padding-top: 8px;
}
@media (max-width: 640px) {
  .letter h1 {
    font-size: clamp(31px, 8.5vw, 39px);
  }
  .map .cities {
    padding-bottom: 6px;
  }
  .map .controls {
    padding-top: 5px;
  }
}
/* The envelope is painted on both visible faces. Cover the seal's original
   footprint under its moving layer with a patch from the plain paper. */
.opening .flap:before,
.opening .pocket:before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--letter) center/100% 100% no-repeat;
  transform: translateY(-66%) scaleY(2);
  mask-image: radial-gradient(
    ellipse 15% 11.5% at 50% 87%,
    #000 72%,
    transparent
  );
}
.opening .flap:before {
  transform: translateY(32%);
  mask-image: radial-gradient(
    ellipse 15% 23% at 50% 26%,
    #000 72%,
    transparent
  );
}
.opening .flap:after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(150deg, #eed1a2, #d5a66c);
  opacity: 0;
  animation: lining calc(0.47 * var(--speed)) calc(0.17 * var(--speed)) both;
}
@keyframes lining {
  0%,
  49% {
    opacity: 0;
  }
  50%,
  100% {
    opacity: 1;
  }
}
.lining {
  background: linear-gradient(#e5bc89, #f1d1a2);
}
/* Theme details follow the sender's choice. */
.cover h1 em,
.cover .keepsake > .icon {
  color: color-mix(in srgb, var(--gold) 80%, var(--accent));
}
#next:not(.skip) {
  background: color-mix(in srgb, var(--cream) 88%, var(--accent));
}
@media (hover: hover) {
  #next:not(.skip):hover {
    background: #fff9ee;
  }
}
.s1:not(.writing):not(.cover) .scene {
  padding-block: 22px;
  border-block: 2px solid #ffe6c380;
}
.s1.cover h1 {
  letter-spacing: -0.025em;
}
.s1.writing .story {
  outline-color: #a14a39;
}
.s2.writing .story {
  border-radius: 3px 16px 16px 3px;
  box-shadow:
    inset 5px 0 #9a6742,
    inset 10px 0 #dcbc94,
    3px 3px 0 #dcb992,
    6px 6px 0 #63303b,
    0 18px 40px #1a081467;
}
.s3.writing .story {
  outline: none;
  border-radius: 110px 110px 6px 6px;
  background-color: #fff6df;
}
.s3.writing .story:after {
  border-radius: 95px 95px 4px 4px;
  border-color: #7b895a88;
}

.s3.writing .ornament svg,
.s3.writing .signature {
  color: #436840;
  fill: currentColor;
}
.s4 h1,
.s11 h1 {
  font-style: italic;
}
.s4.writing .story {
  transform: rotate(-1deg);
}
.s5.writing .story {
  outline-color: #ac3358a6;
}
.s5.writing .story:after {
  border-color: #c153434f;
}
.s6.writing .story {
  background-color: #e6eef4;
}
.s6.writing .signature,
.s6.writing .ornament svg {
  color: #476791;
  fill: currentColor;
}
.s7 h1,
.s10 h1 {
  font-weight: bold;
}
.s8.writing .story {
  border-radius: 18px;
}
.s9.writing .story {
  border-radius: 32px;
  outline: 2px dashed #b65471a3;
}
.s9.writing .story:after {
  border: none;
}
.s10 h1 {
  border-block: 3px double;
  padding: 12px 0;
}
.s10.cover h1 {
  font-size: clamp(44px, min(8.5vw, 10vh), 92px);
}
.s11.writing .story {
  background-color: #ffe9cc;
}
@media (max-height: 420px) and (min-aspect-ratio: 3/2) {
  section.cover {
    padding: 16px 16px 8px;
  }
  .cover h1 {
    font-size: 42px;
    max-width: 70vw;
  }
}

/* Illustrated gifts */
.ribbon {
  width: 7px;
  height: 12px;
  position: fixed;
  z-index: 6;
  border-radius: 2px;
  pointer-events: none;
}
.treasure {
  display: block;
  width: min(54vw, 29vh, 235px);
  margin: 8px auto 24px;
  aspect-ratio: 1;
  background: center / contain no-repeat;
  filter: drop-shadow(0 12px 14px #0811245c);
  animation: unwrap .72s cubic-bezier(.18,.96,.25,1.18) both;
}
.letters { background-image: var(--letters); }
.parcel { background-image: var(--parcel); }
.posy { background-image: var(--posy); }
.final .posy {
  width: min(42vw, 19vh, 152px);
  margin: 15px auto;
  filter: drop-shadow(0 6px 5px #79371f28);
}
.collect:not([hidden]) + .treasure { display: none; }
@keyframes unwrap {
  from { opacity: 0; transform: scale(.72) translateY(22px) rotate(-12deg); }
  80% { transform: rotate(2deg); }
}

/* The candle flames pivot at the wick and extinguish from left to right. */
.dessert {
  position: relative;
  width: min(75vw, 34vh, 312px);
  aspect-ratio: 631/602;
  margin-top: clamp(46px, 8.5vh, 84px);
  background: var(--torte) center / contain no-repeat;
  filter: drop-shadow(0 14px 18px #15102c61);
}
.dessert:before {
  content: "";
  position: absolute;
  width: 145%;
  height: 115%;
  left: -22.5%;
  bottom: 51%;
  background: radial-gradient(ellipse closest-side,#ffc36558, #ffc36513 55%,transparent);
  transition: opacity .5s;
  pointer-events: none;
}
.candle {
  --wax: #de5e61;
  position: absolute;
  width: 4.8%;
  height: 32%;
  left: calc(30.6% + 17% * var(--i));
  bottom: 69%;
  border-radius: 38% 38% 45% 45% / 4%;
  background: linear-gradient(90deg,#82292455, #ffffff70 30%,transparent 65%,#76212570),
    repeating-linear-gradient(155deg, #fff2cd 0 7%, var(--wax) 7% 14%);
  box-shadow: 0 3px 2px #753f2e66, inset 0 2px 1px #fff6bb;
}
.candle:nth-child(2) { bottom: 75%; --wax: #daa035; }
.candle:last-child { --wax: #c96b89; }
.candle:before {
  content: "";
  position: absolute;
  bottom: 98%;
  left: 43%;
  width: 15%;
  height: 10%;
  border-radius: 80%;
  background: #52282a;
}
.flame {
  position: absolute;
  height: 31%;
  width: 120%;
  bottom: 105%;
  left: -10%;
  background: radial-gradient(ellipse at 50% 78%,#fff 0 10%,#fff2aa 21%,#ffbc3f 49%,#ff8c28 76%);
  border-radius: 65% 35% 53% 47% / 76% 68% 32% 24%;
  transform-origin: 50% 100%;
  box-shadow: 0 0 7px #ffcf72,0 0 21px #ffae42,0 0 44px 8px #ff992475;
  animation: dance 1.15s ease-in-out infinite;
  animation-delay: calc(var(--i) * -.35s);
}
.smoke {
  position: absolute;
  color: #fff4db;
  opacity: 0;
  bottom: 108%;
  left: 10%;
  width: 215%;
  filter: blur(1px);
}
@keyframes dance {
  22% { transform: scale(.92,1.13) skewX(-7deg); }
  58% { transform: scale(1.04,.87) skewX(7deg); }
  75% { transform: scale(.94,1.03) skewX(1deg); }
}
.out .dessert:before { opacity: 0; }
.out .flame {
  opacity: 0;
  animation: extinguish .26s calc(.025s + var(--i) * .085s) ease-out both;
}
.out .smoke { animation: wisp 1.15s calc(.19s + var(--i) * .085s) ease-out both; }
.settled .flame, .settled .smoke { animation: none; }
#cake.out span {
  background: #0a173d80;
  color: var(--cream);
  border-color: #fff2d960;
  font-size: 14px;
  padding: 9px 18px;
}
@keyframes extinguish {
  from { opacity: 1; }
  55% { opacity: 1; transform: skewX(-43deg) scale(.75,.85); }
  to { opacity: 0; transform: skewX(-68deg) scale(.04,.23); }
}
@keyframes wisp {
  0% { opacity: 0; transform: translate(-10%,32%) scale(.35); }
  18% { opacity: .85; }
  100% { opacity: 0; transform: translate(70%,-59%) scale(1.3); }
}

/* Silk strings and etched stars */
.collect {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: auto;
}
.collect button {
  flex: none;
  position: relative;
  padding: 0;
  background: transparent;
  border: none;
}
.collect button:disabled {
  opacity: 0;
  transform: scale(1.15);
  transition: transform 95ms, opacity 90ms;
}
.bunch {
  width: min(84vw, 49vh, 442px);
  padding: clamp(42px, 8vh, 80px) 0 clamp(80px, 15vh, 150px);
}
.bunch button { width: 31.5%; aspect-ratio: .82; }
.bunch button:nth-child(2) { top: max(-8vh, -70px); }
.helium {
  --shine: #ffb2a3;
  --tint: #ed5267;
  --edge: #9f2853;
  --tilt: -10deg;
  --phase: -1s;
  display: grid;
  place-items: center;
  position: absolute;
  inset: 0;
  border-radius: 50% 50% 49% 51% / 44% 44% 56% 56%;
  background:
    radial-gradient(ellipse at 30% 19%, #fff9 0 2%,transparent 12%),
    radial-gradient(ellipse at 37% 30%,var(--shine),var(--tint) 48%,var(--edge) 79%);
  box-shadow: inset 0 0 3px #fff, inset -3px -7px 9px #fff4, inset 0 -13px 15px #5c081b41, 0 14px 15px #07031b2b;
  animation: bob 4.6s var(--phase) ease-in-out infinite;
  transform-origin: 50% 92%;
  transform: rotate(var(--tilt));
}
.bunch button:nth-child(2) .helium {
  --shine: #fff2be;
  --tint: #f2ac45;
  --edge: #c86431;
  --tilt: 2deg;
  --phase: -3s;
}
.bunch button:last-child .helium {
  --shine: #ebddff;
  --tint: #ab94e5;
  --edge: #6452ae;
  --tilt: 10deg;
  --phase: -.3s;
}
.helium:before, .helium:after {
  content: "";
  position: absolute;
}
.helium:before {
  top: 8%;
  left: 12%;
  width: 22%;
  height: 37%;
  transform: rotate(33deg);
  border-left: 6px solid #fff9;
  border-radius: 50%;
  filter: blur(1px);
}
.helium:after {
  bottom: -6%;
  width: 13%;
  height: 9%;
  background: linear-gradient(var(--edge), var(--tint));
  clip-path: polygon(50% 0,100% 100%,0 100%);
}
.thread {
  pointer-events: none;
  position: absolute;
  top: 103%;
  left: 37%;
  width: 26%;
  color: #ffe5b9;
}
.helium .icon {
  width: 29%;
  height: auto;
  stroke-width: 1;
  color: #fff9ddc7;
}
@keyframes bob {
  50% { transform: translateY(-7%) rotate(calc(var(--tilt) + 4deg)); }
}
.constellation {
  width: min(88vw, 405px);
  height: min(46vw, 205px);
  margin-bottom: 16px;
}
.constellation button { width: 19%; aspect-ratio: 1; }
.constellation button:nth-child(odd) { top: 17%; }
.constellation button:nth-child(even) { top: -21%; }
.constellation button .icon {
  width: 73%;
  height: auto;
  color: #ffe4a4;
  filter: drop-shadow(0 0 12px #ffd55ab3);
  animation: pulseStar 2.6s ease-in-out infinite;
}
.constellation button:nth-child(even) .icon { animation-delay: -1s; }
@keyframes pulseStar { 50% { transform: scale(.72) rotate(12deg); } }
#hint { font-size: 17px; }


/* Gold inlay and letterpress */
.dial { width: fit-content; margin: 30px auto 14px; position: relative; }
.dial:before {
  content: "";
  position: absolute;
  top: -11px;
  left: calc(50% - 13px);
  border: 13px solid transparent;
  border-top: 31px solid #ffdf9c;
  filter: drop-shadow(0 3px 2px #53161977);
  z-index: 1;
}
.dial .spinner {
  background: repeating-conic-gradient(#f7c787 0 45deg,#ab3758 45deg 90deg);
  border: 7px double #fff0ca;
  box-shadow: inset 0 0 16px #48182e66, 0 14px 22px #10092166;
}
.spinner i {
  position: absolute;
  inset: 12% 0;
  transform: rotate(calc(22.5deg + 45deg * var(--sector)));
  color: #fff2d9;
}
.spinner i:nth-child(odd) { color: #93354a; }
.dial b {
  position: absolute;
  inset: 38%;
  display: grid;
  place-items: center;
  border: 3px double #ae7751;
  background: #fff2d9;
  border-radius: 50%;
  color: #a33652;
  box-shadow: 0 2px 7px #61202e66;
}
.dial b .icon { fill: currentColor; }
.openwhen .keepsake { width: min(58vw, 36vh, 300px); margin: 40px auto; }
.openwhen .unsealed .keepsake { display: none; }
.openwhen .unsealed:before {
  content: "";
  display: block;
  margin: auto auto 12px;
  width: min(38vw, 19vh, 150px);
  aspect-ratio: 1;
  background: var(--posy) center / contain no-repeat;
  animation: unwrap .65s ease-out;
}
.board figure { transition: transform .4s cubic-bezier(.2,.85,.3,1); }
.timeline div, .writing .story { animation: letterDrop calc(var(--speed) * .7) cubic-bezier(.23,.79,.22,1) both; }
.timeline div:nth-child(2) { animation-delay: .08s; }
.timeline div:nth-child(3) { animation-delay: .16s; }
.timeline div:nth-child(n+4) { animation-delay: .24s; }
@keyframes letterDrop {
  from { opacity: 0; transform: translateY(16px) rotate(-2deg); }
}
.deck .up { transform: none; animation: turnCard .32s ease-out; }
@keyframes turnCard {
  from { transform: perspective(320px) rotateY(-85deg); }
  75% { transform: perspective(320px) rotateY(10deg); }
}
.foil canvas { transition: opacity .4s; }
#clock { text-shadow: 0 3px 16px #1d1039; }
.voiceStrip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 9px;
  margin: 20px auto;
  max-width: min(100%, 330px);
  font: 500 15px var(--ui);
}
.voiceStrip audio { width: 100%; height: 46px; }
.voiceStrip div { display: flex; gap: 3px; align-items: center; }
.voiceStrip i { width: 3px; height: 9px; background: currentColor; border-radius: 4px; }
.voiceStrip i:nth-child(even) { height: 15px; animation-delay: -.21s; }
.voiceStrip i:nth-child(3) { height: 21px; animation-delay: -.36s; }
.listening i { animation: bounceLine .63s ease-in-out infinite alternate; }
@keyframes bounceLine { to { transform: scaleY(.38); } }

`;
