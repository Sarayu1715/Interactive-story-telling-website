
const stories = {
    // Fantasy Stories
    dragonsLair: {
        title: "The Dragon's Lair",
        content: "You find yourself at the entrance of a dark cave, rumored to be the home of a fierce dragon. What do you do?",
        choices: [
            { text: "Enter the cave", next: "enter_cave" },
            { text: "Camp outside", next: "camp_outside" }
        ],
        backgroundImage: 'url("fantasy1.jpg")',
        nextSteps: {
            enter_cave: {
                content: "Inside the cave, you see the dragon sleeping. Do you attack or sneak past it?",
                choices: [
                    { text: "Fight the dragon", next: "fight_dragon" },
                    { text: "Sneak past", next: "sneak_past" }
                ]
            },
            camp_outside: {
                content: "You set up camp outside the cave, but the dragon emerges and attacks. The end.",
                choices: []
            },
            fight_dragon: {
                content: "You defeat the dragon and claim its treasure. You are victorious!",
                choices: []
            },
            sneak_past: {
                content: "You successfully sneak past the dragon and find the treasure. You are rich!",
                choices: []
            }
        }
    },
    
    enchantedForest: {
        title: "The Enchanted Forest",
        content: "You stand at the edge of the Enchanted Forest, known for its magical creatures and ancient secrets. What do you do?",
        choices: [
            { text: "Enter the forest", next: "enter_forest" },
            { text: "Stay and observe", next: "observe_forest" }
        ],
        backgroundImage: 'url("fantasy2.jpg")',
        nextSteps: {
            enter_forest: {
                content: "You step inside and hear a rustling sound. Do you investigate?",
                choices: [
                    { text: "Investigate the sound", next: "investigate_sound" },
                    { text: "Keep walking", next: "keep_walking" }
                ]
            },
            observe_forest: {
                content: "You wait at the edge of the forest, but nothing happens. You decide to leave. The end.",
                choices: []
            },
            investigate_sound: {
                content: "You find a magical creature trapped. Do you free it?",
                choices: [
                    { text: "Free the creature", next: "free_creature" },
                    { text: "Ignore and move on", next: "ignore_creature" }
                ]
            },
            keep_walking: {
                content: "You find a hidden path leading deeper into the forest. What do you do?",
                choices: [
                    { text: "Follow the path", next: "follow_path" },
                    { text: "Turn back", next: "turn_back" }
                ]
            },
            free_creature: {
                content: "The creature thanks you and grants you a wish. You live happily ever after. The end.",
                choices: []
            },
            ignore_creature: {
                content: "You walk away, but the creature curses you. You never make it out of the forest. The end.",
                choices: []
            },
            follow_path: {
                content: "You discover a treasure hidden deep in the forest. Congratulations, you found the lost treasure!",
                choices: []
            },
            turn_back: {
                content: "You leave the forest without ever learning its secrets. The end.",
                choices: []
            }
        }
    },

    lostKingdom: {
        title: "The Lost Kingdom",
        content: "You discover an ancient map leading to the Lost Kingdom. What do you do?",
        choices: [
            { text: "Follow the map", next: "follow_map" },
            { text: "Ignore the map", next: "ignore_map" }
        ],
        nextSteps: {
            follow_map: {
                content: "The map leads you to a desert where the Lost Kingdom is said to lie buried. Do you continue?",
                choices: [
                    { text: "Continue into the desert", next: "enter_desert" },
                    { text: "Turn back", next: "turn_back" }
                ]
            },
            ignore_map: {
                content: "You ignore the map and return to your normal life, never knowing what secrets it held. The end.",
                choices: []
            },
            enter_desert: {
                content: "You reach the ruins of the Lost Kingdom. Do you explore them?",
                choices: [
                    { text: "Explore the ruins", next: "explore_ruins" },
                    { text: "Rest for a while", next: "rest" }
                ]
            },
            turn_back: {
                content: "You decide the journey is too dangerous and head home. The end.",
                choices: []
            },
            explore_ruins: {
                content: "You uncover ancient treasures and magical artifacts. The Lost Kingdom's secrets are yours. The end.",
                choices: []
            },
            rest: {
                content: "You fall asleep, but never wake up. The Lost Kingdom claims another soul. The end.",
                choices: []
            }
        }
    },

    // Mystery Stories
    theHauntedHouse: {
        title: "The Haunted House",
        content: "You arrive at a dilapidated mansion rumored to be haunted. What do you do?",
        choices: [
            { text: "Enter the house", next: "enter_house" },
            { text: "Stay outside", next: "stay_outside" }
        ],
        nextSteps: {
            enter_house: {
                content: "Inside, you hear strange noises. Do you investigate?",
                choices: [
                    { text: "Investigate the noises", next: "investigate_noises" },
                    { text: "Leave immediately", next: "leave_house" }
                ]
            },
            stay_outside: {
                content: "You decide to leave the mansion and never look back. The end.",
                choices: []
            },
            investigate_noises: {
                content: "You find a ghost that leads you to a hidden treasure. Congratulations!",
                choices: []
            },
            leave_house: {
                content: "You leave the house feeling relieved, but the mystery remains. The end.",
                choices: []
            }
        }
    },

    theMissingPerson: {
        title: "The Missing Person",
        content: "A friend has gone missing under mysterious circumstances. What do you do?",
        choices: [
            { text: "Search the last known location", next: "search_location" },
            { text: "Ask around for clues", next: "ask_clues" }
        ],
        nextSteps: {
            search_location: {
                content: "You find a clue that leads you deeper into the mystery. Do you follow it?",
                choices: [
                    { text: "Follow the clue", next: "follow_clue" },
                    { text: "Call for help", next: "call_help" }
                ]
            },
            ask_clues: {
                content: "People provide various leads, but none seem helpful. The end.",
                choices: []
            },
            follow_clue: {
                content: "You discover a hidden passage where your friend is being held. You rescue them!",
                choices: []
            },
            call_help: {
                content: "Help arrives, but it's too late. The end.",
                choices: []
            }
        }
    },

    theStolenArtifact: {
        title: "The Stolen Artifact",
        content: "A valuable artifact has been stolen from a museum. What do you do?",
        choices: [
            { text: "Investigate the museum", next: "investigate_museum" },
            { text: "Interview the witnesses", next: "interview_witnesses" }
        ],

        nextSteps: {
            investigate_museum: {
                content: "You find a hidden clue in the exhibit. Do you follow it?",
                choices: [
                    { text: "Follow the clue", next: "follow_clue" },
                    { text: "Leave the museum", next: "leave_museum" }
                ]
            },
            interview_witnesses: {
                content: "You gather information that leads you to the thief's hideout. Do you go?",
                choices: [
                    { text: "Go to the hideout", next: "go_hideout" },
                    { text: "Inform the police", next: "inform_police" }
                ]
            },
            follow_clue: {
                content: "The clue leads you to the thief's lair. You recover the artifact. The end.",
                choices: []
            },
            leave_museum: {
                content: "You miss out on finding the artifact. The end.",
                choices: []
            },
            go_hideout: {
                content: "You confront the thief and reclaim the artifact. Well done!",
                choices: []
            },
            inform_police: {
                content: "The police arrest the thief, but you could have done it yourself. The end.",
                choices: []
            }
        }
    },

    // Sci-Fi Stories
    alienEncounter: {
        title: "Alien Encounter",
        content: "You find a spaceship crash-landed in your backyard. What do you do?",
        choices: [
            { text: "Investigate the spaceship", next: "investigate_spaceship" },
            { text: "Call for help", next: "call_help" }
        ],
        backgroundImage: 'url("scifi1.jpg")',
        nextSteps: {
            investigate_spaceship: {
                content: "You find an injured alien inside. Do you help it?",
                choices: [
                    { text: "Help the alien", next: "help_alien" },
                    { text: "Run away", next: "run_away" }
                ]
            },
            call_help: {
                content: "The authorities arrive and take control of the situation. The alien is captured. The end.",
                choices: []
            },
            help_alien: {
                content: "The alien thanks you and offers to take you on an interstellar adventure. You accept!",
                choices: []
            },
            run_away: {
                content: "You flee the scene, but the mystery of the alien lingers. The end.",
                choices: []
            }
        }
    },

    timeTravel: {
        title: "Time Travel",
        content: "You discover a time machine in an abandoned lab. What do you do?",
        choices: [
            { text: "Use the time machine", next: "use_time_machine" },
            { text: "Leave it alone", next: "leave_alone" }
        ],
        backgroundImage: 'url("scifi2.jpg")',
        nextSteps: {
            use_time_machine: {
                content: "You travel to the future. Do you explore or return?",
                choices: [
                    { text: "Explore the future", next: "explore_future" },
                    { text: "Return to the present", next: "return_present" }
                ]
            },
            leave_alone: {
                content: "You decide not to mess with time. The end.",
                choices: []
            },
            explore_future: {
                content: "You learn about advanced technology and return home as a hero. The end.",
                choices: []
            },
            return_present: {
                content: "You return home and forget about the machine. The end.",
                choices: []
            }
        }
    },

    robotRebellion: {
        title: "Robot Rebellion",
        content: "In a future where robots serve humans, you discover they are planning a rebellion. What do you do?",
        choices: [
            { text: "Join the robots", next: "join_robots" },
            { text: "Alert the authorities", next: "alert_authorities" }
        ],
        backgroundImage: 'url("scifi3.jpg")',
        nextSteps: {
            join_robots: {
                content: "You help the robots overthrow their oppressors. A new era begins!",
                choices: []
            },
            alert_authorities: {
                content: "The authorities arrest you for treason. The end.",
                choices: []
            }
        }
    }
};
function goBack() {
    window.history.back();
}




