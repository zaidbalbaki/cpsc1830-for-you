
const lectures = [
    {
        lecture: "Attention Span Wars",
        title: "Is your attention span cooked? 💀",
        platform: "youtube",
        video: "msl2261rOew",
        connection: "This video combines Family Guy, Subway Surfers, and satisfying sand content to keep viewers constantly stimulated. It reflects our discussion of brainrot, the attention economy, and how digital content competes for our attention.",
        question: "Are these videos adapting to our shorter attention spans, or are they responsible for shortening them in the first place?",
        tags: "#Brainrot #AttentionEconomy #Doomscrolling"
    },
    {
        lecture: "The Past and Future of Cyberlaw",
        title: "Who actually controls the internet? 🌐",
        platform: "tiktok",
        video: "7460230542710148394",
        source: "https://www.tiktok.com/@emilyesenn/video/7460230542710148394",
        connection: "This creator's emotional reaction to the TikTok ban challenges the idea of cyberspace as an independent space free from government control. It connects to Barlow's vision of internet independence and Goldsmith and Wu's discussion of digital borders.",
        question: "Should governments have the power to ban entire digital platforms when millions of people depend on them for their livelihoods and communities?",
        tags: "#TikTokBan #Cyberlaw #DigitalBorders"
    },
    {
        lecture: "The Past and Future of Cyberspace",
        title: "Is your AI agent committing a crime? 🤖",
        platform: "youtube",
        video: "7KXNHfkW9ms",
        connection: "Amazon's legal dispute with Perplexity over its AI browser, Comet, raises questions about unauthorized access under the Computer Fraud and Abuse Act (CFAA). As AI agents begin performing tasks on our behalf, the boundaries of authorized access become increasingly complicated.",
        question: "If you are authorized to access a website, should an AI agent acting on your behalf have the same right?",
        tags: "#AI #CFAA #Cyberlaw #Perplexity"
    },
    {
        lecture: "What Is Law?",
        title: "Legal doesn't always mean right ⚖️",
        platform: "youtube",
        video: "2dBBdwN9ggA",
        connection: "",
        question: "",
        tags: "#Law #Ethics #TrolleyProblem"
    },
    {
        lecture: "15 Minutes of Fame",
        title: "When a meme becomes your entire identity",
        platform: "youtube",
        video: "CJQ52rVHRmI",
        connection: "",
        question: "",
        tags: "#HawkTuah #ViralFame #InternetCulture"
    },
    {
        lecture: "Introduction to Digital Copyright",
        title: "Who owns that sound? 🎵",
        platform: "youtube",
        video: "1KsHcgiMUVc",
        connection: "",
        question: "",
        tags: "#Copyright #TikTokSounds #Music"
    },
    {
        lecture: "Fair Use and the DMCA",
        title: "Your video has been removed 🚫",
        platform: "youtube",
        video: "90cpEqr5LOw",
        connection: "",
        question: "",
        tags: "#FairUse #DMCA #CopyrightStrike"
    },
    {
        lecture: "Fair Use: Remix, Reimagine, Reuse",
        title: "Is this creativity or theft?",
        platform: "youtube",
        video: "ixfl-957uhU",
        connection: "",
        question: "",
        tags: "#AI #Remix #FairUse"
    },
    {
        lecture: "Fair Use: Remix and Participatory Culture",
        title: "Fans are creators too",
        platform: "youtube",
        video: "7bLthY1e8vg",
        connection: "",
        question: "",
        tags: "#FanEdits #Fandom #RemixCulture"
    },
    {
        lecture: "Copyright and Disruptive Technology",
        title: "New technology, old laws",
        platform: "instagram",
        video: "DXPmnnIChIP",
        connection: "",
        question: "",
        tags: "#AIMusic #Innovation #Copyright"
    },
    {
        lecture: "P2P Law and Piracy",
        title: "Nobody wants another subscription",
        platform: "youtube",
        video: "1AXX4cydTrg",
        connection: "",
        question: "",
        tags: "#Piracy #Streaming #Subscriptions"
    },
    {
        lecture: "DRM and Anti-circumvention",
        title: "Do you actually own your games? 🎮",
        platform: "youtube",
        video: "36F0LBfNlsQ",
        connection: "",
        question: "",
        tags: "#Nintendo #DRM #DigitalOwnership"
    },
    {
        lecture: "Anonymity and Online Identity",
        title: "You're not as anonymous as you think",
        platform: "youtube",
        video: "WGVtk0mUFzI",
        connection: "",
        question: "",
        tags: "#Anonymity #Privacy #DigitalIdentity"
    },
    {
        lecture: "Introduction to Free Speech",
        title: "Freedom of speech or freedom to post?",
        platform: "youtube",
        video: "NL_WTZ5Nw2Q",
        connection: "",
        question: "",
        tags: "#FreeSpeech #Moderation #SocialMedia"
    },
    {
        lecture: "Defamation, Private Photos and Hate Speech",
        title: "Can you sue someone over a post?",
        platform: "youtube",
        video: "CGey6b0lJLQ",
        connection: "",
        question: "",
        tags: "#Deepfakes #Defamation #OnlineSafety"
    },
    {
        lecture: "Censorship: Of Leaks and Creeps",
        title: "Should everything be public?",
        platform: "youtube",
        video: "oTavA68wWzI",
        connection: "",
        question: "",
        tags: "#Censorship #Leaks #Internet"
    },
    {
        lecture: "Search and Seizure in the Digital Age",
        title: "Can the police go through your phone? 📱",
        platform: "youtube",
        video: "csNtBqaeTI4",
        connection: "",
        question: "",
        tags: "#FourthAmendment #Privacy #DigitalRights"
    },
    {
        lecture: "Privacy in the Web 2.0 World",
        title: "Imagine your childhood being content",
        platform: "youtube",
        video: "MuZIsrsgXeE",
        connection: "",
        question: "",
        tags: "#Sharenting #FamilyVlogging #Privacy"
    },
    {
        lecture: "Net Neutrality",
        title: "What if your internet had a VIP section?",
        platform: "youtube",
        video: "erSgUag9F_4",
        connection: "",
        question: "",
        tags: "#NetNeutrality #OpenInternet #Equality"
    },
    {
        lecture: "Online Participation: Memes and Communities",
        title: "Memes are more powerful than you think",
        platform: "youtube",
        video: "L7ejl_Hj3A8",
        connection: "",
        question: "",
        tags: "#Memes #67 #InternetCulture"
    },
    {
        lecture: "Censorship II and Great Walls",
        title: "Same internet, different worlds",
        platform: "youtube",
        video: "KfjmHx-B3Ks",
        connection: "",
        question: "",
        tags: "#RedNote #TikTokRefugees #Censorship"
    },
    {
        lecture: "We Don't Talk About Crypto",
        title: "From viral meme to financial disaster",
        platform: "youtube",
        video: "yd-sh8FLQQI",
        connection: "",
        question: "",
        tags: "#Crypto #HawkTuah #Memecoins"
    },
    {
        lecture: "Innovation, Appliancization, Education and Knowledge",
        title: "Do we still need universities? 🎓",
        platform: "youtube",
        video: "VVVIatZYlHM",
        connection: "",
        question: "",
        tags: "#ChatGPT #Education #Innovation"
    },
    {
        lecture: "Where Are We Going?",
        title: "More connected, more lonely",
        platform: "youtube",
        video: "-K5ylXCUNiE",
        connection: "",
        question: "",
        tags: "#AIRelationships #Dating #Loneliness"
    }
];

