
// Edit this file only.

export const CONFIG = {
  name: "Raaniiii AKA Miss Tanvi",
  age: 21,

  from: "Adiisaidthat AKA Salgaonkar",

  message: "Wishing you a day filled with love, laughter, and all the happiness your heart can hold. May this year bring you endless joy and unforgettable memories. Happy Birthday!",

  letter: "Another year, another reason to celebrate you. Thank you for the laughs, the late talks, your random bakbak, your cutie ghussa, and for being exactly who you are. Don't let this appreciation get to your head!",

  photos: [
    "/photos/1.jpeg",
    "/photos/2.jpeg",
    "/photos/3.jpeg",
    "/photos/4.jpeg",
    "/photos/5.jpeg",
    "/photos/6.jpeg",
    "/photos/7.jpeg",
    "/photos/8.jpeg",
    "/photos/9.jpeg",
    "/photos/10.jpeg",
    "/photos/11.jpeg",
    "/photos/12.jpeg",
    "/photos/13.jpeg",
    "/photos/14.jpeg",
    "/photos/15.jpeg",
    "/photos/16.jpeg",
    "/photos/17.jpeg",
    "/photos/18.jpeg",
    "/photos/19.jpeg",
    "/photos/20.jpeg",
    "/photos/22.jpeg",
    "/photos/23.jpeg",
    "/photos/24.jpeg",
    "/photos/25.jpeg",
    "/photos/26.jpeg",
    "/photos/27.jpeg",
    "/photos/28.jpeg",
    "/photos/29.jpeg",
    "/photos/30.jpeg",
    "/photos/31.jpeg",
    "/photos/32.jpeg",
    "/photos/34.jpeg",
    "/photos/35.jpeg",
    "/photos/36.jpeg",
    "/photos/37.jpeg",
    "/photos/38.jpeg",
    "/photos/39.jpeg"
  ],

  audio: "/2.mp3",

  captions: [
    "Cutie 🥺",
    "Baddie 😎",
    "Pretty ✨",
    "Bhaluu ki mummy",
    "Diva",
    "Beautiful 🌸",
    "Pookie 💫",
    "Madammm Ji 👑"
  ]
};

const hues = [20, 340, 35, 300, 140, 15, 50, 330];

export const photoStyle = (i = 0) => {
  const p = CONFIG.photos;

  return p.length
    ? {
        backgroundImage: `url("${p[((i % p.length) + p.length) % p.length]}")`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }
    : {
        backgroundImage: `linear-gradient(135deg, hsl(${hues[i % 8]} 55% 74%), hsl(${hues[(i + 3) % 8]} 45% 48%))`
      };
};
