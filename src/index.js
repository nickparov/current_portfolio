import AOS from "aos";
import "aos/dist/aos.css";

import "../style.css";

import main from "../main.jpg";
import arrowPng from "../arrow.png";
import diplomaPDF from "./assets/eDiploma.pdf";
import diplomaPNG from "./assets/diplomaPNG.png";

// assets setup
document.getElementById("mainImage").src = main;
document.getElementById("arrowPng").src = arrowPng;
document.getElementById("diplomaImg").src = diplomaPNG;
document.getElementById("download-diplomaPDF").href = diplomaPDF;

// animations
AOS.init({ delay: 100 });

let DEBUG_ON = true;
const debug = (msg, ...args) => {
    DEBUG_ON && console.log(msg);
    DEBUG_ON && args && args.forEach((arg) => console.log(arg));
};

const onLoad = {
    footerLinkClickHandler: () => {
        // when clicked
        // go to my github account in new tab
    },
    containerResponsivenessHandler: () => {
        // when < 1200px
        // remove class p-5
        // add class p-1
    },
    ignore_commonHandlers: () => {
        // Arrow Handler
        const doContentBoxElem = document.getElementById(
            "content-categories-box"
        );
        document
            .getElementById("ArrowContainer")
            .addEventListener("click", (e) => {
                e.preventDefault();

                window.scrollTo({
                    top: doContentBoxElem.offsetTop - 50,
                    behavior: "smooth",
                });
            });
    },
};

// ONLOAD Handler
document.addEventListener("DOMContentLoaded", function () {
    debug("Setup start...");
    Object.keys(onLoad).forEach((_key) => {
        if (_key.includes("ignore")) return;
        // exec func
        onLoad[_key]();
    });
    debug("Setup Done...");
});
