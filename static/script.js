/* =====================================
   BREW BATTLE - COFFEE VOTING APP
===================================== */


/*
 If website is opened through Flask,
 use the same backend address.

 If opened through Live Server,
 connect to Flask on port 5000.
*/

const API_URL =
    window.location.protocol !== "file:" &&
    window.location.port !== "5500" &&
    window.location.port !== "5501"
        ? ""
        : "http://127.0.0.1:5000";


/* HTML elements */

const coffeeList =
    document.getElementById("coffee-list");

const totalVotes =
    document.getElementById("total-votes");

const coffeeCount =
    document.getElementById("coffee-count");

const topCoffee =
    document.getElementById("top-coffee");

const message =
    document.getElementById("message");


/* Application state */

let coffees = [];

let loading = false;

let messageTimer;


/* Coffee design information */

const coffeeDetails = {

    "Espresso": {

        emoji: "☕",

        description:
            "Bold, rich and intense. A powerful little shot.",

        color: "#754326"

    },

    "Cappuccino": {

        emoji: "☕",

        description:
            "A classic blend topped with silky milk foam.",

        color: "#a16b43"

    },

    "Latte": {

        emoji: "🥛",

        description:
            "Smooth, creamy and perfectly comforting.",

        color: "#b58b65"

    },

    "Mocha": {

        emoji: "🍫",

        description:
            "Rich chocolate meets aromatic espresso.",

        color: "#784236"

    },

    "Americano": {

        emoji: "☕",

        description:
            "Simple, strong and timeless.",

        color: "#593321"

    },

    "Macchiato": {

        emoji: "🧋",

        description:
            "A sweet and satisfying caramel indulgence.",

        color: "#b77a3e"

    }

};


/* =====================================
   SHOW MESSAGE
===================================== */

function showMessage(
    text,
    isError = false,
    autoClear = false
) {

    clearTimeout(messageTimer);

    if (!message) return;

    message.textContent = text;

    message.style.color =
        isError ? "#ff8585" : "#ffd19b";

    if (autoClear) {

        messageTimer = setTimeout(() => {

            message.textContent = "";

        }, 2500);

    }

}


/* =====================================
   LOAD COFFEE FROM DATABASE
===================================== */

async function loadCoffee() {

    if (loading) return;

    loading = true;

    try {

        const response = await fetch(
            `${API_URL}/items`,
            {
                method: "GET",
                cache: "no-store"
            }
        );

        if (!response.ok) {

            throw new Error(
                `Server error: ${response.status}`
            );

        }

        const data = await response.json();

        if (!Array.isArray(data)) {

            throw new Error(
                "Invalid database response"
            );

        }

        data.forEach(serverCoffee => {

            const existing = coffees.find(

                coffee =>
                    coffee.id === serverCoffee.id

            );

            if (existing) {

                existing.votes = Math.max(

                    existing.votes,
                    serverCoffee.votes

                );

                existing.name = serverCoffee.name;

            } else {

                coffees.push(serverCoffee);

            }

        });

        renderCoffee();

    } catch (error) {

        console.error(
            "Unable to load coffee:",
            error
        );

        if (coffeeList && coffees.length === 0) {

            coffeeList.innerHTML = `

                <div class="error-message">

                    <h3>
                        Unable to load coffee.
                    </h3>

                    <p>
                        Check whether the Flask
                        backend is running on
                        port 5000.
                    </p>

                    <p>
                        Open
                        http://127.0.0.1:5000/items
                        to test the database.
                    </p>

                    <button
                        type="button"
                        class="vote-btn"
                        id="retry-button">

                        Retry Connection

                    </button>

                </div>

            `;

        }

        showMessage(
            `Connection error: ${error.message}`,
            true
        );

    } finally {

        loading = false;

    }

}


/* =====================================
   DISPLAY AND SORT COFFEES
===================================== */

