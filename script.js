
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
        connection: "The trolley problem illustrates the distinction between law and morality. Legal rules do not necessarily produce the most ethical outcome, particularly when technologies such as autonomous vehicles must make decisions involving competing moral considerations.",
        question: "If a self-driving car faces the trolley problem, should its decision be determined by lawmakers, programmers, or its passengers?",
        tags: "#Law #Ethics #TrolleyProblem"
    },
    {
        lecture: "15 Minutes of Fame",
        title: "When a meme becomes your entire identity",
        platform: "youtube",
        video: "CJQ52rVHRmI",
        connection: "The Hawk Tuah phenomenon illustrates how social media can transform an ordinary person into a celebrity overnight. Internet fame can emerge from a single moment circulated by millions of users, while the individual may lose control over how their identity is represented.",
        question: "When someone becomes a meme, should they have the right to control how others use their image?",
        tags: "#HawkTuah #ViralFame #InternetCulture"
    },
    {
        lecture: "Introduction to Digital Copyright",
        title: "Who owns that sound? 🎵",
        platform: "youtube",
        video: "1KsHcgiMUVc",
        connection: "The removal of music from TikTok demonstrates how access to digital content depends on copyright ownership and licensing agreements. Users may create their own videos without owning the music incorporated into them.",
        question: "Should creators lose access to sounds in videos they have already published because of a licensing dispute?",
        tags: "#Copyright #TikTokSounds #Music"
    },
    {
        lecture: "Fair Use and the DMCA",
        title: "Your video has been removed 🚫",
        platform: "youtube",
        video: "90cpEqr5LOw",
        connection: "YouTube's copyright strike system illustrates how platforms implement copyright law. The DMCA gives platforms incentives to respond to takedown notices, but creators may find their content removed even when they believe it qualifies as fair use.",
        question: "Should platforms be required to evaluate fair use before removing a video?",
        tags: "#FairUse #DMCA #CopyrightStrike"
    },
    {
        lecture: "Fair Use: Remix, Reimagine, Reuse",
        title: "Is this creativity or theft?",
        platform: "youtube",
        video: "ixfl-957uhU",
        connection: "AI-generated music challenges traditional understandings of authorship and creativity. Imitating a famous artist's voice raises questions about consent, copyright, and control over one's identity that extend beyond fair use alone.",
        question: "If an AI-generated song contains original lyrics but imitates a famous artist's voice, who should have the right to profit from it?",
        tags: "#AI #Remix #FairUse"
    },
    {
        lecture: "Fair Use: Remix and Participatory Culture",
        title: "Fans are creators too",
        platform: "youtube",
        video: "7bLthY1e8vg",
        connection: "Fan edits demonstrate how audiences participate in cultural production rather than simply consuming entertainment. By combining existing footage with music and editing techniques, fans can create new meanings, illustrating the tension between copyright protection and participatory culture.",
        question: "Should a fan edit receive copyright protection for its original creative contributions even when it uses copyrighted footage?",
        tags: "#FanEdits #Fandom #RemixCulture"
    },
    {
        lecture: "Copyright and Disruptive Technology",
        title: "New technology, old laws",
        platform: "instagram",
        video: "DXPmnnIChIP",
        connection: "AI-generated music is an example of disruptive technology challenging existing copyright frameworks. As musical production becomes more accessible, questions arise about human authorship, compensation, and the use of existing works to train AI systems.",
        question: "Should AI-generated music compete alongside human-created music on streaming platforms under the same rules?",
        tags: "#AIMusic #Innovation #Copyright"
    },
    {
        lecture: "P2P Law and Piracy",
        title: "Nobody wants another subscription",
        platform: "youtube",
        video: "1AXX4cydTrg",
        connection: "Streaming services demonstrate how convenience can provide an alternative to piracy. However, increasing subscription prices and fragmented content may weaken that advantage. Consumer behavior is influenced by economic incentives as well as copyright law.",
        question: "Is making legal content more affordable and accessible a more effective response to piracy than stricter copyright enforcement?",
        tags: "#Piracy #Streaming #Subscriptions"
    },
    {
        lecture: "DRM and Anti-circumvention",
        title: "Do you actually own your games? 🎮",
        platform: "youtube",
        video: "36F0LBfNlsQ",
        connection: "Nintendo's dispute with the Yuzu emulator illustrates the tension between digital ownership and technological restrictions. The DMCA restricts certain methods of bypassing technological protection measures, while emulation can also serve legitimate purposes such as game preservation.",
        question: "Should purchasing a video game give you the right to play it on any device you own?",
        tags: "#Nintendo #DRM #DigitalOwnership"
    },
    {
        lecture: "Anonymity and Online Identity",
        title: "You're not as anonymous as you think",
        platform: "youtube",
        video: "WGVtk0mUFzI",
        connection: "Anonymous messaging illustrates the difference between anonymity from other users and anonymity from a platform itself. These services raise questions about privacy, accountability, and freedom of expression.",
        question: "Would people behave differently online if they knew that their anonymous messages could eventually be traced back to them?",
        tags: "#Anonymity #Privacy #DigitalIdentity"
    },
    {
        lecture: "Introduction to Free Speech",
        title: "Freedom of speech or freedom to post?",
        platform: "youtube",
        video: "NL_WTZ5Nw2Q",
        connection: "Platform moderation illustrates the distinction between constitutional free speech protections and private decisions about online expression. The First Amendment generally restricts government interference with speech, but private platforms exercise considerable influence over public discourse.",
        question: "Should large social media platforms have the same obligations to protect free speech as governments?",
        tags: "#FreeSpeech #Moderation #SocialMedia"
    },
    {
        lecture: "Defamation, Private Photos and Hate Speech",
        title: "Can you sue someone over a post?",
        platform: "youtube",
        video: "CGey6b0lJLQ",
        connection: "Nonconsensual explicit deepfakes demonstrate how technology can damage privacy, dignity, and reputation. Defamation and privacy law may address some of these harms, while AI-generated content creates additional challenges concerning consent and accountability.",
        question: "Who should be held responsible for harmful deepfakes: the creator, the people sharing them, or the platform hosting them?",
        tags: "#Deepfakes #Defamation #OnlineSafety"
    },
    {
        lecture: "Censorship: Of Leaks and Creeps",
        title: "Should everything be public?",
        platform: "youtube",
        video: "oTavA68wWzI",
        connection: "The circulation of confidential information online illustrates the conflict between transparency, privacy, and national security. Digital platforms allow information to spread rapidly beyond its intended audience, making censorship and containment increasingly difficult.",
        question: "When should the public's right to information outweigh the government's interest in keeping information confidential?",
        tags: "#Censorship #Leaks #Internet"
    },
    {
        lecture: "Search and Seizure in the Digital Age",
        title: "Can the police go through your phone? 📱",
        platform: "youtube",
        video: "csNtBqaeTI4",
        connection: "Smartphones contain extensive information about our personal lives. In Riley v. California, the Supreme Court recognized that searching a smartphone differs significantly from searching ordinary physical possessions. Police generally need a warrant to search its digital contents following an arrest, subject to exceptions.",
        question: "Should smartphones receive stronger privacy protections than other personal possessions because of the amount of information they contain?",
        tags: "#FourthAmendment #Privacy #DigitalRights"
    },
    {
        lecture: "Privacy in the Web 2.0 World",
        title: "Imagine your childhood being content",
        platform: "youtube",
        video: "MuZIsrsgXeE",
        connection: "Sharenting illustrates how social media has changed the boundaries of personal privacy. Parents can create permanent digital records of their children's lives before those children can give meaningful consent.",
        question: "Should children have the legal right to demand the removal of content their parents posted about them?",
        tags: "#Sharenting #FamilyVlogging #Privacy"
    },
    {
        lecture: "Net Neutrality",
        title: "What if your internet had a VIP section?",
        platform: "youtube",
        video: "erSgUag9F_4",
        connection: "Burger King's Whopper Neutrality advertisement uses different waiting times for burgers to explain net neutrality. Similarly, internet service providers could prioritize certain online traffic over others, raising questions about equal access to websites and services.",
        question: "Should companies be allowed to pay internet providers to make their websites load faster than their competitors' websites?",
        tags: "#NetNeutrality #OpenInternet #Equality"
    },
    {
        lecture: "Online Participation: Memes and Communities",
        title: "Memes are more powerful than you think",
        platform: "youtube",
        video: "L7ejl_Hj3A8",
        connection: "The 67 meme demonstrates how online communities collectively create cultural meaning. Although the phrase may appear meaningless to outsiders, its repetition creates a shared experience among participants. Memes can therefore function as a form of collective identity.",
        question: "Can a meme have cultural significance even if it has no clear meaning outside the community that shares it?",
        tags: "#Memes #67 #InternetCulture"
    },
    {
        lecture: "Censorship II and Great Walls",
        title: "Same internet, different worlds",
        platform: "youtube",
        video: "KfjmHx-B3Ks",
        connection: "The migration of TikTok users to RedNote illustrates how national regulations shape online communities. Although the internet is often understood as a global space, governments maintain different rules concerning censorship, privacy, and access to information.",
        question: "Does moving to another country's social media platform challenge censorship or simply expose users to a different system of control?",
        tags: "#RedNote #TikTokRefugees #Censorship"
    },
    {
        lecture: "We Don't Talk About Crypto",
        title: "From viral meme to financial disaster",
        platform: "youtube",
        video: "yd-sh8FLQQI",
        connection: "The Hawk Tuah memecoin controversy illustrates how internet fame can be converted into financial speculation. Social media personalities can influence investment decisions through their popularity, raising questions about consumer protection, transparency, and influencer accountability.",
        question: "Should influencers face greater legal responsibility when their followers lose money investing in financial products they promote?",
        tags: "#Crypto #HawkTuah #Memecoins"
    },
    {
        lecture: "Innovation, Appliancization, Education and Knowledge",
        title: "Do we still need universities? 🎓",
        platform: "youtube",
        video: "VVVIatZYlHM",
        connection: "The use of ChatGPT for academic assignments illustrates the tension between technological convenience and genuine learning. AI can make knowledge more accessible, but it can also enable students to obtain answers without understanding them. This connects to appliancization and our dependence on tools whose underlying processes we may not understand.",
        question: "If AI can complete most academic assignments, what should universities teach and how should they evaluate students?",
        tags: "#ChatGPT #Education #Innovation"
    },
    {
        lecture: "Where Are We Going?",
        title: "More connected, more lonely",
        platform: "youtube",
        video: "-K5ylXCUNiE",
        connection: "AI companions illustrate how technology is entering aspects of life traditionally associated with human relationships. While digital companionship may provide comfort and reduce feelings of isolation, it also raises concerns about emotional dependency and the commercialization of intimacy.",
        question: "If an AI companion makes someone feel less lonely, does it matter that the relationship is not with another human being?",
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