const feed = document.getElementById("feed");
const lectureMenu = document.getElementById("lectures");
const progress = document.getElementById("progress");

let current = 0;
let activeVideo = -1;

function number(n) {
    return String(n).padStart(2, "0");
}

function originalURL(item) {
    if (item.source) return item.source;

    if (item.platform === "instagram") {
        return `https://www.instagram.com/reel/${item.video}/`;
    }

    return `https://www.youtube.com/watch?v=${item.video}`;
}

function embedURL(item) {
    if (item.platform === "youtube") {
        return `https://www.youtube.com/embed/${item.video}?autoplay=1&mute=1&playsinline=1&rel=0&loop=1&playlist=${item.video}`;
    }

    if (item.platform === "tiktok") {
        return `https://www.tiktok.com/player/v1/${item.video}?autoplay=1&muted=1`;
    }

    if (item.platform === "instagram") {
        return `https://www.instagram.com/reel/${item.video}/embed/`;
    }

    return "";
}

lectures.forEach((item, index) => {
    const post = document.createElement("section");

    post.className = "post";
    post.id = `lecture-${index + 1}`;

    post.innerHTML = `
        <div class="video-container" id="video-${index}">
        </div>

        <div class="description">
            <div class="lecture-label">
                Lecture ${number(index + 1)} · ${item.lecture}
            </div>

            <h2>${item.title}</h2>

            <p>
                <strong>Course connection:</strong>
                ${item.connection || "Coming soon."}
            </p>

            <div class="question">
                <p>
                    <strong>Discussion question:</strong>
                    ${item.question || "Coming soon."}
                </p>
            </div>

            <div class="hashtags">${item.tags}</div>

            <a class="source-link"
               href="${originalURL(item)}"
               target="_blank"
               rel="noopener noreferrer">
                Watch original video ↗
            </a>
        </div>
    `;

    feed.appendChild(post);

    const menuButton = document.createElement("button");

    menuButton.textContent =
        `${number(index + 1)} — ${item.lecture}`;

    menuButton.addEventListener("click", () => {
        goTo(index);
        lectureMenu.hidden = true;
    });

    lectureMenu.appendChild(menuButton);
});