function renderCoffee() {

    if (!coffeeList) return;

    /* Sort by highest votes */

    coffees.sort((a, b) => {

        return (
            b.votes - a.votes ||
            a.id - b.id
        );

    });


    /* Calculate total votes */

    const total = coffees.reduce(

        (sum, coffee) =>
            sum + coffee.votes,

        0

    );


    /* Find leader */

    const highest = coffees.length > 0
        ? coffees[0].votes
        : 0;

    const leaders = highest > 0
        ? coffees.filter(

            coffee =>
                coffee.votes === highest

        )
        : [];


    /* Update dashboard */

    if (totalVotes) {

        totalVotes.textContent = total;

    }

    if (coffeeCount) {

        coffeeCount.textContent =
            String(coffees.length)
                .padStart(2, "0");

    }

    if (topCoffee) {

        if (leaders.length === 0) {

            topCoffee.textContent = "—";

        } else if (leaders.length === 1) {

            topCoffee.textContent =
                leaders[0].name;

        } else {

            topCoffee.textContent =
                `${leaders.length}-way tie`;

        }

    }


    /* Generate coffee cards */

    coffeeList.innerHTML = coffees.map(

        (coffee, index) => {

            const info =
                coffeeDetails[coffee.name] || {

                    emoji: "☕",

                    description:
                        "A delicious coffee.",

                    color: "#805034"

                };


            const isLeader =
                highest > 0 &&
                coffee.votes === highest;


            const percentage = total > 0

                ? Math.round(
                    coffee.votes / total * 100
                )

                : 0;


            return `

                <article class="coffee-card
                    ${isLeader ? "leader" : ""}">


                    <div class="card-image"
                         style="--accent:${info.color}">


                        <span class="rank">

                            #${String(index + 1)
                                .padStart(2, "0")}

                        </span>


                        ${isLeader ? `

                            <span class="crown">

                                👑 LEADER

                            </span>

                        ` : ""}


                        <span class="coffee-emoji">

                            ${info.emoji}

                        </span>

                    </div>


                    <div class="card-content">


                        <h3>

                            ${coffee.name}

                        </h3>


                        <p class="description">

                            ${info.description}

                        </p>


                        <div class="vote-row">


                            <div class="vote-count">

                                <small>

                                    COMMUNITY VOTES

                                </small>

                                <strong>

                                    ${coffee.votes}

                                </strong>

                            </div>


                            <button

                                type="button"

                                class="vote-btn"

                                data-id="${coffee.id}"

                                aria-label=
                                "Vote for ${coffee.name}">

                                Vote ♡

                            </button>

                        </div>


                        <div class="progress-track">

                            <div class="progress-fill"
                                 style=
                                 "width:${percentage}%">

                            </div>

                        </div>


                        <div class="share">

                            ${percentage}%
                            of total votes

                        </div>


                    </div>

                </article>

            `;

        }

    ).join("");

}


/* =====================================
   SEND VOTE TO BACKEND
===================================== */

async function voteCoffee(id) {

    try {

        const response = await fetch(

            `${API_URL}/items/${id}/vote`,

            {
                method: "POST"
            }

        );

        const data = await response.json();

        if (!response.ok) {

            throw new Error(

                data.error || "Voting failed"

            );

        }


        /*
        Use the actual vote count returned
        from SQLite through Flask.
        */

        const coffee = coffees.find(

            item => item.id === data.id

        );

        if (coffee) {

            coffee.votes = Math.max(

                coffee.votes,
                data.votes

            );

        } else {

            coffees.push(data);

        }


        /* Refresh ranking */

        renderCoffee();


        /* Success notification */

        showMessage(

            `✓ Vote saved for ${data.name}!`,

            false,

            true

        );

    } catch (error) {

        console.error(
            "Voting error:",
            error
        );

        showMessage(

            `Unable to save vote: ${error.message}`,

            true

        );

    }

}


/* =====================================
   BUTTON EVENTS
===================================== */

if (coffeeList) {

    coffeeList.addEventListener(

        "click",

        function(event) {

            const voteButton =
                event.target.closest(
                    ".vote-btn[data-id]"
                );

            const retryButton =
                event.target.closest(
                    "#retry-button"
                );

            if (voteButton) {

                const id = Number(
                    voteButton.dataset.id
                );

                voteCoffee(id);

            }

            if (retryButton) {

                loadCoffee();

            }

        }

    );

}


/* =====================================
   START APPLICATION
===================================== */

document.addEventListener(

    "DOMContentLoaded",

    function() {

        loadCoffee();

        /*
        Refresh database votes every
        10 seconds without reloading page.
        */

        setInterval(loadCoffee, 10000);

    }

);