// Function to load a specific story
function loadStory(storyName) {
    const story = stories[storyName];
    if (!story) {
        document.getElementById("story-title").innerText = "Story not found!";
        document.getElementById("story-content").innerText = "Sorry, we couldn't find that story.";
        return;
    }
    document.getElementById("story-title").innerText = story.title;
    document.getElementById("story-content").innerText = story.content;
    if (story.backgroundImage) {
        document.body.style.backgroundImage = story.backgroundImage;
    }
    showChoices(story.choices, story.nextSteps);
}


// Function to show choices for the user
function showChoices(choices, nextSteps) {
    const choicesContainer = document.getElementById("choices");
    choicesContainer.innerHTML = "";  
    choices.forEach(choice => {
        const button = document.createElement("button");
        button.innerText = choice.text;
        button.onclick = () => loadNextStep(nextSteps, choice.next);
        choicesContainer.appendChild(button);
    });
}

// Function to load the next step in the story
function loadNextStep(nextSteps, nextKey) {
    const nextStep = nextSteps[nextKey];
    document.getElementById("story-content").innerText = nextStep.content;
    if (nextStep.choices && nextStep.choices.length > 0) {
        showChoices(nextStep.choices, nextSteps);
    } else {
        document.getElementById("choices").innerHTML = "<p>The End.</p>";
    }
}