function loadVideo(index) {
    if (activeVideo === index) return;

    if (activeVideo !== -1) {
        const previous = document.getElementById(
            `video-${activeVideo}`
        );

        previous.replaceChildren();
    }

    const item = lectures[index];
    const container = document.getElementById(`video-${index}`);

    const iframe = document.createElement("iframe");

    iframe.src = embedURL(item);
    iframe.title = item.title;
    iframe.allow =
        "autoplay; encrypted-media; fullscreen; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";

    container.replaceChildren(iframe);

    activeVideo = index;
}

function updateCurrent(index) {
    current = index;

    progress.textContent =
        `${number(index + 1)} / ${lectures.length}`;

    document.querySelectorAll("#lectures button")
        .forEach((button, i) => {
            button.classList.toggle("active", i === index);
        });

    loadVideo(index);
}

function goTo(index) {
    if (index < 0 || index >= lectures.length) return;

    document.getElementById(`lecture-${index + 1}`)
        .scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
}

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const index =
                    Number(entry.target.id.split("-")[1]) - 1;

                updateCurrent(index);
            }
        });
    },
    {
        root: feed,
        threshold: 0.65
    }
);

document.querySelectorAll(".post").forEach(post => {
    observer.observe(post);
});

document.getElementById("menu")
    .addEventListener("click", () => {
        lectureMenu.hidden = !lectureMenu.hidden;
    });

document.getElementById("about")
    .addEventListener("click", () => {
        document.getElementById("info").showModal();
    });

document.getElementById("prev")
    .addEventListener("click", () => {
        goTo(current - 1);
    });

document.getElementById("next")
    .addEventListener("click", () => {
        goTo(current + 1);
    });

document.addEventListener("keydown", event => {
    if (document.getElementById("info").open) return;

    if (event.key === "ArrowDown") {
        event.preventDefault();
        goTo(current + 1);
    }

    if (event.key === "ArrowUp") {
        event.preventDefault();
        goTo(current - 1);
    }

    if (event.key === "Escape") {
        lectureMenu.hidden = true;
    }
});

updateCurrent(0);
