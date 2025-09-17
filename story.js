
const stories = {
    //Romance Stories
     myArrangedMarriageWithTheOberoi:{
        title: "My Arranged Marriage with the Oberoi",
        content: "You're engaged to a member of the prestigious Oberoi family through an arranged marriage. Although you have your doubts, this unexpected journey may lead you to discover something unexpected about both yourself and your fiancé.",
        choices: [
            { text: "Meet the Oberoi family", next: "meetFamily" },
            { text: "Express your reluctance to your parents", next: "talkToParents" }
        ],
        nextSteps: {
            meetFamily: {
                content: "You arrive at the Oberoi mansion and meet your fiancé, Aryan. He seems cold and distant. Do you try to engage in conversation, keep your distance, or explore the mansion on your own?",
                choices: [
                    { text: "Try to engage in conversation", next: "engageConversation" },
                    { text: "Keep your distance", next: "keepDistance" },
                    { text: "Explore the mansion", next: "exploreMansion" }
                ]
            },
            talkToParents: {
                content: "You express your doubts to your parents, but they reassure you that the Oberois are a good family. They encourage you to give it a chance. Do you decide to meet Aryan anyway, insist on canceling the engagement, or ask for more time?",
                choices: [
                    { text: "Agree to meet Aryan", next: "meetFamily" },
                    { text: "Insist on canceling the engagement", next: "cancelEngagement" },
                    { text: "Ask for more time", next: "askForTime" }
                ]
            },
            engageConversation: {
                content: "You attempt to talk to Aryan. Surprisingly, he shares a bit about himself and mentions his passion for art. You realize he may not be as distant as he seems. Do you continue the conversation, leave it there, or suggest going for a walk together?",
                choices: [
                    { text: "Continue the conversation", next: "discoverPassions" },
                    { text: "End the conversation", next: "awkwardSilence" },
                    { text: "Suggest going for a walk", next: "goForWalk" }
                ]
            },
            keepDistance: {
                content: "You decide to keep your distance. The rest of the evening feels awkward, and you worry you’ve missed a chance to know him better. Do you try talking to him later, avoid him, or observe him from a distance?",
                choices: [
                    { text: "Try talking to him later", next: "engageConversation" },
                    { text: "Decide to avoid him", next: "avoidFuture" },
                    { text: "Observe him from a distance", next: "observeHim" }
                ]
            },
            exploreMansion: {
                content: "While exploring the mansion, you find a hidden room filled with Aryan's paintings. They reveal a sensitive side to him that you hadn’t expected. Do you confront Aryan about this discovery or keep it to yourself?",
                choices: [
                    { text: "Confront Aryan", next: "confrontAboutArt" },
                    { text: "Keep it to yourself", next: "keepSecretAboutArt" }
                ]
            },
            cancelEngagement: {
                content: "You decide to insist on canceling the engagement. Your parents respect your decision, and the engagement is called off. The end.",
                choices: []
            },
            askForTime: {
                content: "You ask for more time to decide. Your parents agree to delay the engagement slightly, giving you time to think. During this period, Aryan reaches out to you personally. Do you respond to him or continue taking time to yourself?",
                choices: [
                    { text: "Respond to Aryan", next: "engageConversation" },
                    { text: "Take time to yourself", next: "takeTimeToSelf" }
                ]
            },
            discoverPassions: {
                content: "As you talk, Aryan shares more about his love for painting and how he feels trapped by family expectations. You bond over your shared struggles with tradition. Do you open up about your own dreams or encourage him to pursue his art?",
                choices: [
                    { text: "Open up about your dreams", next: "openUp" },
                    { text: "Encourage him to pursue his art", next: "encourageArt" },
                    { text: "Change the topic", next: "changeTopic" }
                ]
            },
            goForWalk: {
                content: "You both go for a walk in the mansion's gardens. Aryan seems to relax, and he talks more openly. As you walk, he asks about your hobbies. Do you tell him about your love for writing, joke around instead, or change the topic?",
                choices: [
                    { text: "Tell him about your love for writing", next: "openUp" },
                    { text: "Joke around", next: "jokeAround" },
                    { text: "Change the topic", next: "changeTopic" }
                ]
            },
            awkwardSilence: {
                content: "The conversation fades, and both of you sit in awkward silence. Later, you wonder what could have happened if you’d tried harder. The end.",
                choices: []
            },
            avoidFuture: {
                content: "You decide to avoid future interactions with Aryan. Eventually, the marriage becomes a formal arrangement, lacking warmth and connection. The end.",
                choices: []
            },
            observeHim: {
                content: "You observe Aryan from a distance, noticing subtle signs of his gentle nature. This changes your perception of him. Do you approach him with a new perspective or continue observing from afar?",
                choices: [
                    { text: "Approach him with a new perspective", next: "engageConversation" },
                    { text: "Continue observing", next: "continueObserving" }
                ]
            },
            confrontAboutArt: {
                content: "You confront Aryan about his art. He’s taken aback but appreciates your interest. This leads to a deeper connection. Do you encourage him to share his art with his family or keep it private?",
                choices: [
                    { text: "Encourage him to share his art", next: "encourageArt" },
                    { text: "Encourage him to keep it private", next: "keepArtPrivate" }
                ]
            },
            keepSecretAboutArt: {
                content: "You keep Aryan's art a secret, respecting his privacy. Over time, you begin to understand him better. Do you open up to him about your own passions or continue observing?",
                choices: [
                    { text: "Open up about your passions", next: "openUp" },
                    { text: "Continue observing", next: "continueObserving" }
                ]
            },
            openUp: {
                content: "You share your passion for writing and your dreams of pursuing a career. Aryan listens and respects your dreams. This honesty brings you closer, and both of you start seeing each other in a new light. The end.",
                choices: []
            },
            encourageArt: {
                content: "You encourage Aryan to pursue his art openly. He appreciates your support and starts seeing you as a trusted confidante. This strengthens your bond, creating a deep mutual respect. The end.",
                choices: []
            },
            changeTopic: {
                content: "You decide to change the topic, sensing Aryan might not want to talk about his passions just yet. The conversation becomes light-hearted, and you start seeing a warmer side of him. The end.",
                choices: []
            },
            jokeAround: {
                content: "You joke around, breaking the ice further. Aryan smiles and even laughs, revealing a lighter side you didn’t expect. The evening becomes unexpectedly fun. The end.",
                choices: []
            },
            takeTimeToSelf: {
                content: "You decide to spend more time alone to think about the marriage. In this period, Aryan reaches out to you in various small ways, showing a caring side. Eventually, you decide to give him a chance. The end.",
                choices: []
            },
            continueObserving: {
                content: "You continue observing Aryan from a distance, slowly piecing together his personality. This gives you a better understanding, but you never fully connect. The end.",
                choices: []
            },
            keepArtPrivate: {
                content: "You advise Aryan to keep his art private if it makes him feel safe. He appreciates your respect for his boundaries, and a quiet understanding grows between you. The end.",
                choices: []
            }
        }
    },
    brideOfCruelRajvanshi: {
        title: "Bride of the Cruel Rajvanshi",
        content: "You are now married to Rajvansh, a man feared by many. Will you let fear control you, or will you uncover his secrets and find out who he really is?",
        choices: [
            { text: "Attempt to escape the marriage", next: "attempt_escape" },
            { text: "Stay and observe Rajvansh's behavior", next: "stay_observe" },
            { text: "Confront Rajvansh about his past", next: "confront_about_past" }
        ],
        nextSteps: {
            attempt_escape: {
                content: "You plan your escape, but the guards are vigilant. One of the guards catches you. What do you do?",
                choices: [
                    { text: "Try to bribe the guard", next: "bribe_guard" },
                    { text: "Fight the guard", next: "fight_guard" },
                    { text: "Explain your reasons and appeal to his sympathy", next: "appeal_guard" }
                ]
            },
            bribe_guard: {
                content: "The guard takes your bribe and lets you go, but Rajvansh eventually finds you and brings you back. Do you accept your fate or resist further?",
                choices: [
                    { text: "Accept your fate", next: "accept_fate" },
                    { text: "Plan another escape", next: "second_escape_attempt" }
                ]
            },
            fight_guard: {
                content: "You manage to escape, but injure yourself in the process. You realize life outside the Rajvanshi home is equally dangerous. Do you return?",
                choices: [
                    { text: "Return to the Rajvanshi household", next: "return_home" },
                    { text: "Keep going, no matter the risk", next: "keep_going" }
                ]
            },
            appeal_guard: {
                content: "The guard is moved by your plea and agrees to help you escape secretly. You now have an ally.",
                choices: [
                    { text: "Ask him to help you expose Rajvansh's secrets", next: "ally_expose_secrets" },
                    { text: "Ask him to arrange a secret life for you elsewhere", next: "ally_secret_life" }
                ]
            },
            stay_observe: {
                content: "You decide to observe Rajvansh’s behavior and gather information. Over time, you notice a pattern in his actions. You discover his mysterious visits to an old shrine.",
                choices: [
                    { text: "Follow him to the shrine", next: "follow_shrine" },
                    { text: "Wait and ask him about it directly", next: "ask_about_shrine" },
                    { text: "Ignore it and focus on your duties as his wife", next: "focus_duties" }
                ]
            },
            confront_about_past: {
                content: "You confront Rajvansh, demanding answers about his past. He is taken aback but agrees to tell you a little about himself.",
                choices: [
                    { text: "Press him for more details", next: "press_more_details" },
                    { text: "Show him empathy and back off", next: "show_empathy" },
                    { text: "Threaten to leave if he doesn’t tell you the truth", next: "threaten_leave" }
                ]
            },
            // Additional story paths based on choices
            second_escape_attempt: {
                content: "This time, you successfully escape and start a new life. Rajvansh eventually lets you go, realizing he cannot control you. The end.",
                choices: []
            },
            return_home: {
                content: "You return to the Rajvanshi household, and Rajvansh seems to have newfound respect for your courage.",
                choices: [
                    { text: "Use this as an opportunity to earn his trust", next: "earn_trust" },
                    { text: "Remain distant and observe his actions", next: "remain_distant" }
                ]
            },
            keep_going: {
                content: "You continue on your own, but the world outside is harsh. You face new challenges and wonder if you made the right choice.",
                choices: []
            },
            ally_expose_secrets: {
                content: "With the guard's help, you start uncovering the dark secrets of the Rajvanshi family, revealing the truth about Rajvansh’s past.",
                choices: [
                    { text: "Confront Rajvansh with the evidence", next: "confront_with_evidence" },
                    { text: "Report the secrets to the authorities", next: "report_authorities" }
                ]
            },
            ally_secret_life: {
                content: "The guard helps you disappear and start a new life under a new identity, away from the Rajvanshi influence. The end.",
                choices: []
            },
            follow_shrine: {
                content: "You follow Rajvansh to the shrine and discover he has a vulnerable side. He prays for forgiveness. Do you confront him there?",
                choices: [
                    { text: "Yes, confront him", next: "confront_at_shrine" },
                    { text: "No, keep observing", next: "keep_observing" }
                ]
            },
            ask_about_shrine: {
                content: "Rajvansh reveals that he is haunted by a mistake from his past. You feel closer to understanding him.",
                choices: [
                    { text: "Offer him comfort", next: "offer_comfort" },
                    { text: "Push him to reveal more", next: "push_reveal_more" }
                ]
            },
            // Additional branches for story outcomes
            confront_with_evidence: {
                content: "Rajvansh is shocked, but ultimately respects you for your courage. He decides to change his ways, and you start a new chapter together.",
                choices: []
            },
            report_authorities: {
                content: "The authorities investigate, and Rajvansh is held accountable. You move on, free from his shadow. The end.",
                choices: []
            },
            confront_at_shrine: {
                content: "Rajvansh admits his faults and opens up to you. You realize he has been carrying guilt all along, and together you find a way to move forward.",
                choices: []
            },
            keep_observing: {
                content: "You continue observing, learning more about him each day. Over time, you understand the reasons behind his cold exterior.",
                choices: []
            },
            show_empathy: {
                content: "He appreciates your empathy, and a bond slowly starts to form between you. You feel closer than ever.",
                choices: []
            },
            threaten_leave: {
                content: "He realizes he may lose you and finally reveals the truth, bringing you both closer together.",
                choices: []
            },
            press_more_details: {
                content: "Rajvansh becomes uncomfortable and shuts down. You realize he may not be ready to open up fully.",
                choices: []
            },
            focus_duties: {
                content: "You focus on your duties, but feel a distance growing between you and Rajvansh. It may be hard to bridge this gap.",
                choices: []
            }
        }
    },
    substituteBride: {
        title: "Substitute Bride",
        content: "You are asked to take your sister's place as the bride in an arranged marriage. Now, you must pretend to be her while discovering the secrets of this powerful family.",
        choices: [
            { text: "Accept the proposal and marry in her place", next: "accept_marriage" },
            { text: "Refuse and reveal the truth to the groom", next: "reveal_truth" },
            { text: "Try to find your sister before the wedding", next: "find_sister" }
        ],
        nextSteps: {
            accept_marriage: {
                content: "You go through with the wedding and are now part of the powerful family. However, your husband seems distant and cold. What do you do?",
                choices: [
                    { text: "Try to win his trust", next: "win_trust" },
                    { text: "Keep your distance and observe", next: "keep_distance" },
                    { text: "Investigate his background secretly", next: "investigate_background" }
                ]
            },
            reveal_truth: {
                content: "You reveal the truth to the groom before the wedding. He is shocked but agrees to let you stay temporarily while they search for your sister. What do you do next?",
                choices: [
                    { text: "Try to find your sister together", next: "find_sister_together" },
                    { text: "Stay in the family and observe", next: "stay_observe" },
                    { text: "Leave the family and go home", next: "leave_family" }
                ]
            },
            find_sister: {
                content: "You try to find your sister, but she has left behind few clues. The wedding day is fast approaching. Do you still agree to take her place?",
                choices: [
                    { text: "Yes, agree to take her place", next: "accept_marriage" },
                    { text: "No, continue looking for her", next: "continue_looking" },
                    { text: "Contact the groom and ask for more time", next: "contact_groom" }
                ]
            },
            win_trust: {
                content: "Your husband begins to soften, but you feel like he is hiding something. Do you press him for answers or respect his privacy?",
                choices: [
                    { text: "Press him for answers", next: "press_answers" },
                    { text: "Respect his privacy", next: "respect_privacy" },
                    { text: "Suggest going on a trip to bond", next: "suggest_trip" }
                ]
            },
            keep_distance: {
                content: "You keep your distance, but this only makes your husband more curious about you. Eventually, he confronts you, asking why you're so detached.",
                choices: [
                    { text: "Tell him the truth", next: "confess_truth" },
                    { text: "Make an excuse", next: "make_excuse" },
                    { text: "Invite him to have an open discussion", next: "open_discussion" }
                ]
            },
            investigate_background: {
                content: "You discover that he had a mysterious fiancée who disappeared before the wedding. Do you ask him about her?",
                choices: [
                    { text: "Yes, ask him about her", next: "ask_about_fiancee" },
                    { text: "No, keep investigating on your own", next: "continue_investigation" },
                    { text: "Seek information from family members", next: "ask_family_members" }
                ]
            },
            find_sister_together: {
                content: "You and the groom work together to search for your sister. During this time, you start to develop feelings for him. Do you confess your feelings?",
                choices: [
                    { text: "Yes, confess your feelings", next: "confess_feelings" },
                    { text: "No, keep your feelings hidden", next: "hide_feelings" },
                    { text: "Ask if he has feelings for you", next: "ask_his_feelings" }
                ]
            },
            stay_observe: {
                content: "You stay in the family and observe, gathering hints about your sister’s disappearance. You begin to suspect other family members may be involved.",
                choices: [
                    { text: "Confront a suspicious family member", next: "confront_family" },
                    { text: "Keep collecting clues secretly", next: "collect_clues" },
                    { text: "Confide in a trustworthy servant", next: "trust_servant" }
                ]
            },
            continue_looking: {
                content: "Despite your efforts, you cannot find your sister. You eventually agree to take her place in the marriage, but you feel uneasy about it.",
                choices: [
                    { text: "Go through with the wedding", next: "accept_marriage" },
                    { text: "Refuse to marry and keep looking", next: "keep_searching" }
                ]
            },
            press_answers: {
                content: "He opens up about his family's secrets, and you discover that he was forced into this marriage as well. You bond over your shared situation.",
                choices: [
                    { text: "Offer him your support", next: "offer_support" },
                    { text: "Keep your emotions guarded", next: "guarded_emotions" },
                    { text: "Suggest finding a way to escape together", next: "escape_together" }
                ]
            },
            confess_truth: {
                content: "You confess the truth about being a substitute. He is shocked and asks why you did it.",
                choices: [
                    { text: "Explain your family's pressures", next: "explain_family" },
                    { text: "Tell him about your missing sister", next: "tell_about_sister" },
                    { text: "Ask for his understanding and support", next: "seek_support" }
                ]
            },
            make_excuse: {
                content: "You make an excuse, saying you're adjusting to the new life. He seems suspicious but accepts it for now.",
                choices: [
                    { text: "Try to build trust gradually", next: "gradual_trust" },
                    { text: "Continue keeping secrets", next: "keep_secrets" }
                ]
            },
            ask_about_fiancee: {
                content: "He hesitates but eventually tells you about his missing fiancée, who he believes was taken by his family's enemies.",
                choices: [
                    { text: "Help him search for her", next: "help_search_fiancee" },
                    { text: "Reassure him and offer comfort", next: "offer_comfort" },
                    { text: "Probe further into family secrets", next: "probe_secrets" }
                ]
            },
            trust_servant: {
                content: "The servant hints that your sister may have uncovered a family scandal. You now have a lead to follow.",
                choices: [
                    { text: "Confront the family about the scandal", next: "confront_scandal" },
                    { text: "Follow the lead secretly", next: "secret_investigation" },
                    { text: "Ask the servant to help further", next: "ask_servant_help" }
                ]
            },
            confront_family: {
                content: "Confronting a family member, you learn more about the family’s hidden motives. They warn you not to dig deeper.",
                choices: [
                    { text: "Ignore the warning and investigate", next: "ignore_warning" },
                    { text: "Stop investigating for now", next: "stop_investigation" }
                ]
            },
            collect_clues: {
                content: "As you gather clues, you find an item that belonged to your sister. It hints at her location.",
                choices: [
                    { text: "Follow the lead immediately", next: "follow_sister_lead" },
                    { text: "Hide the clue and gather more evidence", next: "gather_evidence" }
                ]
            },
            escape_together: {
                content: "You suggest escaping together, but he is hesitant, fearing the consequences from his family.",
                choices: [
                    { text: "Convince him to take the risk", next: "convince_escape" },
                    { text: "Respect his hesitation", next: "respect_hesitation" }
                ]
            },
            // Additional endings and outcomes
            gradual_trust: {
                content: "Over time, you and your husband begin to understand each other better. Trust gradually forms, and you build a stable relationship.",
                choices: []
            },
            keep_secrets: {
                content: "Keeping secrets strains your relationship. Eventually, the distance grows, and you both live separate lives. The end.",
                choices: []
            },
            follow_sister_lead: {
                content: "Following the lead, you come close to finding your sister, but unexpected obstacles arise. Do you push forward?",
                choices: [
                    { text: "Yes, continue searching", next: "continue_sister_search" },
                    { text: "No, return and regroup", next: "regroup" }
                ]
            }
        }
    },
    marriedToBillionaire: {
        title: "Married to a Billionaire",
        content: "You've unexpectedly married a billionaire. Adjusting to his world of luxury and secrets, you start to unravel mysteries about his past and the powerful circles he inhabits.",
        choices: [
            { text: "Accept the marriage and try to fit into his world", next: "accept_marriage" },
            { text: "Confront him about the sudden marriage", next: "confront_billionaire" },
            { text: "Secretly investigate his past", next: "investigate_past" }
        ],
        nextSteps: {
            accept_marriage: {
                content: "You try to adapt to your new life, but you sense a hidden side to him. He is courteous but distant. How do you respond?",
                choices: [
                    { text: "Try to build a genuine connection", next: "build_connection" },
                    { text: "Keep a low profile and observe him", next: "observe_husband" },
                    { text: "Get close to his family to learn more", next: "get_close_family" },
                    { text: "Plan a surprise romantic gesture", next: "romantic_gesture" } // New choice
                ]
            },
            confront_billionaire: {
                content: "You ask him why he married you so quickly. He deflects the question, but hints that it was for ‘business reasons.’ How do you respond?",
                choices: [
                    { text: "Demand the full truth", next: "demand_truth" },
                    { text: "Agree to wait until he’s ready to explain", next: "wait_for_explanation" },
                    { text: "Challenge him on the nature of the marriage", next: "challenge_nature" } // New choice
                ]
            },
            investigate_past: {
                content: "You begin to investigate his background and discover rumors about a tragic past relationship. Do you confront him or keep digging?",
                choices: [
                    { text: "Confront him with what you know", next: "confront_about_past" },
                    { text: "Continue investigating discreetly", next: "investigate_further" },
                    { text: "Consult a private investigator for more details", next: "hire_investigator" } // New choice
                ]
            },
            build_connection: {
                content: "You make an effort to bond with him, and he gradually warms up. However, there’s still an emotional wall between you. What do you do?",
                choices: [
                    { text: "Ask him about his past relationships", next: "ask_about_past" },
                    { text: "Give him space and be patient", next: "give_space" },
                    { text: "Invite him on a weekend getaway", next: "weekend_getaway" } // New choice
                ]
            },
            observe_husband: {
                content: "You observe his interactions with others, noticing that he has a close female friend. Is she just a friend, or something more?",
                choices: [
                    { text: "Confront him about her", next: "confront_about_friend" },
                    { text: "Keep your suspicions to yourself", next: "stay_silent" },
                    { text: "Investigate her background", next: "investigate_friend" } // New choice
                ]
            },
            get_close_family: {
                content: "You get close to his family, and his younger sister hints that he’s had a difficult past. She’s protective of him but willing to share information. Do you trust her?",
                choices: [
                    { text: "Trust her and ask for details", next: "ask_details" },
                    { text: "Remain cautious and avoid personal questions", next: "stay_cautious" },
                    { text: "Share your own concerns about her brother", next: "share_concerns" } // New choice
                ]
            },
            demand_truth: {
                content: "He reveals that the marriage was to avoid a takeover of his company. He apologizes but seems burdened. Do you forgive him?",
                choices: [
                    { text: "Forgive him and try to help", next: "forgive_help" },
                    { text: "Remain distant and guarded", next: "stay_distant" },
                    { text: "Suggest seeking professional help for his burdens", next: "suggest_help" } // New choice
                ]
            },
            wait_for_explanation: {
                content: "You decide to give him space, and he begins to open up about his challenges. Do you offer your support or keep your distance?",
                choices: [
                    { text: "Offer your support", next: "offer_support" },
                    { text: "Keep a respectful distance", next: "keep_distance" },
                    { text: "Ask if he needs anything specific", next: "ask_needs" } // New choice
                ]
            },
            confront_about_past: {
                content: "He’s surprised that you know about his past and becomes defensive. He asks if you’ve been spying on him. How do you respond?",
                choices: [
                    { text: "Apologize and explain your curiosity", next: "explain_curiosity" },
                    { text: "Stand your ground and demand honesty", next: "demand_honesty" },
                    { text: "Offer to work through this together", next: "work_together" } // New choice
                ]
            },
            investigate_further: {
                content: "You discover that his ex-fiancée mysteriously disappeared. Do you confront him, or keep this knowledge to yourself?",
                choices: [
                    { text: "Confront him about her disappearance", next: "ask_about_disappearance" },
                    { text: "Keep the information to yourself", next: "hold_secret" },
                    { text: "Write down everything you’ve found for future reference", next: "document_findings" } // New choice
                ]
            },
            ask_about_past: {
                content: "He shares some details of his painful past relationships. Do you try to comfort him or let him process alone?",
                choices: [
                    { text: "Comfort him", next: "offer_comfort" },
                    { text: "Respect his privacy", next: "respect_privacy" },
                    { text: "Ask how those experiences shaped him", next: "ask_shape" } // New choice
                ]
            },
            confront_about_friend: {
                content: "He insists that she’s just a friend, but you’re not convinced. Do you press further or let it go?",
                choices: [
                    { text: "Press for more answers", next: "press_further" },
                    { text: "Accept his explanation", next: "accept_explanation" },
                    { text: "Ask her directly about their relationship", next: "ask_friend" } // New choice
                ]
            },
            ask_details: {
                content: "His sister reveals that he’s been through heartbreak and financial struggles. She asks you to be patient with him. Do you follow her advice?",
                choices: [
                    { text: "Yes, be patient", next: "be_patient" },
                    { text: "No, confront him directly", next: "confront_directly" },
                    { text: "Offer to meet her again for more insights", next: "meet_sister_again" } // New choice
                ]
            },
            forgive_help: {
                content: "You forgive him and start helping him navigate his business challenges. He begins to trust you more, and your bond deepens.",
                choices: []
            },
            stay_distant: {
                content: "You choose to stay guarded, creating distance between you both. He becomes more withdrawn, and trust remains an issue.",
                choices: []
            },
            offer_support: {
                content: "Your support helps him open up, and he finally shares more about his life. You both start working as a team.",
                choices: []
            },
            keep_distance: {
                content: "You give him space, but he remains reserved. Without mutual trust, the relationship becomes stagnant.",
                choices: []
            },
            explain_curiosity: {
                content: "He understands your curiosity but warns you about interfering with his past. Do you agree to drop it?",
                choices: [
                    { text: "Yes, agree to drop it", next: "drop_past" },
                    { text: "No, continue investigating on your own", next: "continue_investigation" },
                    { text: "Ask if he feels threatened by your inquiry", next: "ask_threatened" } // New choice
                ]
            },
            ask_about_disappearance: {
                content: "He reveals that his ex-fiancée vanished under suspicious circumstances and he’s been investigating ever since. Will you support him in his quest?",
                choices: [
                    { text: "Yes, offer your help", next: "help_investigation" },
                    { text: "No, advise him to move on", next: "advise_move_on" },
                    { text: "Suggest contacting the police for assistance", next: "suggest_police" } // New choice
                ]
            },
            hold_secret: {
                content: "You keep the information to yourself, but it becomes harder to trust him. The secret creates a rift between you.",
                choices: []
            },
            offer_comfort: {
                content: "Your comfort brings you closer, and he starts trusting you with more of his life. He’s grateful to have you by his side.",
                choices: []
            },
            press_further: {
                content: "He becomes irritated by your probing and asks if you’ll ever trust him. The conversation leaves you both feeling tense.",
                choices: []
            },
            accept_explanation: {
                content: "You accept his explanation, but you still feel there’s more to his story. Trust remains fragile.",
                choices: []
            },
            be_patient: {
                content: "Your patience pays off as he gradually opens up to you, sharing the burdens he’s carried alone. You develop a deep bond.",
                choices: []
            },
            confront_directly: {
                content: "You confront him, asking for the full truth. He respects your honesty and decides to reveal more about his hidden struggles.",
                choices: []
            },
            drop_past: {
                content: "You decide to let the past go and focus on building a future together. With time, he grows more open.",
                choices: []
            },
            continue_investigation: {
                content: "You continue investigating and uncover even darker secrets. He discovers your actions, leading to a confrontation.",
                choices: []
            },
            help_investigation: {
                content: "You assist him in investigating his ex’s disappearance. This journey brings you closer, though danger lurks around the secrets you uncover.",
                choices: []
            },
            advise_move_on: {
                content: "You advise him to leave the past behind and focus on the future. He appreciates your advice, and you start building a new life together.",
                choices: []
            },
            // New scenarios added below
            romantic_gesture: {
                content: "You plan a surprise romantic dinner at a luxurious restaurant. He seems touched by the effort but is distracted by a call. How do you react?",
                choices: [
                    { text: "Confront him about the call", next: "confront_call" },
                    { text: "Let it go and enjoy the evening", next: "enjoy_evening" }
                ]
            },
            challenge_nature: {
                content: "You challenge him, asking if this is all a business arrangement. He looks conflicted but doesn’t respond. How do you proceed?",
                choices: [
                    { text: "Press him for more answers", next: "press_answers" },
                    { text: "Apologize for the accusation", next: "apologize_accusation" }
                ]
            },
            hire_investigator: {
                content: "You hire a private investigator who uncovers shocking truths about his family. Do you share this with him or keep it to yourself?",
                choices: [
                    { text: "Share everything you found", next: "share_investigation" },
                    { text: "Keep it a secret for now", next: "keep_secret_investigation" }
                ]
            },
            weekend_getaway: {
                content: "You plan a weekend getaway to a secluded cabin to reconnect. He agrees but seems apprehensive. What do you do?",
                choices: [
                    { text: "Reassure him it will be a fun break", next: "reassure_fun" },
                    { text: "Ask him what’s bothering him", next: "ask_bothering" }
                ]
            },
            investigate_friend: {
                content: "You dig into her social media and find suspicious posts. Do you confront her directly or present your findings to your husband?",
                choices: [
                    { text: "Confront her directly", next: "confront_friend" },
                    { text: "Show your findings to your husband", next: "show_husband" }
                ]
            },
            share_concerns: {
                content: "You share your concerns about his emotional state. She listens but seems reluctant to discuss. How do you respond?",
                choices: [
                    { text: "Press her for more details", next: "press_sister" },
                    { text: "Respect her boundaries", next: "respect_boundaries" }
                ]
            },
            suggest_help: {
                content: "You suggest he speak with a therapist to help with his burden. He seems hesitant but intrigued. How do you encourage him?",
                choices: [
                    { text: "Offer to go with him", next: "offer_to_go" },
                    { text: "Give him space to decide", next: "space_to_decide" }
                ]
            },
            ask_needs: {
                content: "You ask him if there's anything specific he needs from you during this tough time. He seems surprised but thoughtful. How does he respond?",
                choices: [
                    { text: "He asks for more emotional support", next: "more_support" },
                    { text: "He requests space to think", next: "space_to_think" }
                ]
            },
            work_together: {
                content: "He appreciates your offer to work through things together and opens up about a recent setback. What do you say?",
                choices: [
                    { text: "Offer practical solutions", next: "practical_solutions" },
                    { text: "Listen and empathize", next: "listen_empathize" }
                ]
            },
            document_findings: {
                content: "You document everything carefully, but this causes you stress. Do you discuss your findings with him or keep it to yourself?",
                choices: [
                    { text: "Discuss your findings", next: "discuss_findings" },
                    { text: "Keep it secret and continue to gather more info", next: "keep_gathering" }
                ]
            },
            ask_shape: {
                content: "You ask how those experiences shaped his view of love. He becomes reflective and shares some deep feelings. What do you do?",
                choices: [
                    { text: "Encourage him to express more", next: "encourage_expression" },
                    { text: "Share your own past experiences", next: "share_experience" }
                ]
            },
            ask_friend: {
                content: "You ask her directly about her friendship with your husband. She seems taken aback but agrees to explain. Do you trust her answer?",
                choices: [
                    { text: "Yes, trust her response", next: "trust_friend_response" },
                    { text: "No, remain skeptical", next: "remain_skeptical" }
                ]
            },
            meet_sister_again: {
                content: "You arrange to meet his sister again. She seems more open this time. Do you ask about specific incidents or general feelings?",
                choices: [
                    { text: "Ask about specific incidents", next: "ask_incidents" },
                    { text: "Ask about her general feelings towards your husband", next: "ask_general_feelings" }
                ]
            },
            confront_call: {
                content: "You ask him about the call, and he becomes defensive. Do you push the issue or back off?",
                choices: [
                    { text: "Push the issue", next: "push_issue" },
                    { text: "Back off and change the subject", next: "change_subject" }
                ]
            },
            enjoy_evening: {
                content: "You decide to let it go and focus on enjoying the evening. He appreciates your positive attitude. Do you feel closer to him?",
                choices: [
                    { text: "Yes, feel closer", next: "feel_closer" },
                    { text: "No, still feel distant", next: "feel_distant" }
                ]
            },
            press_answers: {
                content: "You press him for more answers, and he starts to open up but still holds back. Do you push harder or back off?",
                choices: [
                    { text: "Push harder", next: "push_harder" },
                    { text: "Back off and let him speak at his pace", next: "let_him_speak" }
                ]
            },
            apologize_accusation: {
                content: "You apologize for the accusation, and he seems relieved. How do you proceed?",
                choices: [
                    { text: "Try to steer the conversation to lighter topics", next: "lighter_topics" },
                    { text: "Ask him more about his business", next: "ask_business" }
                ]
            },
            share_investigation: {
                content: "You share everything you found, and he becomes anxious. Do you reassure him or confront him about his past?",
                choices: [
                    { text: "Reassure him", next: "reassure_investigation" },
                    { text: "Confront him about his past", next: "confront_investigation" }
                ]
            },
            keep_secret_investigation: {
                content: "You decide to keep it a secret, but the weight of the knowledge burdens you. Do you confide in a friend?",
                choices: [
                    { text: "Yes, confide in a friend", next: "confide_friend" },
                    { text: "No, keep it to yourself", next: "keep_to_yourself" }
                ]
            },
            reassure_fun: {
                content: "You reassure him it will be a fun break, and he starts to relax. Do you plan special activities for the trip?",
                choices: [
                    { text: "Yes, plan special activities", next: "plan_activities" },
                    { text: "No, keep it simple", next: "keep_simple" }
                ]
            },
            ask_bothering: {
                content: "You ask him what’s bothering him. He hesitates but eventually opens up about stress at work. How do you respond?",
                choices: [
                    { text: "Offer to help with his work", next: "offer_work_help" },
                    { text: "Encourage him to take a break", next: "encourage_break" }
                ]
            },
            confront_friend: {
                content: "You confront her, and she reacts defensively. Do you stand your ground or apologize?",
                choices: [
                    { text: "Stand your ground", next: "stand_ground" },
                    { text: "Apologize and back off", next: "apologize_back_off" }
                ]
            },
            press_sister: {
                content: "You press her for more details, and she reluctantly shares some family history. How do you feel about what you learned?",
                choices: [
                    { text: "It strengthens your resolve to help him", next: "strengthen_resolve" },
                    { text: "It makes you more cautious", next: "become_cautious" }
                ]
            },
            respect_boundaries: {
                content: "You respect her boundaries, but she seems to appreciate your understanding. How do you proceed?",
                choices: [
                    { text: "Try to engage her again later", next: "engage_later" },
                    { text: "Leave the topic for now", next: "leave_topic" }
                ]
            },
            offer_to_go: {
                content: "You offer to go with him, and he seems grateful. How do you encourage him to take the step?",
                choices: [
                    { text: "Highlight the benefits of talking to someone", next: "benefits_therapy" },
                    { text: "Share your own experiences with therapy", next: "share_therapy_experience" }
                ]
            },
            space_to_decide: {
                content: "You give him space to decide, but it leaves you feeling disconnected. Do you check in on him later?",
                choices: [
                    { text: "Yes, check in on him", next: "check_in" },
                    { text: "No, let him come to you", next: "wait_for_him" }
                ]
            },
            more_support: {
                content: "He expresses a need for more emotional support and opens up. This deepens your connection further.",
                choices: []
            },
            space_to_think: {
                content: "He appreciates the space but seems more distant. Do you try to engage him again?",
                choices: [
                    { text: "Yes, try to engage him", next: "try_engage" },
                    { text: "No, give him more time", next: "give_time" }
                ]
            },
            practical_solutions: {
                content: "You offer practical solutions that he finds helpful. This teamwork brings you closer.",
                choices: []
            },
            listen_empathize: {
                content: "Listening and empathizing with him leads to emotional breakthroughs. He feels understood for the first time.",
                choices: []
            },
            discuss_findings: {
                content: "You discuss your findings with him, and he appreciates your honesty. Do you feel closer to him now?",
                choices: [
                    { text: "Yes, much closer", next: "much_closer" },
                    { text: "No, still uneasy", next: "still_uneasy" }
                ]
            },
            keep_gathering: {
                content: "You keep gathering information, but it strains your relationship. Do you think it’s worth it?",
                choices: [
                    { text: "Yes, it’s worth the risk", next: "worth_risk" },
                    { text: "No, it's damaging our trust", next: "damaging_trust" }
                ]
            },
            lighter_topics: {
                content: "Steering the conversation to lighter topics eases the tension, but you still sense underlying issues. What do you want to discuss next?",
                choices: [
                    { text: "Talk about future plans", next: "future_plans" },
                    { text: "Share fun memories together", next: "fun_memories" }
                ]
            },
            ask_business: {
                content: "You ask him about his business, and he opens up about some challenges. Do you suggest ways to help him?",
                choices: [
                    { text: "Yes, suggest ways to help", next: "suggest_help" },
                    { text: "No, let him vent", next: "let_vet" }
                ]
            },
            strengthen_resolve: {
                content: "Learning more about his family strengthens your resolve to support him. Do you confront him about the need for trust?",
                choices: [
                    { text: "Yes, confront him", next: "confront_trust" },
                    { text: "No, continue supporting him silently", next: "support_silently" }
                ]
            },
            become_cautious: {
                content: "Becoming cautious leads you to rethink your approach. Do you decide to back off from discussions about his past?",
                choices: [
                    { text: "Yes, back off", next: "back_off" },
                    { text: "No, persist in asking", next: "persist_asking" }
                ]
            },
            engage_later: {
                content: "You try to engage her again later. She seems more open and willing to share. What do you want to know?",
                choices: [
                    { text: "Ask about family dynamics", next: "ask_dynamics" },
                    { text: "Ask about her brother’s relationship history", next: "ask_relationship_history" }
                ]
            },
            leave_topic: {
                content: "Leaving the topic for now feels like a missed opportunity. Do you plan to revisit this later?",
                choices: [
                    { text: "Yes, plan to revisit", next: "revisit_plan" },
                    { text: "No, move on", next: "move_on" }
                ]
            },
            benefits_therapy: {
                content: "You highlight the benefits of talking to someone, and he begins to consider the idea seriously.",
                choices: []
            },
            share_therapy_experience: {
                content: "Sharing your own experiences makes him feel more comfortable about the idea of therapy.",
                choices: []
            },
            check_in: {
                content: "Checking in on him reveals he’s been reflecting. Do you invite him to talk about it?",
                choices: [
                    { text: "Yes, invite him to talk", next: "invite_talk" },
                    { text: "No, give him space", next: "space_for_reflection" }
                ]
            },
            wait_for_him: {
                content: "Waiting for him to come to you makes you anxious. Do you still reach out or stay silent?",
                choices: [
                    { text: "Reach out", next: "reach_out" },
                    { text: "Stay silent", next: "stay_silent" }
                ]
            },
            try_engage: {
                content: "Trying to engage him again makes him appreciate your effort. Do you feel successful?",
                choices: [
                    { text: "Yes, feel successful", next: "feel_successful" },
                    { text: "No, still feel distant", next: "still_distant_2" }
                ]
            },
            give_time: {
                content: "Giving him time pays off as he opens up later. Do you feel more connected now?",
                choices: [
                    { text: "Yes, feel connected", next: "feel_connected" },
                    { text: "No, still feel unsure", next: "still_unsure" }
                ]
            },
            worth_risk: {
                content: "You feel the risk is worth it as you gather more information. Do you continue pursuing the investigation?",
                choices: [
                    { text: "Yes, continue investigating", next: "continue_investigating" },
                    { text: "No, reconsider your approach", next: "reconsider_approach" }
                ]
            },
            damaging_trust: {
                content: "You realize it’s damaging trust and decide to take a step back. Do you communicate this to him?",
                choices: [
                    { text: "Yes, communicate it", next: "communicate_step_back" },
                    { text: "No, keep it to yourself", next: "keep_to_self" }
                ]
            },
            future_plans: {
                content: "Discussing future plans leads to excitement and hope. What do you want to envision together?",
                choices: [
                    { text: "Traveling the world", next: "travel_world" },
                    { text: "Building a family", next: "build_family" }
                ]
            },
            fun_memories: {
                content: "Sharing fun memories makes both of you laugh. Do you feel this lightens the mood?",
                choices: [
                    { text: "Yes, it feels good", next: "feel_good" },
                    { text: "No, still heavy", next: "still_heavy" }
                ]
            },
            let_vet: {
                content: "Letting him vent helps him feel better. Do you encourage him to share more of his feelings?",
                choices: [
                    { text: "Yes, encourage him", next: "encourage_sharing" },
                    { text: "No, let him talk at his pace", next: "let_him_pace" }
                ]
            },
            stand_ground: {
                content: "Standing your ground leads to a heated discussion. Do you feel this is a turning point?",
                choices: [
                    { text: "Yes, turning point", next: "turning_point" },
                    { text: "No, it makes things worse", next: "makes_things_worse" }
                ]
            },
            apologize_back_off: {
                content: "Apologizing and backing off helps to de-escalate. Do you feel relieved after this conversation?",
                choices: [
                    { text: "Yes, relieved", next: "feel_relieved" },
                    { text: "No, still unsettled", next: "still_unsettled" }
                ]
            },
            // Outcomes
            much_closer: {
                content: "Your relationship grows stronger as you share and communicate openly. You feel a newfound trust.",
                choices: []
            },
            still_uneasy: {
                content: "Despite your honesty, a lingering unease remains. Trust is still a work in progress.",
                choices: []
            },
            feel_closer: {
                content: "You feel a deepening connection, but concerns linger. You want to address them soon.",
                choices: []
            },
            feel_distant: {
                content: "The distance remains despite the evening’s positivity. You know you need to talk more.",
                choices: []
            },
            push_harder: {
                content: "Pushing harder opens up new channels of communication. He reveals more about his struggles.",
                choices: []
            },
            let_him_speak: {
                content: "Letting him speak at his pace fosters trust. He appreciates your understanding.",
                choices: []
            },
            lighter_topics: {
                content: "Steering the conversation to lighter topics eases the tension, but you still sense underlying issues. What do you want to discuss next?",
                choices: []
            },
            ask_business: {
                content: "You ask him about his business, and he opens up about some challenges. Do you suggest ways to help him?",
                choices: []
            },
            communicate_step_back: {
                content: "You communicate your need to step back, and he respects your feelings. This leads to a productive conversation about boundaries.",
                choices: []
            },
            keep_to_self: {
                content: "Keeping it to yourself feels heavy. You decide to open up to a close friend for support.",
                choices: []
            },
            travel_world: {
                content: "Dreaming about traveling the world excites you both. You start planning a trip together.",
                choices: []
            },
            build_family: {
                content: "Building a family feels like a beautiful dream for both of you. You discuss your hopes and fears.",
                choices: []
            },
            feel_good: {
                content: "You feel good, knowing laughter can bridge the gap. It’s a step toward healing.",
                choices: []
            },
            still_heavy: {
                content: "The heavy atmosphere returns, making you rethink how to approach future conversations.",
                choices: []
            },
            encourage_sharing: {
                content: "Encouraging him to share more fosters an open dialogue. He appreciates your support.",
                choices: []
            },
            let_him_pace: {
                content: "Letting him talk at his pace strengthens your bond. He seems more at ease with you.",
                choices: []
            },
            turning_point: {
                content: "This moment feels like a turning point in your relationship. You both commit to working through challenges together.",
                choices: []
            },
            makes_things_worse: {
                content: "The heated discussion escalates, leading to hurt feelings. You know you need to find common ground.",
                choices: []
            },
            feel_relieved: {
                content: "You feel relieved after backing off. This allows for a fresh start in communication.",
                choices: []
            },
            still_unsettled: {
                content: "Even after backing off, an unsettling feeling lingers. You know you need to address deeper issues.",
                choices: []
            }
        },
        transitions: {
            // Add transitions here
            start: {
                content: "Your relationship is going well, but there's a shadow of a mystery from his past. You feel the need to explore it. Do you bring it up now or wait?",
                choices: [
                    { text: "Bring it up now", next: "bring_up_now" },
                    { text: "Wait for a better moment", next: "wait_better_moment" }
                ]
            },
            bring_up_now: {
                content: "You bring up the mystery. He seems startled but doesn’t dismiss it. How do you proceed?",
                choices: [
                    { text: "Press for details", next: "press_details" },
                    { text: "Reassure him it's okay to share", next: "reassure_share" }
                ]
            },
            wait_better_moment: {
                content: "You decide to wait for a better moment. Over the next few days, you notice he’s distracted more often. What do you do?",
                choices: [
                    { text: "Ask him directly about his distraction", next: "ask_distraction" },
                    { text: "Give him space", next: "give_space" }
                ]
            }
        }
    },
    
    hisArdhanghi: {
        title: "His Ardhanghi",
        content: "You’re forced into an arranged marriage with a powerful and enigmatic man. As you navigate life with him, you uncover layers of family secrets, hidden intentions, and a web of loyalty and betrayal.",
        choices: [
            { text: "Accept the marriage and try to adapt", next: "accept_marriage" },
            { text: "Refuse and confront your family", next: "confront_family" },
            { text: "Seek an ally within his family", next: "seek_ally" }
        ],
        nextSteps: {
            accept_marriage: {
                content: "You accept the marriage and try to adjust to your new life. However, your husband seems cold and distant. How do you approach him?",
                choices: [
                    { text: "Try to build trust and friendship", next: "build_trust" },
                    { text: "Keep your distance and observe", next: "observe_husband" },
                    { text: "Investigate his past discreetly", next: "investigate_past" }
                ]
            },
            confront_family: {
                content: "You confront your family, questioning their motives. They reveal the marriage is meant to protect the family’s honor. What will you do?",
                choices: [
                    { text: "Agree to the marriage reluctantly", next: "accept_marriage" },
                    { text: "Plan an escape", next: "plan_escape" },
                    { text: "Convince them to call off the marriage", next: "call_off_marriage" }
                ]
            },
            call_off_marriage: {
                content: "You try to convince your family to cancel the marriage, but they insist it's for your own safety. Feeling cornered, what do you do?",
                choices: [
                    { text: "Agree to the marriage under pressure", next: "accept_marriage" },
                    { text: "Escape on your own terms", next: "plan_escape" }
                ]
            },
            seek_ally: {
                content: "You try to find an ally within his family. His cousin seems approachable and willing to help. Do you trust them?",
                choices: [
                    { text: "Trust the cousin and confide", next: "trust_cousin" },
                    { text: "Remain cautious", next: "stay_cautious" },
                    { text: "Speak to his younger sister instead", next: "speak_to_sister" }
                ]
            },
            speak_to_sister: {
                content: "You decide to speak to his sister, who seems sympathetic. She warns you about family secrets but doesn’t give details. What will you do?",
                choices: [
                    { text: "Press her for details", next: "press_sister" },
                    { text: "Keep the conversation casual", next: "casual_conversation" }
                ]
            },
            press_sister: {
                content: "She reveals that there was an incident involving a previous marriage in the family. Do you investigate further?",
                choices: [
                    { text: "Investigate the family’s history", next: "family_history" },
                    { text: "Thank her and keep it in mind", next: "keep_in_mind" }
                ]
            },
            casual_conversation: {
                content: "You keep things casual, but she eventually opens up, hinting at family conflicts and advising caution.",
                choices: []
            },
            family_history: {
                content: "Your investigation uncovers rumors about the family. Your husband discovers you’re snooping. Do you explain yourself?",
                choices: [
                    { text: "Yes, explain why you’re curious", next: "explain_curiosity" },
                    { text: "No, deny everything", next: "deny_snooping" }
                ]
            },
            deny_snooping: {
                content: "You deny snooping, but he remains suspicious. You feel his gaze on you more often now.",
                choices: []
            },
            build_trust: {
                content: "Your attempts at building trust slowly start to soften your husband's attitude, but he remains reserved. Do you press him for more or wait?",
                choices: [
                    { text: "Press him to open up", next: "press_husband" },
                    { text: "Respect his privacy and be patient", next: "respect_privacy" },
                    { text: "Plan a gesture to show you care", next: "plan_gesture" }
                ]
            },
            plan_gesture: {
                content: "You plan a small surprise for him. He appreciates it, but you feel there’s still a barrier between you. Do you ask him directly about his feelings?",
                choices: [
                    { text: "Ask him about his feelings", next: "ask_feelings" },
                    { text: "Wait and let things progress naturally", next: "let_progress" }
                ]
            },
            let_progress: {
                content: "You let things unfold naturally. Over time, you find that he starts opening up to you. The end.",
                choices: []
            },
            observe_husband: {
                content: "You observe his behavior and notice his connection with another woman. Are they close, or is there a deeper story?",
                choices: [
                    { text: "Confront him about her", next: "confront_about_woman" },
                    { text: "Wait and gather more information", next: "gather_information" }
                ]
            },
            investigate_past: {
                content: "You investigate his past and find whispers of a tragic love story. He was once engaged to someone who mysteriously disappeared. Do you confront him about it?",
                choices: [
                    { text: "Ask him about his past", next: "ask_about_past" },
                    { text: "Keep it to yourself", next: "keep_secret" }
                ]
            },
            plan_escape: {
                content: "You plan an escape, but it’s risky. His family has eyes everywhere. Do you proceed with the plan?",
                choices: [
                    { text: "Proceed with the escape", next: "proceed_escape" },
                    { text: "Abandon the plan and adapt", next: "accept_marriage" },
                    { text: "Seek help from his family secretly", next: "seek_family_help" }
                ]
            },
            seek_family_help: {
                content: "You discreetly seek support from a family member, who agrees to help but warns of severe consequences. Do you proceed?",
                choices: [
                    { text: "Yes, take their help", next: "proceed_escape" },
                    { text: "No, withdraw your request", next: "accept_marriage" }
                ]
            },
            trust_cousin: {
                content: "The cousin provides you with insights about the family. You begin to understand their dynamics, but is the cousin fully trustworthy?",
                choices: [
                    { text: "Continue to confide in them", next: "confide_in_cousin" },
                    { text: "Limit what you share", next: "limit_sharing" }
                ]
            },
            stay_cautious: {
                content: "You keep your distance, but the cousin notices and asks if you need help. Do you open up or keep silent?",
                choices: [
                    { text: "Open up about your struggles", next: "confide_in_cousin" },
                    { text: "Remain silent and observe", next: "stay_silent" }
                ]
            },
            press_husband: {
                content: "He reveals fragments of his painful past, yet remains guarded. You feel he’s carrying a heavy burden. Do you offer him support?",
                choices: [
                    { text: "Offer him your support", next: "offer_support" },
                    { text: "Keep your emotions guarded", next: "guarded_emotions" }
                ]
            },
            confront_about_woman: {
                content: "He assures you she’s an old friend, but there’s tension in his words. Do you continue to question him?",
                choices: [
                    { text: "Press for more answers", next: "press_more_answers" },
                    { text: "Believe him", next: "accept_explanation" }
                ]
            },
            gather_information: {
                content: "You gather more information and find out the woman is connected to his past. Do you confront him or let it go?",
                choices: [
                    { text: "Confront him", next: "confront_about_woman" },
                    { text: "Let it go", next: "accept_explanation" }
                ]
            },
            ask_about_past: {
                content: "He shares his sorrow over losing his fiancée, and you sense he’s still haunted by it. Do you try to comfort him?",
                choices: [
                    { text: "Yes, offer comfort", next: "offer_comfort" },
                    { text: "Keep a respectful distance", next: "respect_distance" }
                ]
            },
            confide_in_cousin: {
                content: "The cousin becomes your confidant, but as you grow closer, you wonder if they have their own motives.",
                choices: [
                    { text: "Trust them completely", next: "trust_cousin_fully" },
                    { text: "Remain cautious", next: "stay_cautious" }
                ]
            },
            offer_support: {
                content: "By supporting each other, you both build a bond despite the initial distrust, creating a path to mutual respect.",
                choices: []
            }
        }
    },
    //LGBT stories
    arrangemarriage: {
        title: "Arrange Marriage to Claim You Mine",
        content: "You find yourself in an arranged marriage, torn between tradition and your own desires. As you navigate this journey, will you embrace love or fight against the constraints?",
        choices: [
            { text: "Embrace the idea of arranged marriage", next: "embrace_marriage" },
            { text: "Reject the marriage and express your feelings", next: "reject_marriage" },
            { text: "Seek to know your fiancé better", next: "know_fiancé" }
        ],
        nextSteps: {
            embrace_marriage: {
                content: "Embracing the marriage opens up new possibilities. You decide to make the best of the situation. What do you prioritize?",
                choices: [
                    { text: "Focus on building a strong relationship", next: "build_relationship" },
                    { text: "Explore your fiancé’s interests", next: "explore_interests" },
                    { text: "Plan a fun outing together", next: "plan_outing" }
                ]
            },
            reject_marriage: {
                content: "Rejecting the marriage leads to a confrontation with your family. How do you express your decision?",
                choices: [
                    { text: "Speak from the heart", next: "heartfelt_expression" },
                    { text: "List your reasons logically", next: "logical_reasons" }
                ]
            },
            know_fiancé: {
                content: "Wanting to know your fiancé better feels like a step forward. What approach do you take?",
                choices: [
                    { text: "Ask him about his dreams", next: "ask_dreams" },
                    { text: "Share your own aspirations", next: "share_aspirations" }
                ]
            },
            build_relationship: {
                content: "Building a strong relationship requires effort. Do you plan regular date nights?",
                choices: [
                    { text: "Yes, set a weekly date night", next: "weekly_date_night" },
                    { text: "No, keep things spontaneous", next: "spontaneous_dates" }
                ]
            },
            explore_interests: {
                content: "Exploring your fiancé’s interests reveals common hobbies. Do you suggest doing something together?",
                choices: [
                    { text: "Join a cooking class", next: "cooking_class" },
                    { text: "Attend a sports event", next: "sports_event" }
                ]
            },
            plan_outing: {
                content: "Planning an outing brings excitement. Where do you decide to go?",
                choices: [
                    { text: "A nearby amusement park", next: "amusement_park" },
                    { text: "A serene picnic by the lake", next: "picnic_lake" }
                ]
            },
            heartfelt_expression: {
                content: "Speaking from the heart leads to an emotional exchange. Your family listens intently. What do you want to say next?",
                choices: [
                    { text: "Share your dreams for the future", next: "share_dreams_future" },
                    { text: "Ask for their support in your decision", next: "ask_support" }
                ]
            },
            logical_reasons: {
                content: "Listing your reasons logically helps clarify your thoughts. Do you provide examples from your life?",
                choices: [
                    { text: "Yes, share specific experiences", next: "share_examples" },
                    { text: "No, keep it general", next: "general_reasons" }
                ]
            },
            ask_dreams: {
                content: "Asking about his dreams sparks a deeper connection. He shares his passion for travel. What do you say?",
                choices: [
                    { text: "Suggest a travel destination together", next: "travel_destination" },
                    { text: "Express your own travel dreams", next: "my_travel_dreams" }
                ]
            },
            share_aspirations: {
                content: "Sharing your aspirations inspires him. He responds with excitement. How do you want to proceed?",
                choices: [
                    { text: "Make a plan to achieve your goals together", next: "plan_goals" },
                    { text: "Encourage him to follow his own path", next: "encourage_path" }
                ]
            },
            weekly_date_night: {
                content: "Setting a weekly date night strengthens your bond. What do you plan for the first date?",
                choices: [
                    { text: "A romantic dinner", next: "romantic_dinner" },
                    { text: "A fun movie night", next: "movie_night" }
                ]
            },
            spontaneous_dates: {
                content: "Keeping things spontaneous adds excitement. Do you suggest a surprise outing?",
                choices: [
                    { text: "A surprise weekend trip", next: "weekend_trip" },
                    { text: "An unplanned dinner at a new restaurant", next: "new_restaurant" }
                ]
            },
            cooking_class: {
                content: "Joining a cooking class leads to laughter and teamwork. Do you enjoy the experience?",
                choices: [
                    { text: "Yes, it’s fun!", next: "enjoy_cooking" },
                    { text: "Not really, it’s challenging", next: "challenging_cooking" }
                ]
            },
            sports_event: {
                content: "Attending a sports event creates an electric atmosphere. Do you find yourself cheering together?",
                choices: [
                    { text: "Yes, it's exhilarating!", next: "exhilarating" },
                    { text: "No, it’s not my thing", next: "not_my_thing" }
                ]
            },
            amusement_park: {
                content: "The amusement park is filled with thrills. Which ride do you want to try first?",
                choices: [
                    { text: "The roller coaster", next: "roller_coaster" },
                    { text: "The Ferris wheel", next: "ferris_wheel" }
                ]
            },
            picnic_lake: {
                content: "A serene picnic by the lake allows for deep conversations. What do you want to discuss?",
                choices: [
                    { text: "Your dreams and aspirations", next: "dreams_aspirations" },
                    { text: "Your thoughts on marriage", next: "thoughts_marriage" }
                ]
            },
            share_dreams_future: {
                content: "Sharing your dreams for the future brings understanding. Your family begins to see your point of view.",
                choices: []
            },
            ask_support: {
                content: "Asking for their support opens a dialogue. They start to reconsider their stance on the marriage.",
                choices: []
            },
            share_examples: {
                content: "Sharing specific experiences resonates with your family. They begin to empathize with your feelings.",
                choices: []
            },
            general_reasons: {
                content: "Keeping it general helps maintain peace. They listen but remain skeptical. How do you respond?",
                choices: []
            },
            travel_destination: {
                content: "Suggesting a travel destination excites both of you. Where do you want to go?",
                choices: []
            },
            my_travel_dreams: {
                content: "Expressing your own travel dreams opens a new conversation. He seems intrigued. What do you want to do next?",
                choices: []
            },
            plan_goals: {
                content: "Making a plan to achieve your goals together creates a partnership. You discuss steps forward.",
                choices: []
            },
            encourage_path: {
                content: "Encouraging him to follow his own path deepens mutual respect. You feel a strong connection growing.",
                choices: []
            },
            romantic_dinner: {
                content: "A romantic dinner sets a perfect tone for your relationship. You both enjoy each other’s company.",
                choices: []
            },
            movie_night: {
                content: "A fun movie night leads to laughter and shared moments. You feel closer after the experience.",
                choices: []
            },
            weekend_trip: {
                content: "A surprise weekend trip creates lasting memories. You bond over shared adventures.",
                choices: []
            },
            new_restaurant: {
                content: "An unplanned dinner at a new restaurant adds excitement. The food sparks joy in your hearts.",
                choices: []
            },
            enjoy_cooking: {
                content: "Enjoying the cooking experience brings you closer. You decide to try more classes together.",
                choices: []
            },
            challenging_cooking: {
                content: "Finding the cooking class challenging creates a moment of vulnerability. You both laugh it off.",
                choices: []
            },
            exhilarating: {
                content: "Cheering together at the sports event strengthens your bond. You both share a love for excitement.",
                choices: []
            },
            not_my_thing: {
                content: "Feeling out of place at the sports event leads to a realization about your interests. How do you handle it?",
                choices: [
                    { text: "Communicate your feelings to him", next: "communicate_feelings" },
                    { text: "Just go along with it", next: "go_along" }
                ]
            },
            roller_coaster: {
                content: "Riding the roller coaster brings thrill and laughter. It becomes a memorable moment between you.",
                choices: []
            },
            ferris_wheel: {
                content: "The Ferris wheel provides a beautiful view and intimate conversation. What do you talk about?",
                choices: []
            },
            dreams_aspirations: {
                content: "Discussing your dreams and aspirations fosters understanding. You both feel more connected.",
                choices: []
            },
            thoughts_marriage: {
                content: "Sharing your thoughts on marriage leads to an important conversation about your values and hopes.",
                choices: []
            },
            communicate_feelings: {
                content: "Communicating your feelings opens up a productive dialogue. He appreciates your honesty.",
                choices: []
            },
            go_along: {
                content: "Going along with it helps maintain peace, but you feel the need to express yourself later.",
                choices: []
            }
        }
    },  
     muteMarriageStory: {
        title: "Mute's Marriage",
        content: "In a world where communication is key, you've been thrust into an arranged marriage with someone who cannot speak. As you navigate the challenges and joys of this unique relationship, how will you build your bond?",
        choices: [
            { text: "Embrace the marriage and learn to communicate differently", next: "embrace_marriage" },
            { text: "Resist the marriage and seek freedom", next: "resist_marriage" },
            { text: "Try to understand your partner's feelings", next: "understand_partner" },
            { text: "Seek advice from friends about the marriage", next: "seek_advice" }
        ],
        nextSteps: {
            embrace_marriage: {
                content: "Embracing the marriage opens up new ways to connect. What method of communication do you prioritize?",
                choices: [
                    { text: "Learn sign language together", next: "learn_sign_language" },
                    { text: "Use written notes to share thoughts", next: "written_notes" },
                    { text: "Develop a unique way of communicating", next: "unique_communication" },
                    { text: "Incorporate gestures and expressions", next: "gestures_expressions" }
                ]
            },
            resist_marriage: {
                content: "Resisting the marriage leads to conflict with your family. How do you express your feelings?",
                choices: [
                    { text: "Share your desire for independence", next: "desire_independence" },
                    { text: "Ask for time to think it over", next: "ask_time" },
                    { text: "Talk to your partner about your feelings", next: "talk_partner_resist" }
                ]
            },
            understand_partner: {
                content: "Trying to understand your partner's feelings fosters empathy. How do you approach him?",
                choices: [
                    { text: "Ask him about his life experiences", next: "ask_experiences" },
                    { text: "Show support through actions", next: "support_actions" },
                    { text: "Encourage him to share his thoughts", next: "encourage_sharing" }
                ]
            },
            seek_advice: {
                content: "Seeking advice from friends helps clarify your thoughts. What do they suggest?",
                choices: [
                    { text: "Try to adapt and make the best of it", next: "adapt_best" },
                    { text: "Explore options to delay the marriage", next: "delay_marriage" },
                    { text: "Consider talking to your partner more openly", next: "open_dialogue" }
                ]
            },
            learn_sign_language: {
                content: "Learning sign language together creates a bond of trust. Do you find it challenging?",
                choices: [
                    { text: "Yes, but it's worth it!", next: "worth_it" },
                    { text: "No, it's surprisingly easy", next: "surprisingly_easy" },
                    { text: "Seek a tutor to help you both", next: "seek_tutor" }
                ]
            },
            written_notes: {
                content: "Using written notes allows for heartfelt communication. What do you write first?",
                choices: [
                    { text: "A message of love and support", next: "love_message" },
                    { text: "Questions about his feelings", next: "questions_feelings" },
                    { text: "Daily updates about your day", next: "daily_updates" }
                ]
            },
            unique_communication: {
                content: "Developing a unique way of communicating strengthens your connection. Do you feel more bonded?",
                choices: [
                    { text: "Yes, it feels special", next: "feels_special" },
                    { text: "Not really, I want more clarity", next: "want_clarity" },
                    { text: "Consider creating a communication code", next: "create_code" }
                ]
            },
            gestures_expressions: {
                content: "Incorporating gestures and expressions helps convey emotions. How do you practice this?",
                choices: [
                    { text: "Create fun games to express feelings", next: "fun_games" },
                    { text: "Use art to communicate visually", next: "art_communication" }
                ]
            },
            desire_independence: {
                content: "Sharing your desire for independence leads to a heartfelt conversation with your family. What do you want them to understand?",
                choices: [
                    { text: "You need to find your own path", next: "find_own_path" },
                    { text: "You want to explore your feelings first", next: "explore_feelings" },
                    { text: "Your happiness is important too", next: "happiness_important" }
                ]
            },
            ask_time: {
                content: "Asking for time to think shows your family you care about the decision. They agree to give you space. What do you do next?",
                choices: [
                    { text: "Reflect on your feelings about marriage", next: "reflect_feelings" },
                    { text: "Talk to your partner about your concerns", next: "talk_partner" },
                    { text: "Spend time with friends to distract yourself", next: "distract_friends" }
                ]
            },
            talk_partner_resist: {
                content: "Talking to your partner about your feelings leads to a deep conversation. How does he respond?",
                choices: [
                    { text: "He listens intently and seems understanding", next: "intently_listening" },
                    { text: "He shows signs of frustration", next: "frustration" }
                ]
            },
            ask_experiences: {
                content: "Asking about his life experiences opens a window into his world. He seems grateful for your interest. What do you want to know more about?",
                choices: [
                    { text: "His childhood", next: "childhood" },
                    { text: "His dreams for the future", next: "dreams_future" },
                    { text: "His hobbies and interests", next: "hobbies_interests" }
                ]
            },
            support_actions: {
                content: "Showing support through actions builds trust. How do you choose to support him?",
                choices: [
                    { text: "Help him with daily tasks", next: "help_tasks" },
                    { text: "Encourage him to express himself creatively", next: "express_creatively" },
                    { text: "Join him in his hobbies", next: "join_hobbies" }
                ]
            },
            encourage_sharing: {
                content: "Encouraging him to share his thoughts shows you care. How do you create a safe space for him?",
                choices: [
                    { text: "Set aside time each day for conversations", next: "daily_conversations" },
                    { text: "Create a comfortable environment", next: "comfortable_environment" }
                ]
            },
            adapt_best: {
                content: "Adapting to the situation helps you both. What do you focus on improving?",
                choices: [
                    { text: "Create a daily routine together", next: "daily_routine" },
                    { text: "Plan fun activities to bond", next: "fun_activities" }
                ]
            },
            delay_marriage: {
                content: "Exploring options to delay the marriage gives you breathing room. How do you approach your family?",
                choices: [
                    { text: "Request a short postponement", next: "postponement" },
                    { text: "Suggest taking time to know each other better", next: "know_each_other" }
                ]
            },
            open_dialogue: {
                content: "Talking openly with your partner leads to a stronger understanding. What topics do you discuss?",
                choices: [
                    { text: "Your expectations for the marriage", next: "expectations" },
                    { text: "His feelings about being mute", next: "feelings_mute" }
                ]
            },
            worth_it: {
                content: "The challenges of learning sign language feel rewarding. Your connection deepens. Do you want to plan a special date?",
                choices: [
                    { text: "Yes, a romantic picnic", next: "romantic_picnic" },
                    { text: "No, focus on daily life for now", next: "focus_daily" },
                    { text: "Invite friends for a fun gathering", next: "fun_gathering" }
                ]
            },
            surprisingly_easy: {
                content: "Finding it surprisingly easy to learn sign language boosts your confidence. Do you want to teach others?",
                choices: [
                    { text: "Yes, organize a class", next: "organize_class" },
                    { text: "No, keep it private for now", next: "keep_private" }
                ]
            },
            seek_tutor: {
                content: "Seeking a tutor helps you both learn more effectively. How do you find a tutor?",
                choices: [
                    { text: "Look online for local classes", next: "online_classes" },
                    { text: "Ask for recommendations from friends", next: "recommendations" }
                ]
            },
            daily_updates: {
                content: "Writing daily updates helps you stay connected. Do you enjoy this new form of communication?",
                choices: []
            },
            create_code: {
                content: "Creating a communication code feels innovative. What do you include in your code?",
                choices: []
            },
            fun_games: {
                content: "Creating fun games to express feelings brings laughter into your relationship. What game do you create?",
                choices: []
            },
            art_communication: {
                content: "Using art to communicate visually allows for creative expression. Do you collaborate on art pieces?",
                choices: []
            },
            find_own_path: {
                content: "Your family listens to your concerns. How do you plan to find your own path?",
                choices: []
            },
            explore_feelings: {
                content: "Exploring your feelings takes time. What actions do you take during this period?",
                choices: []
            },
            happiness_important: {
                content: "Emphasizing your happiness leads to a heartfelt discussion. How do you express your needs?",
                choices: []
            },
            reflect_feelings: {
                content: "Reflecting on your feelings helps clarify your thoughts. Do you journal your thoughts?",
                choices: []
            },
            talk_partner: {
                content: "Talking to your partner about your feelings strengthens your connection. How does he react?",
                choices: []
            },
            distract_friends: {
                content: "Spending time with friends distracts you from your worries. Do they offer advice or just comfort?",
                choices: []
            },
            intently_listening: {
                content: "He listens intently and seems understanding. This opens the door for deeper discussions. What do you want to explore next?",
                choices: []
            },
            frustration: {
                content: "He shows signs of frustration. How do you handle this situation?",
                choices: []
            },
            childhood: {
                content: "Learning about his childhood helps you understand him better. What aspects of his past intrigue you?",
                choices: []
            },
            dreams_future: {
                content: "Discussing dreams for the future ignites hope. What aspirations do you share?",
                choices: []
            },
            hobbies_interests: {
                content: "Finding common hobbies brings you closer. What activities do you enjoy together?",
                choices: []
            },
            help_tasks: {
                content: "Helping him with daily tasks shows your support. What tasks do you assist with?",
                choices: []
            },
            express_creatively: {
                content: "Encouraging him to express himself creatively fosters connection. What creative outlet do you explore?",
                choices: []
            },
            join_hobbies: {
                content: "Joining him in his hobbies strengthens your bond. What activity do you both enjoy the most?",
                choices: []
            },
            daily_routine: {
                content: "Creating a daily routine helps build structure. What elements do you include in your routine?",
                choices: []
            },
            fun_activities: {
                content: "Planning fun activities brightens your days together. What type of activities do you organize?",
                choices: []
            },
            postponement: {
                content: "Requesting a postponement is met with mixed reactions. How do you handle the situation?",
                choices: []
            },
            know_each_other: {
                content: "Suggesting to know each other better leads to exciting revelations. What do you want to discover first?",
                choices: []
            },
            expectations: {
                content: "Discussing expectations clarifies your roles. What important expectations do you address?",
                choices: []
            },
            feelings_mute: {
                content: "Opening up about feelings related to being mute creates a deeper connection. How do you express your thoughts?",
                choices: []
            },
            romantic_picnic: {
                content: "Planning a romantic picnic allows you both to unwind. What special touches do you add to make it memorable?",
                choices: []
            },
            focus_daily: {
                content: "Focusing on daily life strengthens your bond. How do you make the most of each day?",
                choices: []
            },
            fun_gathering: {
                content: "Inviting friends for a gathering creates a lively atmosphere. What activities do you plan for your guests?",
                choices: []
            },
            organize_class: {
                content: "Organizing a class to teach sign language brings the community together. How do you promote the class?",
                choices: []
            },
            keep_private: {
                content: "Deciding to keep your learning private allows for a more personal connection. How do you feel about this choice?",
                choices: []
            },
            online_classes: {
                content: "Finding online classes opens up new learning opportunities. What platform do you choose?",
                choices: []
            },
            recommendations: {
                content: "Getting recommendations helps you find a great tutor. How do you feel about starting lessons?",
                choices: []
            }
        }
    }, 
    innocentWifeStory:{
        title: "My Innocent Wife",
        content: "You've married a woman whose innocence is both endearing and puzzling. As you navigate life together, you begin to uncover layers to her personality and past. How will you approach your relationship?",
        choices: [
            { text: "Support her and nurture her innocence", next: "support_innocence" },
            { text: "Challenge her to see the world differently", next: "challenge_worldview" },
            { text: "Investigate her past to understand her better", next: "investigate_past" },
            { text: "Introduce her to your friends for a broader perspective", next: "introduce_friends" }
        ],
        nextSteps: {
            support_innocence: {
                content: "You choose to support her innocence, creating a safe environment. How do you express your support?",
                choices: [
                    { text: "Plan activities that foster trust", next: "trust_activities" },
                    { text: "Encourage her to share her thoughts", next: "encourage_sharing" },
                    { text: "Help her explore new experiences", next: "explore_experiences" }
                ]
            },
            challenge_worldview: {
                content: "Challenging her worldview leads to deep conversations. How do you present your perspective?",
                choices: [
                    { text: "Share your life experiences", next: "share_experiences" },
                    { text: "Encourage her to read different viewpoints", next: "encourage_reading" },
                    { text: "Discuss societal issues together", next: "discuss_issues" }
                ]
            },
            investigate_past: {
                content: "Investigating her past reveals surprising secrets. How do you approach the topic with her?",
                choices: [
                    { text: "Gently ask about her childhood", next: "ask_childhood" },
                    { text: "Be direct about your curiosity", next: "direct_curiosity" },
                    { text: "Talk to her friends for insight", next: "talk_friends" }
                ]
            },
            introduce_friends: {
                content: "Introducing her to your friends offers new perspectives. How do your friends react to her?",
                choices: [
                    { text: "They embrace her innocence", next: "friends_embrace" },
                    { text: "They question her naivety", next: "friends_question" },
                    { text: "They try to help her loosen up", next: "help_loosen_up" }
                ]
            },
            trust_activities: {
                content: "Planning activities that foster trust creates special moments. What activity do you choose?",
                choices: [
                    { text: "A weekend getaway", next: "weekend_getaway" },
                    { text: "A cooking class together", next: "cooking_class" },
                    { text: "A romantic picnic in the park", next: "romantic_picnic" }
                ]
            },
            encourage_sharing: {
                content: "Encouraging her to share her thoughts helps strengthen your bond. What do you ask her about?",
                choices: [
                    { text: "Her dreams and aspirations", next: "dreams_aspirations" },
                    { text: "Her favorite memories", next: "favorite_memories" },
                    { text: "Her fears and worries", next: "fears_worries" }
                ]
            },
            explore_experiences: {
                content: "Helping her explore new experiences broadens her horizons. What do you introduce her to?",
                choices: [
                    { text: "Art and culture events", next: "art_events" },
                    { text: "Traveling to new places", next: "travel_new_places" },
                    { text: "Adventure sports", next: "adventure_sports" }
                ]
            },
            share_experiences: {
                content: "Sharing your life experiences helps her understand the world better. What story do you share?",
                choices: [
                    { text: "A challenging moment from your past", next: "challenging_moment" },
                    { text: "A funny incident that taught you a lesson", next: "funny_incident" },
                    { text: "A success story that inspired you", next: "success_story" }
                ]
            },
            encourage_reading: {
                content: "Encouraging her to read different viewpoints expands her knowledge. What type of material do you suggest?",
                choices: [
                    { text: "Novels that explore complex themes", next: "novels_themes" },
                    { text: "Articles on current events", next: "articles_events" },
                    { text: "Self-help books for personal growth", next: "self_help_books" }
                ]
            },
            discuss_issues: {
                content: "Discussing societal issues together opens her eyes to the world. What topic do you choose?",
                choices: [
                    { text: "Inequality and social justice", next: "inequality_justice" },
                    { text: "Environmental challenges", next: "environmental_challenges" },
                    { text: "Mental health awareness", next: "mental_health" }
                ]
            },
            ask_childhood: {
                content: "Gently asking about her childhood leads to heartfelt revelations. What does she share?",
                choices: [
                    { text: "Her happiest childhood memory", next: "happiest_memory" },
                    { text: "A difficult moment she overcame", next: "difficult_moment" },
                    { text: "Her dreams as a child", next: "childhood_dreams" }
                ]
            },
            direct_curiosity: {
                content: "Being direct about your curiosity surprises her. How does she respond?",
                choices: [
                    { text: "She opens up about her past", next: "opens_up" },
                    { text: "She feels defensive and withdraws", next: "withdraws" }
                ]
            },
            talk_friends: {
                content: "Talking to her friends reveals different sides of her personality. What do they tell you?",
                choices: [
                    { text: "Stories that highlight her kindness", next: "kindness_stories" },
                    { text: "Details about her struggles", next: "struggles_details" },
                    { text: "Their perspective on her innocence", next: "innocence_perspective" }
                ]
            },
            friends_embrace: {
                content: "Your friends embrace her innocence, sparking interesting conversations. What do you all discuss?",
                choices: [
                    { text: "Her unique perspective on life", next: "unique_perspective" },
                    { text: "Funny anecdotes about her", next: "funny_anecdotes" },
                    { text: "Ways to support her growth", next: "support_growth" }
                ]
            },
            friends_question: {
                content: "Your friends question her naivety, creating tension. How do you handle their skepticism?",
                choices: [
                    { text: "Defend her character fiercely", next: "defend_character" },
                    { text: "Encourage them to get to know her", next: "encourage_get_to_know" }
                ]
            },
            help_loosen_up: {
                content: "Your friends try to help her loosen up, leading to playful interactions. What activity do they suggest?",
                choices: [
                    { text: "A fun game night", next: "game_night" },
                    { text: "A group outing", next: "group_outing" }
                ]
            },
            weekend_getaway: {
                content: "Planning a weekend getaway allows for relaxation. Where do you choose to go?",
                choices: [
                    { text: "A beach resort", next: "beach_resort" },
                    { text: "A cozy cabin in the mountains", next: "cabin_mountains" },
                    { text: "A vibrant city for exploration", next: "city_exploration" }
                ]
            },
            cooking_class: {
                content: "Attending a cooking class together creates fun memories. What dish do you choose to learn?",
                choices: [
                    { text: "Italian cuisine", next: "italian_cuisine" },
                    { text: "Sushi making", next: "sushi_making" },
                    { text: "Pastry baking", next: "pastry_baking" }
                ]
            },
            romantic_picnic: {
                content: "A romantic picnic sets the stage for intimacy. What do you pack for the picnic?",
                choices: [
                    { text: "Her favorite foods", next: "favorite_foods" },
                    { text: "A heartfelt letter", next: "heartfelt_letter" },
                    { text: "Games to play together", next: "games_to_play" }
                ]
            },
            dreams_aspirations: {
                content: "Talking about her dreams and aspirations opens a dialogue about her future. What does she express?",
                choices: []
            },
            favorite_memories: {
                content: "Sharing favorite memories brings laughter. What story makes her smile the most?",
                choices: []
            },
            fears_worries: {
                content: "Discussing her fears and worries reveals her vulnerabilities. How do you respond?",
                choices: []
            },
            art_events: {
                content: "Introducing her to art and culture events broadens her interests. What event do you attend?",
                choices: []
            },
            travel_new_places: {
                content: "Traveling to new places creates unforgettable experiences. Where do you want to take her first?",
                choices: []
            },
            adventure_sports: {
                content: "Engaging in adventure sports adds excitement to your lives. What sport do you choose?",
                choices: []
            },
            challenging_moment: {
                content: "Sharing a challenging moment from your past allows her to see your resilience. How does she react?",
                choices: []
            },
            funny_incident: {
                content: "A funny incident brings joy to the conversation. What lesson does it teach?",
                choices: []
            },
            success_story: {
                content: "Sharing a success story inspires her. What future goals does it encourage her to set?",
                choices: []
            },
            novels_themes: {
                content: "Suggesting novels with complex themes sparks her interest. What genre do you focus on?",
                choices: []
            },
            articles_events: {
                content: "Recommending articles on current events opens her eyes to societal issues. What topic do you choose?",
                choices: []
            },
            self_help_books: {
                content: "Self-help books for personal growth inspire her. What specific book do you recommend?",
                choices: []
            },
            inequality_justice: {
                content: "Discussing inequality and social justice leads to a passionate debate. How do you navigate the conversation?",
                choices: []
            },
            environmental_challenges: {
                content: "Talking about environmental challenges sparks her curiosity. What actions do you suggest she take?",
                choices: []
            },
            mental_health: {
                content: "Focusing on mental health awareness resonates with her. How do you support her journey?",
                choices: []
            },
            happiest_memory: {
                content: "Her happiest memory shows her optimism. How does it affect your view of her?",
                choices: []
            },
            difficult_moment: {
                content: "Her story about a difficult moment reveals her strength. What do you admire most about her?",
                choices: []
            },
            childhood_dreams: {
                content: "Discussing her childhood dreams inspires her. What dream do you encourage her to pursue?",
                choices: []
            },
            opens_up: {
                content: "She opens up about her past, creating a deeper bond. What do you want to do next?",
                choices: []
            },
            withdraws: {
                content: "She feels defensive and withdraws. How do you address her feelings?",
                choices: []
            },
            kindness_stories: {
                content: "Her friends share stories that highlight her kindness. How does this influence your perception?",
                choices: []
            },
            struggles_details: {
                content: "Details about her struggles reveal her resilience. How do you respond?",
                choices: []
            },
            innocence_perspective: {
                content: "Their perspective on her innocence changes how you view her. How do you convey your thoughts to her?",
                choices: []
            },
            unique_perspective: {
                content: "Conversations about her unique perspective on life lead to insights. What do you learn from her?",
                choices: []
            },
            funny_anecdotes: {
                content: "Funny anecdotes about her bring lightheartedness. What story do you find most amusing?",
                choices: []
            },
            support_growth: {
                content: "Discussing ways to support her growth leads to action. What steps do you take?",
                choices: []
            },
            defend_character: {
                content: "Defending her character creates tension with your friends. How do you resolve this?",
                choices: []
            },
            encourage_get_to_know: {
                content: "Encouraging your friends to get to know her fosters a positive atmosphere. How do you facilitate this?",
                choices: []
            },
            game_night: {
                content: "A fun game night creates laughter. What games do you choose to play?",
                choices: []
            },
            group_outing: {
                content: "A group outing strengthens bonds. Where do you decide to go?",
                choices: []
            },
            beach_resort: {
                content: "A beach resort getaway provides relaxation. What activities do you plan for the trip?",
                choices: []
            },
            cabin_mountains: {
                content: "A cozy cabin in the mountains allows for intimacy. What do you do to make the most of it?",
                choices: []
            },
            city_exploration: {
                content: "A vibrant city exploration leads to fun adventures. What sights do you prioritize?",
                choices: []
            },
            italian_cuisine: {
                content: "Learning to cook Italian cuisine leads to delicious meals. What dish do you hope to master?",
                choices: []
            },
            sushi_making: {
                content: "Sushi making challenges your culinary skills. What ingredients do you choose?",
                choices: []
            },
            pastry_baking: {
                content: "Baking pastries together brings sweetness to your bond. What pastry do you create?",
                choices: []
            },
            favorite_foods: {
                content: "Packing her favorite foods shows thoughtfulness. How do you present the picnic?",
                choices: []
            },
            heartfelt_letter: {
                content: "Writing a heartfelt letter adds a personal touch. What message do you convey?",
                choices: []
            },
            games_to_play: {
                content: "Including games in your picnic enhances fun. What game do you bring?",
                choices: []
            }
        }
    },  
    // Fantasy Stories
    dragonsLair: {
        title: "The Dragon's Lair",
        content: "You find yourself at the entrance of a dark cave, rumored to be the home of a fierce dragon. What do you do?",
        choices: [
            { text: "Enter the cave", next: "enter_cave" },
            { text: "Camp outside", next: "camp_outside" }
        ],
        nextSteps: {
            enter_cave: {
                content: "Inside the cave, you see the dragon sleeping. Do you attack, sneak past it, or try to steal some treasure quietly?",
                choices: [
                    { text: "Fight the dragon", next: "fight_dragon" },
                    { text: "Sneak past", next: "sneak_past" },
                    { text: "Steal treasure quietly", next: "steal_treasure" }
                ]
            },
            camp_outside: {
                content: "You set up camp outside the cave, but the dragon emerges and notices you. Do you run, try to talk to the dragon, or hide?",
                choices: [
                    { text: "Run away", next: "run_away" },
                    { text: "Talk to the dragon", next: "talk_dragon" },
                    { text: "Hide", next: "hide_from_dragon" }
                ]
            },
            fight_dragon: {
                content: "You bravely confront the dragon in battle. Do you use magic, a weapon, or a shield to defend yourself?",
                choices: [
                    { text: "Use magic", next: "use_magic" },
                    { text: "Use a weapon", next: "use_weapon" },
                    { text: "Defend with shield", next: "use_shield" }
                ]
            },
            sneak_past: {
                content: "You successfully sneak past the dragon and find the treasure room. Do you take only a small amount, a moderate amount, or try to take everything?",
                choices: [
                    { text: "Take a small amount", next: "small_treasure" },
                    { text: "Take a moderate amount", next: "moderate_treasure" },
                    { text: "Take everything", next: "take_all_treasure" }
                ]
            },
            steal_treasure: {
                content: "You attempt to quietly take some treasure. Suddenly, the dragon stirs. Do you stay very still, drop the treasure and run, or try to talk your way out?",
                choices: [
                    { text: "Stay very still", next: "stay_still" },
                    { text: "Drop and run", next: "drop_and_run" },
                    { text: "Talk your way out", next: "talk_your_way_out" }
                ]
            },
            run_away: {
                content: "You escape, but are left wondering about the dragon’s treasures. The end.",
                choices: []
            },
            talk_dragon: {
                content: "The dragon is intrigued by your bravery. It offers you a challenge. Do you accept the dragon's challenge or leave?",
                choices: [
                    { text: "Accept challenge", next: "accept_challenge" },
                    { text: "Leave peacefully", next: "leave_peacefully" }
                ]
            },
            hide_from_dragon: {
                content: "You hide, but the dragon’s keen senses find you. It decides to keep you as a ‘guest’ in its lair. The end.",
                choices: []
            },
            use_magic: {
                content: "Your magic weakens the dragon. It offers you a truce. Do you accept or finish it off?",
                choices: [
                    { text: "Accept truce", next: "accept_truce" },
                    { text: "Finish it off", next: "finish_dragon" }
                ]
            },
            use_weapon: {
                content: "With skill and bravery, you manage to wound the dragon. It retreats, leaving its treasure behind.",
                choices: []
            },
            use_shield: {
                content: "Your shield holds off the dragon’s fiery breath, but you realize it’s too strong to defeat. Do you retreat or surrender?",
                choices: [
                    { text: "Retreat", next: "retreat" },
                    { text: "Surrender", next: "surrender" }
                ]
            },
            small_treasure: {
                content: "You take a small amount and escape without waking the dragon. You live a modest but comfortable life.",
                choices: []
            },
            moderate_treasure: {
                content: "You manage to escape with a generous portion of treasure. However, the dragon curses you, and you must constantly evade its wrath.",
                choices: []
            },
            take_all_treasure: {
                content: "Greed overtakes you, and you try to take everything. The dragon awakens, and you are never seen again.",
                choices: []
            },
            stay_still: {
                content: "The dragon settles back down. You manage to escape with a small portion of treasure.",
                choices: []
            },
            drop_and_run: {
                content: "You drop the treasure and escape, unharmed but empty-handed.",
                choices: []
            },
            talk_your_way_out: {
                content: "The dragon, amused, allows you to leave with a small prize.",
                choices: []
            },
            accept_challenge: {
                content: "The dragon challenges you to a riddle contest. You win, and it grants you a magical gem from its hoard.",
                choices: []
            },
            leave_peacefully: {
                content: "You leave the cave, thankful for your life and the adventure.",
                choices: []
            },
            accept_truce: {
                content: "The dragon offers you a small part of its treasure in exchange for peace. You accept and leave as allies.",
                choices: []
            },
            finish_dragon: {
                content: "You defeat the dragon and claim all its treasures. You are now a legendary dragon slayer!",
                choices: []
            },
            retreat: {
                content: "You retreat from the cave, choosing to live and fight another day.",
                choices: []
            },
            surrender: {
                content: "The dragon accepts your surrender and, surprisingly, offers you a place as its apprentice.",
                choices: []
            }
        }
    },
    
    
    enchantedForest: {
        title: "The Enchanted Forest",
        content: "You find yourself at the edge of an enchanted forest. The air is thick with magic, and you sense unseen eyes watching you. What do you do?",
        choices: [
            { text: "Enter the forest", next: "enter_forest" },
            { text: "Follow the river beside the forest", next: "follow_river" },
            { text: "Set up camp at the forest edge", next: "camp_edge" }
        ],
        // backgroundImage: 'url("fantasy2.webp")',
        nextSteps: {
            enter_forest: {
                content: "As you enter, the trees seem to close in around you, and the path splits in two. Do you follow the winding path or the straight path?",
                choices: [
                    { text: "Follow the winding path", next: "winding_path" },
                    { text: "Follow the straight path", next: "straight_path" }
                ]
            },
            follow_river: {
                content: "The river leads you to a sparkling waterfall with a hidden cave behind it. Do you explore the cave or swim in the enchanted waters?",
                choices: [
                    { text: "Explore the cave", next: "explore_cave" },
                    { text: "Swim in the enchanted waters", next: "swim_waters" }
                ]
            },
            camp_edge: {
                content: "As night falls, strange lights appear in the forest. Do you investigate the lights or stay by your campfire?",
                choices: [
                    { text: "Investigate the lights", next: "investigate_lights" },
                    { text: "Stay by the campfire", next: "stay_campfire" }
                ]
            },
            winding_path: {
                content: "You follow the winding path and encounter a wise old owl who offers to guide you. Do you accept the owl's guidance or continue alone?",
                choices: [
                    { text: "Accept guidance", next: "accept_guidance" },
                    { text: "Continue alone", next: "continue_alone" }
                ]
            },
            straight_path: {
                content: "The straight path leads you to a grove of magical flowers. Do you pick a flower or leave them untouched?",
                choices: [
                    { text: "Pick a flower", next: "pick_flower" },
                    { text: "Leave them untouched", next: "leave_flowers" }
                ]
            },
            explore_cave: {
                content: "Inside the cave, you find a hidden treasure chest. Do you open the chest or leave it undisturbed?",
                choices: [
                    { text: "Open the chest", next: "open_chest" },
                    { text: "Leave it undisturbed", next: "leave_chest" }
                ]
            },
            swim_waters: {
                content: "The enchanted waters grant you magical powers. Do you use them to protect the forest or keep them for yourself?",
                choices: [
                    { text: "Protect the forest", next: "protect_forest" },
                    { text: "Keep powers for yourself", next: "keep_powers" }
                ]
            },
            investigate_lights: {
                content: "You find that the lights are dancing faeries who offer you a wish. Do you wish for wisdom, wealth, or adventure?",
                choices: [
                    { text: "Wish for wisdom", next: "wish_wisdom" },
                    { text: "Wish for wealth", next: "wish_wealth" },
                    { text: "Wish for adventure", next: "wish_adventure" }
                ]
            },
            stay_campfire: {
                content: "A mysterious traveler joins you by the campfire and shares tales of the forest. Do you trust them and follow their advice to find a hidden glade, or stay put?",
                choices: [
                    { text: "Follow advice", next: "follow_advice" },
                    { text: "Stay put", next: "stay_put" }
                ]
            },
            accept_guidance: {
                content: "The owl guides you to an ancient tree with magical runes. Do you read the runes or ignore them?",
                choices: [
                    { text: "Read the runes", next: "read_runes" },
                    { text: "Ignore the runes", next: "ignore_runes" }
                ]
            },
            continue_alone: {
                content: "You lose your way and stumble upon a hidden glade where time stands still. You’re trapped in the eternal magic of the forest.",
                choices: []
            },
            pick_flower: {
                content: "The flower grants you a vision of a hidden forest treasure. Do you follow the vision or ignore it?",
                choices: [
                    { text: "Follow the vision", next: "follow_vision" },
                    { text: "Ignore the vision", next: "ignore_vision" }
                ]
            },
            leave_flowers: {
                content: "The flowers thank you with a magical blessing, and you safely find your way out of the forest.",
                choices: []
            },
            open_chest: {
                content: "The chest contains a mysterious artifact. Do you take it or leave it?",
                choices: [
                    { text: "Take the artifact", next: "take_artifact" },
                    { text: "Leave the artifact", next: "leave_artifact" }
                ]
            },
            leave_chest: {
                content: "You leave the treasure undisturbed, and a hidden door opens, leading you to safety.",
                choices: []
            },
            protect_forest: {
                content: "Your magic helps protect the forest, and the creatures of the forest honor you as a guardian.",
                choices: []
            },
            keep_powers: {
                content: "Keeping the powers for yourself, you become known as a powerful sorcerer, but at the cost of losing your way back.",
                choices: []
            },
            wish_wisdom: {
                content: "The faeries grant you wisdom, and you find your true purpose in life.",
                choices: []
            },
            wish_wealth: {
                content: "Your wish for wealth is granted, but you are forever bound to the faeries’ service.",
                choices: []
            },
            wish_adventure: {
                content: "You are taken to a new magical realm for endless adventures.",
                choices: []
            },
            follow_advice: {
                content: "You follow the traveler's advice and find a hidden glade filled with ancient knowledge.",
                choices: []
            },
            stay_put: {
                content: "You remain safe by the campfire, and the forest grants you a peaceful night.",
                choices: []
            },
            read_runes: {
                content: "The runes grant you insight into the forest's magic, and you become its protector.",
                choices: []
            },
            ignore_runes: {
                content: "You ignore the runes, but the forest guides you safely out, respecting your choice.",
                choices: []
            },
            follow_vision: {
                content: "The vision leads you to a hidden treasure. You become a legend in the village for your bravery.",
                choices: []
            },
            ignore_vision: {
                content: "You ignore the vision and find peace in living simply.",
                choices: []
            },
            take_artifact: {
                content: "The artifact grants you great power, but you’re bound to the forest forever.",
                choices: []
            },
            leave_artifact: {
                content: "You leave the artifact undisturbed and find your way back safely.",
                choices: []
            }
        }
    }
    ,
    // Add to the existing stories object within the crownOfShadows story
crownOfShadows: {
    title: "Crown of Shadows",
    content: "You uncover an ancient prophecy foretelling the rise of a dark kingdom. In a shadowy forest, you find the cursed Crown of Shadows. What do you do?",
    choices: [
        { text: "Put on the crown", next: "wear_crown" },
        { text: "Take the crown to a wise elder", next: "seek_elder" }
    ],
    // backgroundImage: 'url("fantasy3.jpeg")',
    nextSteps: {
        wear_crown: {
            content: "As you place the crown on your head, shadows surround you. Do you embrace the darkness or resist it?",
            choices: [
                { text: "Embrace the darkness", next: "embrace_darkness" },
                { text: "Resist the shadows", next: "resist_shadows" }
            ]
        },
        seek_elder: {
            content: "The elder warns you of the crown’s curse. They suggest you destroy it in a sacred fire. Do you agree?",
            choices: [
                { text: "Destroy the crown", next: "destroy_crown" },
                { text: "Keep the crown", next: "keep_crown" }
            ]
        },
        embrace_darkness: {
            content: "You are transformed into the ruler of the dark kingdom. The shadows obey your command. Do you establish your rule over the kingdom or seek to expand your power?",
            choices: [
                { text: "Rule the dark kingdom", next: "rule_kingdom" },
                { text: "Expand your power", next: "expand_power" }
            ]
        },
        rule_kingdom: {
            content: "You rule the dark kingdom justly, and peace is restored under your reign. However, a resistance begins to form. Do you confront the resistance or attempt to negotiate?",
            choices: [
                { text: "Confront the resistance", next: "confront_resistance" },
                { text: "Attempt to negotiate", next: "negotiate_resistance" }
            ]
        },
        expand_power: {
            content: "You decide to expand beyond the dark kingdom, setting your sights on neighboring lands. As your influence grows, other kingdoms take notice. Do you march forward or form alliances?",
            choices: [
                { text: "March forward", next: "march_forward" },
                { text: "Form alliances", next: "form_alliances" }
            ]
        },
        confront_resistance: {
            content: "You crush the resistance, but at great cost to your people. The dark kingdom grows weaker. Your reign is at risk. ",
            choices: []
        },
        negotiate_resistance: {
            content: "You successfully negotiate peace, and the kingdom prospers under your balanced rule. You are remembered as a wise and powerful ruler. ",
            choices: []
        },
        march_forward: {
            content: "You conquer new lands, but the shadows grow restless and begin to turn against you. Do you try to control them or release them?",
            choices: [
                { text: "Try to control them", next: "control_shadows" },
                { text: "Release them", next: "release_shadows" }
            ]
        },
        form_alliances: {
            content: "You form strong alliances, and your influence spreads peacefully. Your legacy as a ruler stretches far and wide. ",
            choices: []
        },
        control_shadows: {
            content: "The shadows resist your control, and your power begins to fade. The kingdom falls into chaos. ",
            choices: []
        },
        release_shadows: {
            content: "You release the shadows, and they take on a life of their own, ruling alongside you in a dark but fair harmony. ",
            choices: []
        },
        resist_shadows: {
            content: "You resist, and the shadows consume you. Your journey ends in darkness. ",
            choices: []
        },
        destroy_crown: {
            content: "You throw the crown into the sacred fire, breaking the curse. The kingdom is safe once more. ",
            choices: []
        },
        keep_crown: {
            content: "The elder warns you, but you keep the crown. Dark forces begin to follow you. ",
            choices: []
        }
    }
},

lostKingdom: {
    title: "The Lost Kingdom",
    content: "You’ve discovered the hidden entrance to the Lost Kingdom, a place shrouded in myth and mystery. Do you venture forth?",
    choices: [
        { text: "Enter the kingdom", next: "enter_kingdom" },
        { text: "Search for clues around the entrance", next: "search_clues" },
        { text: "Set up camp and observe from a distance", next: "camp_observe" }
    ],
    // backgroundImage: 'url("fantasy4.jpg")',
    nextSteps: {
        enter_kingdom: {
            content: "As you step inside, the grandeur of the ancient kingdom surrounds you. Ahead lies a forked path: one road leads to the royal palace, the other to the catacombs. Where do you go?",
            choices: [
                { text: "Head to the palace", next: "palace" },
                { text: "Explore the catacombs", next: "catacombs" }
            ]
        },
        search_clues: {
            content: "You find ancient carvings around the entrance that depict a hidden weapon to defeat the kingdom's curse. Do you follow the carvings deeper or continue your search outside?",
            choices: [
                { text: "Follow the carvings", next: "follow_carvings" },
                { text: "Continue searching outside", next: "continue_search" }
            ]
        },
        camp_observe: {
            content: "Night falls, and eerie lights flicker within the kingdom walls. Do you enter the kingdom under the cover of darkness or wait until dawn?",
            choices: [
                { text: "Enter at night", next: "enter_night" },
                { text: "Wait until dawn", next: "wait_dawn" }
            ]
        },
        palace: {
            content: "You arrive at the palace and find a grand throne room with two doors: one adorned with gold, the other shrouded in shadows. Which door do you choose?",
            choices: [
                { text: "Enter the golden door", next: "golden_door" },
                { text: "Enter the shadowy door", next: "shadow_door" }
            ]
        },
        catacombs: {
            content: "The catacombs are dark and damp, filled with the echoes of lost souls. You come across an enchanted lantern. Do you take the lantern or proceed without it?",
            choices: [
                { text: "Take the lantern", next: "take_lantern" },
                { text: "Proceed without it", next: "proceed_dark" }
            ]
        },
        follow_carvings: {
            content: "The carvings lead you to a hidden chamber where a magical sword rests on a pedestal. Do you take the sword or leave it untouched?",
            choices: [
                { text: "Take the sword", next: "take_sword" },
                { text: "Leave it untouched", next: "leave_sword" }
            ]
        },
        continue_search: {
            content: "You find traces of an old path around the kingdom's walls. Following it, you stumble upon a secret entrance. Do you enter through the secret entrance or return to the main gate?",
            choices: [
                { text: "Enter through the secret entrance", next: "secret_entrance" },
                { text: "Return to the main gate", next: "return_main" }
            ]
        },
        enter_night: {
            content: "Entering under the cover of darkness, you encounter a shadowy figure who claims to be the kingdom’s last guardian. Do you trust the guardian and follow them or keep your distance?",
            choices: [
                { text: "Trust the guardian", next: "trust_guardian" },
                { text: "Keep your distance", next: "distance_guardian" }
            ]
        },
        wait_dawn: {
            content: "At dawn, you enter the kingdom and feel a protective aura around you. You find a statue with a key hidden beneath it. Do you take the key or leave it?",
            choices: [
                { text: "Take the key", next: "take_key" },
                { text: "Leave the key", next: "leave_key" }
            ]
        },
        golden_door: {
            content: "The golden door leads to a treasure room filled with riches. But a warning is etched on the walls: 'Take only what you need.' Do you heed the warning or take as much as you can?",
            choices: [
                { text: "Heed the warning", next: "heed_warning" },
                { text: "Take as much as possible", next: "take_treasure" }
            ]
        },
        shadow_door: {
            content: "The shadowy door opens to a dark hall with an ancient mirror that reveals your deepest fears. Do you face your fears or turn back?",
            choices: [
                { text: "Face your fears", next: "face_fears" },
                { text: "Turn back", next: "turn_back" }
            ]
        },
        take_lantern: {
            content: "The lantern glows brightly, revealing hidden paths in the catacombs. Do you follow these paths or continue your original route?",
            choices: [
                { text: "Follow hidden paths", next: "hidden_paths" },
                { text: "Continue original route", next: "original_route" }
            ]
        },
        proceed_dark: {
            content: "Without the lantern, you wander aimlessly in the dark. Soon, you are trapped, hearing whispers of the ancient spirits.",
            choices: []
        },
        take_sword: {
            content: "The sword gives you the power to break the kingdom’s curse. Do you use it to free the souls trapped within or keep it for your own power?",
            choices: [
                { text: "Free the souls", next: "free_souls" },
                { text: "Keep the power", next: "keep_power" }
            ]
        },
        leave_sword: {
            content: "You leave the sword, respecting its sacred power. A hidden door opens, leading you safely out. ",
            choices: []
        },
        secret_entrance: {
            content: "The secret entrance leads to a hidden library filled with ancient texts. Do you study these texts or move on?",
            choices: [
                { text: "Study the texts", next: "study_texts" },
                { text: "Move on", next: "move_on" }
            ]
        },
        return_main: {
            content: "Returning to the main gate, you find it mysteriously locked. The only way forward is to scale the walls or wait for another chance.",
            choices: [
                { text: "Scale the walls", next: "scale_walls" },
                { text: "Wait", next: "wait_chance" }
            ]
        },
        trust_guardian: {
            content: "The guardian reveals secrets of the kingdom and offers to guide you to the throne room. Do you follow their guidance or explore alone?",
            choices: [
                { text: "Follow the guardian", next: "follow_guardian" },
                { text: "Explore alone", next: "explore_alone" }
            ]
        },
        distance_guardian: {
            content: "You keep your distance, but the guardian vanishes, and you’re left alone in the dark corridors. ",
            choices: []
        },
        take_key: {
            content: "The key unlocks a hidden chamber where you find a legendary artifact. Do you take the artifact or leave it as a sign of respect?",
            choices: [
                { text: "Take the artifact", next: "take_artifact" },
                { text: "Leave it", next: "leave_artifact" }
            ]
        },
        leave_key: {
            content: "You leave the key, and a ghostly figure appears to guide you out as a reward for your respect.",
            choices: []
        },
        heed_warning: {
            content: "Heeding the warning, you take only a small token, and the kingdom grants you safe passage back. ",
            choices: []
        },
        take_treasure: {
            content: "Ignoring the warning, you are cursed to guard the treasure forever as punishment. ",
            choices: []
        },
        face_fears: {
            content: "You confront your fears and are granted a magical blessing, allowing you to break the curse on the kingdom.",
            choices: []
        },
        turn_back: {
            content: "You turn back, and the shadowy hall seals itself, ensuring your safe escape. ",
            choices: []
        },
        hidden_paths: {
            content: "The hidden paths lead you to an ancient relic that restores the kingdom to its former glory. ",
            choices: []
        },
        original_route: {
            content: "Continuing your route, you lose your way in the catacombs and are never seen again. ",
            choices: []
        },
        free_souls: {
            content: "Using the sword, you free the kingdom’s cursed souls, restoring peace and balance. ",
            choices: []
        },
        keep_power: {
            content: "You keep the sword’s power, but it binds you to the kingdom forever. ",
            choices: []
        },
        study_texts: {
            content: "The texts reveal ancient spells. You learn one to transport yourself safely out of the kingdom. ",
            choices: []
        },
        move_on: {
            content: "Moving on, you find a hidden exit and leave the kingdom untouched. ",
            choices: []
        },
        scale_walls: {
            content: "You scale the walls and enter the kingdom, but the guards catch you, and you’re locked away.",
            choices: []
        },
        wait_chance: {
            content: "Waiting, you eventually find an escort into the kingdom, and you proceed safely. ",
            choices: []
        },
        follow_guardian: {
            content: "Following the guardian, you reach the throne room and find a peaceful resolution to the kingdom's curse. ",
            choices: []
        },
        explore_alone: {
            content: "Exploring alone, you uncover secrets but are soon lost in the labyrinthine halls.",
            choices: []
        },
        take_artifact: {
            content: "The artifact grants you power, but you are bound to the kingdom forever as its new guardian.",
            choices: []
        },
        leave_artifact: {
            content: "Leaving the artifact, you find your way back, knowing you did the right thing.",
            choices: []
        }
    }
},
whispersOfTheCrystalMoon: {
    title: "Whispers of the Crystal Moon",
    content: "Under the light of a crystal moon, you hear whispers calling you toward an ancient ruin. What do you do?",
    choices: [
        { text: "Approach the ruin", next: "approach_ruin" },
        { text: "Ignore the whispers", next: "ignore_whispers" }
    ],
    nextSteps: {
        approach_ruin: {
            content: "As you step closer, a hidden path appears. Do you take it?",
            choices: [
                { text: "Follow the hidden path", next: "follow_path" },
                { text: "Stay on the main road", next: "stay_road" }
            ]
        },
        ignore_whispers: {
            content: "You decide not to follow the whispers and continue your journey without incident.",
            choices: []
        },
        follow_path: {
            content: "The path leads to a mystical pool where a spirit appears, offering you three choices: a blessing, a vision of the future, or the location of a hidden treasure. What do you choose?",
            choices: [
                { text: "Receive the blessing", next: "blessing" },
                { text: "See the future", next: "vision" },
                { text: "Learn the location of the hidden treasure", next: "treasure_location" }
            ]
        },
        stay_road: {
            content: "You stay on the main road and eventually find your way back to town. The mystery of the crystal moon remains unsolved.",
            choices: []
        },
        blessing: {
            content: "The spirit grants you a blessing of eternal peace and prosperity. Do you thank the spirit or ask for more?",
            choices: [
                { text: "Thank the spirit", next: "thank_spirit" },
                { text: "Ask for more", next: "ask_more" }
            ]
        },
        vision: {
            content: "The spirit reveals a vision of your destiny, filled with adventure and magic. You see two possible paths: one leading to fame, the other to wisdom. Which path do you choose?",
            choices: [
                { text: "Choose the path to fame", next: "path_fame" },
                { text: "Choose the path to wisdom", next: "path_wisdom" }
            ]
        },
        treasure_location: {
            content: "The spirit whispers the location of a hidden treasure in the mountains. Do you set off to find it or keep the knowledge for later?",
            choices: [
                { text: "Set off immediately", next: "find_treasure" },
                { text: "Save the knowledge for later", next: "save_for_later" }
            ]
        },
        thank_spirit: {
            content: "You thank the spirit, and it fades away with a peaceful smile. You feel an inner calm that stays with you forever.",
            choices: []
        },
        ask_more: {
            content: "The spirit warns you about greed, then vanishes. You are left feeling uneasy.",
            choices: []
        },
        path_fame: {
            content: "You follow the path to fame, becoming a celebrated hero. But fame is fleeting, and you find yourself longing for a deeper purpose.",
            choices: []
        },
        path_wisdom: {
            content: "The path to wisdom leads you to a lifelong journey of learning. You become a wise sage, guiding others with your insights.",
            choices: []
        },
        find_treasure: {
            content: "You follow the spirit’s directions and discover a hidden cave filled with riches beyond imagination. Do you take it all or leave some as an offering?",
            choices: [
                { text: "Take it all", next: "take_all" },
                { text: "Leave an offering", next: "leave_offering" }
            ]
        },
        save_for_later: {
            content: "You decide to keep the knowledge safe, returning to it only when you are truly ready. A wise choice.",
            choices: []
        },
        take_all: {
            content: "You take all the treasure, but soon feel a curse upon you. Greed has consequences.",
            choices: []
        },
        leave_offering: {
            content: "You leave a small offering, showing respect to the spirits. They grant you safe passage home, and the treasure brings you joy.",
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
        { text: "Stay outside", next: "stay_outside" },
        { text: "Look for a neighbor to ask about the house", next: "ask_neighbor" }
    ],
    nextSteps: {
        enter_house: {
            content: "Inside, you hear strange noises coming from the upstairs. Do you investigate the noises or explore the ground floor?",
            choices: [
                { text: "Investigate the noises", next: "investigate_noises" },
                { text: "Explore the ground floor", next: "explore_ground_floor" }
            ]
        },
        stay_outside: {
            content: "You decide to leave the mansion and never look back. The end.",
            choices: []
        },
        ask_neighbor: {
            content: "You find a neighbor who warns you about the ghosts said to roam the mansion. Do you heed their advice or still go inside?",
            choices: [
                { text: "Heed the warning and leave", next: "leave_warning" },
                { text: "Go inside anyway", next: "enter_house" }
            ]
        },
        investigate_noises: {
            content: "You climb the creaky stairs and follow the noises to a dusty attic. There, you find a ghost that leads you to a hidden treasure. Do you take the treasure or ask the ghost for help?",
            choices: [
                { text: "Take the treasure", next: "take_treasure" },
                { text: "Ask the ghost for help", next: "ask_ghost" }
            ]
        },
        explore_ground_floor: {
            content: "While exploring the ground floor, you come across a library filled with old books. One book catches your eye, glowing faintly. Do you open the book or leave it alone?",
            choices: [
                { text: "Open the book", next: "open_book" },
                { text: "Leave the book alone", next: "leave_book" }
            ]
        },
        leave_warning: {
            content: "You heed the warning and decide not to enter the mansion. You walk away, but you feel an inexplicable sadness about the secrets left inside.",
            choices: []
        },
        take_treasure: {
            content: "As you take the treasure, the ghost warns you that it belongs to them. You are cursed for your greed.",
            choices: []
        },
        ask_ghost: {
            content: "The ghost agrees to help you find a way to break their curse. They lead you to a secret passage. Do you follow them or stay in the attic?",
            choices: [
                { text: "Follow the ghost", next: "follow_ghost" },
                { text: "Stay in the attic", next: "stay_attic" }
            ]
        },
        open_book: {
            content: "Opening the book releases a wave of energy, and you find yourself transported to another time. Do you explore this new world or try to return to the mansion?",
            choices: [
                { text: "Explore the new world", next: "explore_new_world" },
                { text: "Try to return to the mansion", next: "return_mansion" }
            ]
        },
        leave_book: {
            content: "You leave the book alone and notice a hidden door behind the shelf. Do you open the door or continue exploring the library?",
            choices: [
                { text: "Open the hidden door", next: "open_hidden_door" },
                { text: "Continue exploring", next: "continue_exploring" }
            ]
        },
        stay_attic: {
            content: "You stay in the attic, pondering your options. Eventually, the ghost becomes frustrated and vanishes, leaving you alone in the dark.",
            choices: []
        },
        follow_ghost: {
            content: "The ghost leads you through the secret passage, revealing the history of the mansion. You learn how to lift their curse together.",
            choices: []
        },
        explore_new_world: {
            content: "You find yourself in a fantastical land where ghosts roam freely. You must decide whether to adapt to this new life or seek a way back. What do you choose?",
            choices: [
                { text: "Adapt to the new life", next: "adapt_new_life" },
                { text: "Seek a way back", next: "seek_way_back" }
            ]
        },
        return_mansion: {
            content: "You manage to return to the mansion but find that time has passed differently. The house is now in ruins, and the ghost is nowhere to be found.",
            choices: []
        },
        open_hidden_door: {
            content: "You open the hidden door and find a staircase leading down to a dark basement. Do you descend or retreat?",
            choices: [
                { text: "Descend the staircase", next: "descend_staircase" },
                { text: "Retreat to safety", next: "retreat_safety" }
            ]
        },
        continue_exploring: {
            content: "While exploring the library, you discover a journal that hints at the mansion's dark history. Do you read the journal or leave it be?",
            choices: [
                { text: "Read the journal", next: "read_journal" },
                { text: "Leave the journal", next: "leave_journal" }
            ]
        },
        adapt_new_life: {
            content: "You decide to embrace your new life among the ghosts. You become a guardian of the mansion's secrets.",
            choices: []
        },
        seek_way_back: {
            content: "You search for a way back to your time, navigating through ghostly landscapes. Do you continue or give up?",
            choices: [
                { text: "Continue searching", next: "continue_searching" },
                { text: "Give up", next: "give_up" }
            ]
        },
        descend_staircase: {
            content: "As you descend, you find yourself in a hidden chamber filled with artifacts from the mansion's past. Do you investigate further or return upstairs?",
            choices: [
                { text: "Investigate further", next: "investigate_artifacts" },
                { text: "Return upstairs", next: "return_upstairs" }
            ]
        },
        retreat_safety: {
            content: "You decide it's best to retreat and leave the mansion. You walk away, never looking back.",
            choices: []
        },
        read_journal: {
            content: "The journal reveals the story of the mansion's previous owners and their tragic fate. You now have a choice to try to change that fate. Do you act or leave it alone?",
            choices: [
                { text: "Act to change fate", next: "change_fate" },
                { text: "Leave it alone", next: "leave_fate" }
            ]
        },
        leave_journal: {
            content: "You decide to leave the journal, but it mysteriously opens to a page that gives you a cryptic warning.",
            choices: []
        },
        continue_searching: {
            content: "You keep searching until you find a portal that might lead you home. Do you enter it or hesitate?",
            choices: [
                { text: "Enter the portal", next: "enter_portal" },
                { text: "Hesitate", next: "hesitate" }
            ]
        },
        give_up: {
            content: "You give up and accept your fate among the ghosts. You live out your days in the haunted mansion.",
            choices: []
        },
        investigate_artifacts: {
            content: "You discover an artifact that seems to glow in your presence. It whispers secrets of the mansion. Do you take it or leave it?",
            choices: [
                { text: "Take the artifact", next: "take_artifact" },
                { text: "Leave the artifact", next: "leave_artifact" }
            ]
        },
        return_upstairs: {
            content: "You return upstairs, but the house feels even more eerie. The walls seem to whisper your name.",
            choices: []
        },
        change_fate: {
            content: "You decide to change the tragic fate and confront the spirits. With courage, you help them find peace.",
            choices: []
        },
        leave_fate: {
            content: "You decide to leave things as they are. The spirits remain trapped in the mansion, and you walk away, haunted by their cries.",
            choices: []
        },
        enter_portal: {
            content: "You step through the portal and find yourself in a different realm where the mansion is thriving. You’ve changed history!",
            choices: []
        },
        hesitate: {
            content: "You hesitate, and the portal closes before you can enter. You're left in the haunted mansion forever.",
            choices: []
        },
        take_artifact: {
            content: "As you take the artifact, the spirits of the mansion awaken. Do you flee or try to communicate with them?",
            choices: [
                { text: "Flee", next: "flee" },
                { text: "Communicate", next: "communicate" }
            ]
        },
        leave_artifact: {
            content: "You leave the artifact, and the spirits seem to calm down. The mansion becomes peaceful, and you are able to leave safely.",
            choices: []
        },
        flee: {
            content: "You flee from the mansion, but the spirits follow you. You must confront your fears.",
            choices: []
        },
        communicate: {
            content: "You try to communicate with the spirits, and they reveal their tragic past. Together, you find a way to free them.",
            choices: []
        }
    }
},
theMissingPerson: {
    title: "The Missing Person",
    content: "Your friend has gone missing under mysterious circumstances. What do you do first?",
    choices: [
        { text: "Call the police", next: "call_police" },
        { text: "Search their house", next: "search_house" },
        { text: "Talk to their family", next: "talk_family" }
    ],
    nextSteps: {
        call_police: {
            content: "The police take your report seriously but suggest you gather more information. Do you investigate their last known location or look for clues at their workplace?",
            choices: [
                { text: "Investigate last known location", next: "investigate_location" },
                { text: "Look for clues at their workplace", next: "workplace_clues" }
            ]
        },
        search_house: {
            content: "You enter their house and notice things are out of place. Do you check their bedroom or look for clues in the living room?",
            choices: [
                { text: "Check the bedroom", next: "check_bedroom" },
                { text: "Look in the living room", next: "check_living_room" }
            ]
        },
        talk_family: {
            content: "You talk to their family, who are distraught. They mention a recent argument your friend had. Do you ask about the argument or look for other friends to ask?",
            choices: [
                { text: "Ask about the argument", next: "ask_argument" },
                { text: "Look for other friends", next: "find_friends" }
            ]
        },
        investigate_location: {
            content: "At the last known location, you find a mysterious note. Do you take the note to the police or try to decipher it yourself?",
            choices: [
                { text: "Take the note to the police", next: "take_note_police" },
                { text: "Decipher the note yourself", next: "decipher_note" }
            ]
        },
        workplace_clues: {
            content: "At their workplace, you talk to coworkers who noticed your friend acting strange before they disappeared. Do you ask about specific incidents or search their desk?",
            choices: [
                { text: "Ask about specific incidents", next: "ask_incidents" },
                { text: "Search their desk", next: "search_desk" }
            ]
        },
        check_bedroom: {
            content: "In the bedroom, you find a hidden drawer with a journal. Do you read the journal or look for more clues?",
            choices: [
                { text: "Read the journal", next: "read_journal" },
                { text: "Look for more clues", next: "look_more_clues" }
            ]
        },
        check_living_room: {
            content: "In the living room, you find an old photo that seems significant. Do you investigate the photo or continue searching for clues?",
            choices: [
                { text: "Investigate the photo", next: "investigate_photo" },
                { text: "Continue searching", next: "continue_searching" }
            ]
        },
        ask_argument: {
            content: "The family shares that your friend had been troubled by something. They mention a mysterious figure that had been seen around. Do you look for this figure or dig deeper into your friend’s troubles?",
            choices: [
                { text: "Look for the mysterious figure", next: "look_figure" },
                { text: "Dig deeper into troubles", next: "dig_troubles" }
            ]
        },
        find_friends: {
            content: "You find a close friend who reveals that your friend had been meeting someone secretively. Do you investigate who this person is or confront the friend about it?",
            choices: [
                { text: "Investigate who the person is", next: "investigate_person" },
                { text: "Confront the friend", next: "confront_friend" }
            ]
        },
        take_note_police: {
            content: "The police are grateful for the note and start an investigation. They ask for your help to retrace your friend's steps. Do you want to help them or investigate alone?",
            choices: [
                { text: "Help the police", next: "help_police" },
                { text: "Investigate alone", next: "investigate_alone" }
            ]
        },
        decipher_note: {
            content: "You manage to decipher the note, which leads you to a location. Do you go to this location or inform the police first?",
            choices: [
                { text: "Go to the location", next: "go_location" },
                { text: "Inform the police first", next: "inform_police" }
            ]
        },
        ask_incidents: {
            content: "The coworkers reveal that your friend had been worried about someone following them. Do you investigate this further or focus on your friend's personal life?",
            choices: [
                { text: "Investigate the following", next: "investigate_following" },
                { text: "Focus on personal life", next: "focus_personal" }
            ]
        },
        search_desk: {
            content: "While searching the desk, you find an envelope with a strange symbol. Do you take it to the police or try to find out more about the symbol?",
            choices: [
                { text: "Take it to the police", next: "take_symbol_police" },
                { text: "Find out more about the symbol", next: "find_symbol" }
            ]
        },
        read_journal: {
            content: "The journal contains your friend's fears and mentions a meeting with someone named 'Alex'. Do you try to find Alex or discuss the journal with the police?",
            choices: [
                { text: "Find Alex", next: "find_alex" },
                { text: "Discuss with the police", next: "discuss_police" }
            ]
        },
        look_more_clues: {
            content: "You continue searching and find a strange key hidden under a loose floorboard. Do you keep the key or report it to the police?",
            choices: [
                { text: "Keep the key", next: "keep_key" },
                { text: "Report it to the police", next: "report_police" }
            ]
        },
        investigate_photo: {
            content: "The photo shows your friend with someone you don’t recognize. Do you investigate this person or question your friend’s family about them?",
            choices: [
                { text: "Investigate the person", next: "investigate_unknown" },
                { text: "Question the family", next: "question_family" }
            ]
        },
        continue_searching: {
            content: "You keep searching and stumble upon a strange sound coming from a closet. Do you investigate the sound or ignore it?",
            choices: [
                { text: "Investigate the sound", next: "investigate_sound" },
                { text: "Ignore it", next: "ignore_sound" }
            ]
        },
        look_figure: {
            content: "You start searching for the mysterious figure, questioning people in the area. Do you continue searching or go back to your friend’s family?",
            choices: [
                { text: "Continue searching", next: "continue_figure" },
                { text: "Go back to family", next: "go_family" }
            ]
        },
        dig_troubles: {
            content: "You dig deeper and discover your friend had been involved in something dangerous. Do you inform the police or try to handle it yourself?",
            choices: [
                { text: "Inform the police", next: "inform_police" },
                { text: "Handle it yourself", next: "handle_yourself" }
            ]
        },
        investigate_person: {
            content: "You begin to investigate the mysterious person your friend was meeting. Do you search online or ask mutual friends for more information?",
            choices: [
                { text: "Search online", next: "search_online" },
                { text: "Ask mutual friends", next: "ask_friends" }
            ]
        },
        confront_friend: {
            content: "You confront the friend, who seems defensive. Do you push for answers or back off?",
            choices: [
                { text: "Push for answers", next: "push_answers" },
                { text: "Back off", next: "back_off" }
            ]
        },
        help_police: {
            content: "You agree to help the police retrace your friend's last steps. Do you focus on their personal life or check their social media?",
            choices: [
                { text: "Focus on personal life", next: "focus_personal" },
                { text: "Check social media", next: "check_social_media" }
            ]
        },
        investigate_alone: {
            content: "You choose to investigate alone, but soon find yourself in over your head. Do you call for help or continue searching?",
            choices: [
                { text: "Call for help", next: "call_help" },
                { text: "Continue searching", next: "continue_searching_alone" }
            ]
        },
        go_location: {
            content: "You arrive at the location from the note, but it's empty. Do you search the area or go back?",
            choices: [
                { text: "Search the area", next: "search_area" },
                { text: "Go back", next: "go_back" }
            ]
        },
        inform_police: {
            content: "You inform the police about the note and they suggest a joint search. Do you want to proceed with them or stay back?",
            choices: [
                { text: "Proceed with the police", next: "proceed_police" },
                { text: "Stay back", next: "stay_back" }
            ]
        },
        investigate_following: {
            content: "You dig deeper into the following, leading to a suspicious figure. Do you confront the figure or retreat?",
            choices: [
                { text: "Confront the figure", next: "confront_figure" },
                { text: "Retreat", next: "retreat" }
            ]
        },
        focus_personal: {
            content: "Focusing on your friend's personal life reveals they were dealing with threats. Do you investigate further or alert someone?",
            choices: [
                { text: "Investigate further", next: "investigate_threats" },
                { text: "Alert someone", next: "alert_someone" }
            ]
        },
        take_symbol_police: {
            content: "The police take the symbol seriously and begin their investigation. Do you join them or wait for updates?",
            choices: [
                { text: "Join the investigation", next: "join_investigation" },
                { text: "Wait for updates", next: "wait_updates" }
            ]
        },
        find_symbol: {
            content: "You manage to trace the symbol back to a secret organization. Do you join them or report them to the police?",
            choices: [
                { text: "Join the organization", next: "join_organization" },
                { text: "Report to the police", next: "report_organization" }
            ]
        },
        find_alex: {
            content: "You manage to track down Alex. Do you confront Alex or try to gain their trust first?",
            choices: [
                { text: "Confront Alex", next: "confront_alex" },
                { text: "Gain their trust", next: "gain_trust" }
            ]
        },
        discuss_police: {
            content: "Discussing the journal with the police leads to new developments. Do you want to assist in the investigation or step back?",
            choices: [
                { text: "Assist in the investigation", next: "assist_investigation" },
                { text: "Step back", next: "step_back" }
            ]
        },
        keep_key: {
            content: "Keeping the key leads you to discover a hidden room. Do you enter the room or leave it alone?",
            choices: [
                { text: "Enter the room", next: "enter_room" },
                { text: "Leave it alone", next: "leave_room" }
            ]
        },
        report_police: {
            content: "Reporting the key to the police gives them a significant lead. Do you want to follow them or stay out of it?",
            choices: [
                { text: "Follow the police", next: "follow_police" },
                { text: "Stay out of it", next: "stay_out" }
            ]
        },
        investigate_unknown: {
            content: "You dig into the unknown person's background. Do you discover something surprising or nothing at all?",
            choices: [
                { text: "Discover something surprising", next: "discover_surprising" },
                { text: "Find nothing", next: "find_nothing" }
            ]
        },
        question_family: {
            content: "Questioning the family reveals secrets. Do you dig deeper or confront them about the secrets?",
            choices: [
                { text: "Dig deeper", next: "dig_deeper" },
                { text: "Confront them", next: "confront_family" }
            ]
        },
        investigate_sound: {
            content: "Investigating the sound reveals a hidden passage. Do you enter the passage or call for help?",
            choices: [
                { text: "Enter the passage", next: "enter_passage" },
                { text: "Call for help", next: "call_help" }
            ]
        },
        ignore_sound: {
            content: "Ignoring the sound, you continue searching. Do you find something useful or miss an important clue?",
            choices: [
                { text: "Find something useful", next: "find_useful" },
                { text: "Miss an important clue", next: "miss_clue" }
            ]
        },
        continue_figure: {
            content: "Continuing the search, you find more witnesses. Do you gather testimonies or investigate further?",
            choices: [
                { text: "Gather testimonies", next: "gather_testimonies" },
                { text: "Investigate further", next: "investigate_further" }
            ]
        },
        inform_police: {
            content: "Informing the police leads to a collaborative search. Do you take charge or let them lead?",
            choices: [
                { text: "Take charge", next: "take_charge" },
                { text: "Let them lead", next: "let_lead" }
            ]
        },
        handle_yourself: {
            content: "Handling it yourself gets dangerous. Do you continue alone or seek help?",
            choices: [
                { text: "Continue alone", next: "continue_alone" },
                { text: "Seek help", next: "seek_help" }
            ]
        },
        search_area: {
            content: "Searching the area leads to a hidden clue. Do you take it or leave it?",
            choices: [
                { text: "Take the clue", next: "take_clue" },
                { text: "Leave it", next: "leave_it" }
            ]
        },
        go_back: {
            content: "Going back reveals you might have missed something crucial. Do you retrace your steps or go home?",
            choices: [
                { text: "Retrace your steps", next: "retrace_steps" },
                { text: "Go home", next: "go_home" }
            ]
        },
        proceed_police: {
            content: "Proceeding with the police, you uncover new leads. Do you follow them or suggest another route?",
            choices: [
                { text: "Follow the leads", next: "follow_leads" },
                { text: "Suggest another route", next: "suggest_route" }
            ]
        },
        stay_back: {
            content: "Staying back leads to frustration as you feel helpless. Do you wait for news or investigate alone?",
            choices: [
                { text: "Wait for news", next: "wait_news" },
                { text: "Investigate alone", next: "investigate_alone" }
            ]
        },
        join_investigation: {
            content: "Joining the investigation leads you into the heart of the mystery. Do you take charge or follow the police's lead?",
            choices: [
                { text: "Take charge", next: "take_charge" },
                { text: "Follow their lead", next: "follow_lead" }
            ]
        },
        wait_updates: {
            content: "Waiting for updates makes you anxious. Do you decide to take matters into your own hands or continue waiting?",
            choices: [
                { text: "Take matters into your own hands", next: "take_matters" },
                { text: "Continue waiting", next: "continue_waiting" }
            ]
        },
        join_organization: {
            content: "Joining the organization plunges you deeper into the mystery. Do you explore their motives or try to escape?",
            choices: [
                { text: "Explore their motives", next: "explore_motives" },
                { text: "Try to escape", next: "escape" }
            ]
        },
        report_organization: {
            content: "Reporting the organization reveals hidden dangers. Do you go into hiding or confront them?",
            choices: [
                { text: "Go into hiding", next: "go_hiding" },
                { text: "Confront them", next: "confront_organization" }
            ]
        },
        confront_alex: {
            content: "Confronting Alex leads to surprising revelations. Do you trust what they say or remain skeptical?",
            choices: [
                { text: "Trust what they say", next: "trust_alex" },
                { text: "Remain skeptical", next: "skeptical_alex" }
            ]
        },
        gain_trust: {
            content: "Gaining Alex's trust reveals hidden truths. Do you decide to team up or continue alone?",
            choices: [
                { text: "Team up", next: "team_up" },
                { text: "Continue alone", next: "continue_alone" }
            ]
        },
        // Additional paths
        discover_surprising: {
            content: "You uncover that the unknown person was involved in something dangerous related to your friend’s disappearance. Do you investigate further or alert the authorities?",
            choices: [
                { text: "Investigate further", next: "investigate_danger" },
                { text: "Alert the authorities", next: "alert_authorities" }
            ]
        },
        find_nothing: {
            content: "You find no information on the unknown person. Do you go back to your investigation or change your approach?",
            choices: [
                { text: "Go back to investigation", next: "back_to_investigation" },
                { text: "Change your approach", next: "change_approach" }
            ]
        },
        dig_deeper: {
            content: "Digging deeper reveals secrets that your friend kept hidden. Do you decide to confront their family or use the information discreetly?",
            choices: [
                { text: "Confront the family", next: "confront_family" },
                { text: "Use the information discreetly", next: "use_discreetly" }
            ]
        },
        confront_family: {
            content: "Confronting the family leads to shocking revelations about your friend's past. Do you believe them or doubt their words?",
            choices: [
                { text: "Believe them", next: "believe_family" },
                { text: "Doubt their words", next: "doubt_words" }
            ]
        },
        investigate_danger: {
            content: "Investigating further puts you in danger. Do you continue or retreat?",
            choices: [
                { text: "Continue", next: "continue_investigation" },
                { text: "Retreat", next: "retreat_investigation" }
            ]
        },
        alert_authorities: {
            content: "Alerting the authorities results in a police investigation. Do you cooperate fully or hold back information?",
            choices: [
                { text: "Cooperate fully", next: "cooperate" },
                { text: "Hold back information", next: "hold_back" }
            ]
        },
        back_to_investigation: {
            content: "Going back to your investigation leads to a breakthrough. Do you follow the new lead or keep searching?",
            choices: [
                { text: "Follow the new lead", next: "follow_lead" },
                { text: "Keep searching", next: "keep_searching" }
            ]
        },
        change_approach: {
            content: "Changing your approach leads you to a new suspect. Do you investigate this suspect or gather more evidence?",
            choices: [
                { text: "Investigate the suspect", next: "investigate_suspect" },
                { text: "Gather more evidence", next: "gather_evidence" }
            ]
        },
        // Consequences
        take_charge: {
            content: "Taking charge of the investigation leads to significant discoveries. Do you share this with the police or go solo?",
            choices: [
                { text: "Share with police", next: "share_police" },
                { text: "Go solo", next: "go_solo" }
            ]
        },
        follow_lead: {
            content: "Following the police’s lead reveals crucial clues. Do you assist further or leave it to them?",
            choices: [
                { text: "Assist further", next: "assist_police" },
                { text: "Leave it to them", next: "leave_them" }
            ]
        },
        continue_alone: {
            content: "Continuing alone brings unexpected danger. Do you call for help or try to handle it?",
            choices: [
                { text: "Call for help", next: "call_for_help" },
                { text: "Handle it", next: "handle_it" }
            ]
        },
        seek_help: {
            content: "Seeking help leads you to unexpected allies. Do you trust them or remain cautious?",
            choices: [
                { text: "Trust them", next: "trust_allies" },
                { text: "Remain cautious", next: "remain_cautious" }
            ]
        },
       
    }
},
BeneaththeMoonlitSky: {
    "title": "Beneath the Moonlit Sky",
    "content": "On a clear night, you find yourself on a secluded beach, the waves lapping gently at your feet. The moon casts a silver glow over everything. Suddenly, you hear a strange sound coming from the nearby forest. What do you do?",
    "choices": [
        { "text": "Investigate the sound", "next": "investigate_sound" },
        { "text": "Stay on the beach", "next": "stay_on_beach" },
        { "text": "Build a fire", "next": "build_fire" }
    ],

    "nextSteps": {
        "investigate_sound": {
            "content": "As you approach the forest, you see flickering lights and hear laughter. Do you go closer?",
            "choices": [
                { "text": "Go closer to the lights", "next": "closer_lights" },
                { "text": "Turn back to the beach", "next": "turn_back" },
                { "text": "Call out to see if someone is there", "next": "call_out" }
            ]
        },
        "stay_on_beach": {
            "content": "You decide to enjoy the peacefulness of the beach. Suddenly, a shooting star streaks across the sky. Do you make a wish?",
            "choices": [
                { "text": "Make a wish", "next": "make_wish" },
                { "text": "Ignore it", "next": "ignore_wish" },
                { "text": "Write a message in the sand", "next": "write_message" }
            ]
        },
        "build_fire": {
            "content": "You gather some driftwood and start a small fire. The warmth feels comforting. Do you roast marshmallows?",
            "choices": [
                { "text": "Roast marshmallows", "next": "roast_marshmallows" },
                { "text": "Sit quietly by the fire", "next": "sit_by_fire" },
                { "text": "Tell stories to the stars", "next": "tell_stories" }
            ]
        },
        "closer_lights": {
            "content": "You discover a group of fairies dancing in a circle. They invite you to join them. Do you accept their invitation?",
            "choices": [
                { "text": "Join the fairies", "next": "join_fairies" },
                { "text": "Politely decline", "next": "decline_fairies" },
                { "text": "Ask them about their dance", "next": "ask_about_dance" }
            ]
        },
        "turn_back": {
            "content": "You feel a chill and decide it's safer to return to the beach.",
            "choices": []
        },
        "call_out": {
            "content": "You call out, but the laughter stops. A moment later, a figure emerges from the shadows. Do you approach?",
            "choices": [
                { "text": "Approach the figure", "next": "approach_figure" },
                { "text": "Step back cautiously", "next": "step_back" }
            ]
        },
        "make_wish": {
            "content": "You wish for adventure, and suddenly, a portal opens beside you. Do you enter?",
            "choices": [
                { "text": "Enter the portal", "next": "enter_portal" },
                { "text": "Stay put", "next": "stay_put" },
                { "text": "Call someone to share the moment", "next": "call_someone" }
            ]
        },
        "ignore_wish": {
            "content": "The moment passes, and you continue to enjoy the night.",
            "choices": []
        },
        "write_message": {
            "content": "You write a message in the sand, hoping the waves will carry it away. Do you leave it or take a picture?",
            "choices": [
                { "text": "Leave it", "next": "leave_message" },
                { "text": "Take a picture", "next": "take_picture" }
            ]
        },
        "roast_marshmallows": {
            "content": "As you roast marshmallows, you hear a rustling in the bushes. Do you investigate?",
            "choices": [
                { "text": "Investigate the rustling", "next": "investigate_rustling" },
                { "text": "Ignore it and enjoy your treat", "next": "ignore_rustling" }
            ]
        },
        "sit_by_fire": {
            "content": "You sit quietly, listening to the crackle of the fire. The warmth envelops you.",
            "choices": []
        },
        "tell_stories": {
            "content": "You share stories with the stars, feeling a connection to the universe.",
            "choices": []
        },
        "join_fairies": {
            "content": "You dance with the fairies until dawn breaks. You feel a sense of joy and magic.",
            "choices": []
        },
        "decline_fairies": {
            "content": "The fairies respect your decision and fade into the night. You return to the beach, feeling content.",
            "choices": []
        },
        "ask_about_dance": {
            "content": "The fairies explain their dance is a celebration of the moon. They offer to teach you. Do you learn?",
            "choices": [
                { "text": "Learn the dance", "next": "learn_dance" },
                { "text": "Thank them and leave", "next": "thank_and_leave" }
            ]
        },
        "approach_figure": {
            "content": "You approach cautiously, and the figure turns out to be a friendly forest spirit. Do you ask for help?",
            "choices": [
                { "text": "Ask for help", "next": "ask_for_help" },
                { "text": "Just say hello", "next": "say_hello" }
            ]
        },
        "step_back": {
            "content": "You step back, feeling uneasy. The figure disappears back into the shadows.",
            "choices": []
        },
        "enter_portal": {
            "content": "You step into the portal and find yourself in a magical realm. Your adventure begins! ",
            "choices": []
        },
        "stay_put": {
            "content": "You choose to stay where you are, appreciating the beauty of the night.",
            "choices": []
        },
        "leave_message": {
            "content": "You leave the message and watch the waves wash over it. ",
            "choices": []
        },
        "take_picture": {
            "content": "You take a picture of your message, preserving the moment.",
            "choices": []
        },
        "investigate_rustling": {
            "content": "You find a small creature hiding among the bushes. It looks up at you with curious eyes. Do you take it home?",
            "choices": [
                { "text": "Take it home", "next": "take_home" },
                { "text": "Leave it be", "next": "leave_be" }
            ]
        },
        "ignore_rustling": {
            "content": "You decide it's best not to disturb whatever's in the bushes.",
            "choices": []
        },
        "learn_dance": {
            "content": "You learn the dance and feel the magic of the night. You become part of their world.",
            "choices": []
        },
        "thank_and_leave": {
            "content": "You thank the fairies for their offer and leave. The moon shines brighter as you walk away.",
            "choices": []
        },
        "ask_for_help": {
            "content": "The forest spirit agrees to help you find your way in the forest. Do you trust it?",
            "choices": [
                { "text": "Trust the spirit", "next": "trust_spirit" },
                { "text": "Decline the offer", "next": "decline_spirit" }
            ]
        },
        "say_hello": {
            "content": "You greet the spirit warmly, and it smiles back. You share stories under the moonlight.",
            "choices": []
        },
        "take_home": {
            "content": "You take the creature home and care for it. It becomes your loyal companion.",
            "choices": []
        },
        "leave_be": {
            "content": "You leave the creature be, and it scurries away into the night.",
            "choices": []
        },
        "trust_spirit": {
            "content": "The spirit guides you through the forest, revealing hidden wonders along the way.",
            "choices": []
        },
        "decline_spirit": {
            "content": "You politely decline the spirit's help and continue exploring on your own.",
            "choices": []
        }
    }
},
theStolenArtifact: {
    title: "The Stolen Artifact",
    content: "A valuable artifact has been stolen from a museum. What do you do?",
    choices: [
        { text: "Investigate the museum", next: "investigate_museum" },
        { text: "Interview the witnesses", next: "interview_witnesses" },
        { text: "Check the security footage", next: "check_security_footage" } // New choice
    ],

    nextSteps: {
        investigate_museum: {
            content: "You find a hidden clue in the exhibit. Do you follow it or look for more clues around the museum?",
            choices: [
                { text: "Follow the clue", next: "follow_clue" },
                { text: "Look for more clues", next: "look_more_clues" }, // New choice
                { text: "Check the exhibit's history", next: "check_history" } // New choice
            ]
        },
        interview_witnesses: {
            content: "You gather information that leads you to the thief's hideout. Do you go directly or gather more intel first?",
            choices: [
                { text: "Go to the hideout", next: "go_hideout" },
                { text: "Inform the police", next: "inform_police" },
                { text: "Gather more intel", next: "gather_intel" } // New choice
            ]
        },
        check_security_footage: {
            content: "The footage shows a suspicious person near the artifact shortly before it was stolen. Do you investigate this person or report it to the police?",
            choices: [
                { text: "Investigate the person", next: "investigate_person" }, // New choice
                { text: "Report to the police", next: "report_to_police" }, // New choice
                { text: "Look for additional angles", next: "look_additional_angles" } // New choice
            ]
        },
        follow_clue: {
            content: "The clue leads you to the thief's lair. You recover the artifact.",
            choices: []
        },
        leave_museum: {
            content: "You miss out on finding the artifact.",
            choices: []
        },
        go_hideout: {
            content: "You confront the thief and reclaim the artifact. Well done!",
            choices: []
        },
        inform_police: {
            content: "The police arrest the thief, but you could have done it yourself.",
            choices: []
        },
        look_more_clues: {
            content: "You discover a hidden passage that might have been used by the thief. Do you follow the passage or continue searching the main area?",
            choices: [
                { text: "Follow the passage", next: "follow_passage" }, // New choice
                { text: "Continue searching the main area", next: "continue_searching" } // New choice
            ]
        },
        check_history: {
            content: "The history reveals a connection between the artifact and a known criminal. Do you investigate this criminal or look for leads in the museum's records?",
            choices: [
                { text: "Investigate the criminal", next: "investigate_criminal" }, // New choice
                { text: "Look for leads in records", next: "look_records" } // New choice
            ]
        },
        gather_intel: {
            content: "Gathering intel leads you to a hidden meeting spot where the thief might go. Do you stake it out or investigate nearby?",
            choices: [
                { text: "Stake it out", next: "stake_out" }, // New choice
                { text: "Investigate nearby", next: "investigate_nearby" } // New choice
            ]
        },
        investigate_person: {
            content: "You find the suspicious person, who turns out to be a valuable witness. Do you interrogate them or ask for their help?",
            choices: [
                { text: "Interrogate them", next: "interrogate_witness" }, // New choice
                { text: "Ask for their help", next: "ask_help" } // New choice
            ]
        },
        report_to_police: {
            content: "Reporting leads to a swift investigation. Do you want to assist them or continue on your own?",
            choices: [
                { text: "Assist the police", next: "assist_police" }, // New choice
                { text: "Continue on your own", next: "continue_alone" } // New choice
            ]
        },
        look_additional_angles: {
            content: "You find an angle that reveals more details about the thief. Do you investigate the details or report them?",
            choices: [
                { text: "Investigate the details", next: "investigate_details" }, // New choice
                { text: "Report them", next: "report_details" } // New choice
            ]
        },
        follow_passage: {
            content: "Following the passage leads you to a hidden stash of stolen artifacts. Do you take the evidence back or investigate further?",
            choices: [
                { text: "Take the evidence back", next: "take_evidence_back" }, // New choice
                { text: "Investigate further", next: "investigate_stash" } // New choice
            ]
        },
        continue_searching: {
            content: "You uncover more suspicious items related to the theft. Do you investigate these items or leave them for the police?",
            choices: [
                { text: "Investigate the items", next: "investigate_items" }, // New choice
                { text: "Leave them for the police", next: "leave_for_police" } // New choice
            ]
        },
        investigate_criminal: {
            content: "Investigating the criminal leads you to their hideout. Do you go there directly or gather more information first?",
            choices: [
                { text: "Go to their hideout", next: "go_criminal_hideout" }, // New choice
                { text: "Gather more information", next: "gather_more_info" } // New choice
            ]
        },
        look_records: {
            content: "Looking through records reveals a list of suspects. Do you investigate a specific suspect or go through all the names?",
            choices: [
                { text: "Investigate a specific suspect", next: "investigate_specific_suspect" }, // New choice
                { text: "Go through all names", next: "go_all_names" } // New choice
            ]
        },
        stake_out: {
            content: "Staking out the spot leads to a sighting of the thief. Do you confront them or alert the police?",
            choices: [
                { text: "Confront the thief", next: "confront_thief" }, // New choice
                { text: "Alert the police", next: "alert_police" } // New choice
            ]
        },
        investigate_nearby: {
            content: "Investigating nearby leads you to a suspicious vehicle. Do you check it out or wait for the police?",
            choices: [
                { text: "Check out the vehicle", next: "check_vehicle" }, // New choice
                { text: "Wait for the police", next: "wait_police" } // New choice
            ]
        },
        interrogate_witness: {
            content: "Interrogating the witness reveals vital information about the thief's identity. Do you follow this lead or confront the thief directly?",
            choices: [
                { text: "Follow the lead", next: "follow_lead" }, // New choice
                { text: "Confront the thief directly", next: "confront_directly" } // New choice
            ]
        },
        ask_help: {
            content: "The witness agrees to help you, providing vital information. Do you make a plan together or go in separately?",
            choices: [
                { text: "Make a plan together", next: "make_plan" }, // New choice
                { text: "Go in separately", next: "go_separately" } // New choice
            ]
        },
        assist_police: {
            content: "Assisting the police leads to a quick resolution of the case. You receive praise for your help.",
            choices: []
        },
        continue_alone: {
            content: "Continuing on your own proves dangerous, but you uncover important clues. Do you take them to the police or investigate further?",
            choices: [
                { text: "Take them to the police", next: "take_to_police" }, // New choice
                { text: "Investigate further", next: "investigate_more" } // New choice
            ]
        },
        investigate_details: {
            content: "Investigating the details leads you to the thief's accomplice. Do you confront them or gather more evidence?",
            choices: [
                { text: "Confront the accomplice", next: "confront_accomplice" }, // New choice
                { text: "Gather more evidence", next: "gather_more_evidence" } // New choice
            ]
        },
        report_details: {
            content: "Reporting the details leads to a swift investigation. The police appreciate your help.",
            choices: []
        },
        take_evidence_back: {
            content: "Taking the evidence back brings you accolades from the museum. ",
            choices: []
        },
        investigate_stash: {
            content: "Investigating the stash leads to discovering more artifacts. Do you take them back or call for help?",
            choices: [
                { text: "Take them back", next: "take_stash_back" }, // New choice
                { text: "Call for help", next: "call_for_help" } // New choice
            ]
        },
        investigate_items: {
            content: "Investigating the items reveals connections to a larger criminal network. Do you inform the police or try to infiltrate the network?",
            choices: [
                { text: "Inform the police", next: "inform_police" }, // New choice
                { text: "Try to infiltrate the network", next: "infiltrate_network" } // New choice
            ]
        },
        leave_for_police: {
            content: "Leaving the items for the police leads to their investigation. You hear about a successful arrest.",
            choices: []
        },
        go_criminal_hideout: {
            content: "Going to the criminal's hideout leads to a confrontation. Do you fight or negotiate?",
            choices: [
                { text: "Fight", next: "fight_criminal" }, // New choice
                { text: "Negotiate", next: "negotiate_criminal" } // New choice
            ]
        },
        gather_more_info: {
            content: "Gathering more info leads you to unexpected allies. Do you enlist their help or go alone?",
            choices: [
                { text: "Enlist their help", next: "enlist_help" }, // New choice
                { text: "Go alone", next: "go_alone" } // New choice
            ]
        },
        investigate_specific_suspect: {
            content: "Investigating the specific suspect leads you to a new clue. Do you follow the clue or inform the police?",
            choices: [
                { text: "Follow the clue", next: "follow_specific_clue" }, // New choice
                { text: "Inform the police", next: "inform_police" } // New choice
            ]
        },
        go_all_names: {
            content: "Going through all names leads to a connection you never expected. Do you follow this lead or abandon it?",
            choices: [
                { text: "Follow the lead", next: "follow_all_lead" }, // New choice
                { text: "Abandon it", next: "abandon_lead" } // New choice
            ]
        },
        confront_thief: {
            content: "Confronting the thief ends in a thrilling chase. Do you pursue or call for backup?",
            choices: [
                { text: "Pursue", next: "pursue_thief" }, // New choice
                { text: "Call for backup", next: "call_backup" } // New choice
            ]
        },
        alert_police: {
            content: "Alerting the police leads to a well-coordinated operation. You watch as they apprehend the thief.",
            choices: []
        },
        check_vehicle: {
            content: "Checking the vehicle reveals evidence of the theft. Do you take it or call the police?",
            choices: [
                { text: "Take the evidence", next: "take_vehicle_evidence" }, // New choice
                { text: "Call the police", next: "call_police_vehicle" } // New choice
            ]
        },
        wait_police: {
            content: "Waiting for the police leads to a safe capture of the thief. You feel satisfied with your choice.",
            choices: []
        },
        take_stash_back: {
            content: "Taking the stash back reveals even more stolen items. You decide to return them.",
            choices: []
        },
        call_for_help: {
            content: "Calling for help leads to a successful operation to recover the artifacts. The museum praises your actions.",
            choices: []
        },
        inform_police: {
            content: "Informing the police leads to a quick resolution. You hear about a successful arrest later.",
            choices: []
        },
        infiltrate_network: {
            content: "Infiltrating the network proves dangerous but rewarding. You gain valuable intel. Do you use it or report it?",
            choices: [
                { text: "Use the intel", next: "use_intel" }, // New choice
                { text: "Report it", next: "report_intel" } // New choice
            ]
        },
        fight_criminal: {
            content: "Fighting the criminal leads to a risky escape. Do you pursue them or call for backup?",
            choices: [
                { text: "Pursue", next: "pursue_criminal" }, // New choice
                { text: "Call for backup", next: "call_for_backup" } // New choice
            ]
        },
        negotiate_criminal: {
            content: "Negotiating with the criminal reveals shocking motives. Do you press for more information or back off?",
            choices: [
                { text: "Press for information", next: "press_information" }, // New choice
                { text: "Back off", next: "back_off_criminal" } // New choice
            ]
        },
        enlist_help: {
            content: "Enlisting the help of allies leads to a coordinated effort. Do you attack together or split up?",
            choices: [
                { text: "Attack together", next: "attack_together" }, // New choice
                { text: "Split up", next: "split_up" } // New choice
            ]
        },
        go_alone: {
            content: "Going alone leads to unexpected challenges. Do you press on or call for help?",
            choices: [
                { text: "Press on", next: "press_on" }, // New choice
                { text: "Call for help", next: "call_for_help" } // New choice
            ]
        },
        follow_specific_clue: {
            content: "Following the specific clue leads to a hidden stash of artifacts. Do you take them back or inform the museum?",
            choices: [
                { text: "Take them back", next: "take_back" }, // New choice
                { text: "Inform the museum", next: "inform_museum" } // New choice
            ]
        },
        follow_all_lead: {
            content: "Following the lead uncovers a larger scheme. Do you inform the police or investigate further?",
            choices: [
                { text: "Inform the police", next: "inform_police" }, // New choice
                { text: "Investigate further", next: "investigate_larger_scheme" } // New choice
            ]
        },
        pursue_thief: {
            content: "Pursuing the thief leads to a thrilling chase. Do you try to catch them or call for backup?",
            choices: [
                { text: "Catch them", next: "catch_thief" }, // New choice
                { text: "Call for backup", next: "call_backup" } // New choice
            ]
        },
        call_backup: {
            content: "Calling for backup leads to a successful capture. The museum thanks you for your help.",
            choices: []
        },
        take_vehicle_evidence: {
            content: "Taking the vehicle evidence helps solve the case. You are celebrated as a hero.",
            choices: []
        },
        call_police_vehicle: {
            content: "Calling the police leads to a swift investigation. You hear about the capture later.",
            choices: []
        },
        take_back: {
            content: "Taking the artifacts back ensures their safety. You become a respected figure in the community.",
            choices: []
        },
        inform_museum: {
            content: "Informing the museum leads to a successful recovery operation. You gain their gratitude.",
            choices: []
        },
        investigate_larger_scheme: {
            content: "Investigating the larger scheme leads to uncovering a network of thieves. Do you inform the authorities or go undercover?",
            choices: [
                { text: "Inform the authorities", next: "inform_authorities" }, // New choice
                { text: "Go undercover", next: "go_undercover" } // New choice
            ]
        },
        inform_authorities: {
            content: "Informing the authorities leads to a major bust. You are recognized for your contributions.",
            choices: []
        },
        go_undercover: {
            content: "Going undercover proves dangerous but rewarding. You gather crucial evidence. Do you use it for your advantage or share it?",
            choices: [
                { text: "Use it", next: "use_evidence" }, // New choice
                { text: "Share it", next: "share_evidence" } // New choice
            ]
        },
        use_evidence: {
            content: "Using the evidence leads to a strategic advantage. Do you confront the leader or wait for backup?",
            choices: [
                { text: "Confront the leader", next: "confront_leader" }, // New choice
                { text: "Wait for backup", next: "wait_backup" } // New choice
            ]
        },
        share_evidence: {
            content: "Sharing the evidence leads to a successful operation. The authorities commend you for your bravery. The end.",
            choices: []
        },
        confront_leader: {
            content: "Confronting the leader leads to a final showdown. Do you fight or negotiate?",
            choices: [
                { text: "Fight", next: "final_fight" }, // New choice
                { text: "Negotiate", next: "final_negotiate" } // New choice
            ]
        },
        wait_backup: {
            content: "Waiting for backup leads to a strategic victory. You apprehend the leader together.",
            choices: []
        },
        final_fight: {
            content: "The final fight is intense, but you prevail. The artifact is recovered.",
            choices: []
        },
        final_negotiate: {
            content: "Negotiating leads to unexpected alliances. You uncover the entire network.",
            choices: []
        }
    }
},
TheEnigmaofLostTime: {
    "title": "The Enigma of Lost Time",
    "content": "You wake up in a mysterious room filled with clocks, all ticking in different rhythms. A strange device sits in the center of the room, glowing softly. As you approach it, a holographic figure appears, explaining that you have lost time and must solve the enigma to return to your reality.",
    "choices": [
        { "text": "Examine the clocks", "next": "examine_clocks" },
        { "text": "Interact with the device", "next": "interact_device" },
        { "text": "Ask the holographic figure for guidance", "next": "ask_hologram" }
    ],

    "nextSteps": {
        "examine_clocks": {
            "content": "Each clock has a different time and an inscription. One clock reads 'Time is a Circle.' Do you take note of the inscriptions?",
            "choices": [
                { "text": "Take notes", "next": "take_notes" },
                { "text": "Ignore the inscriptions", "next": "ignore_inscriptions" },
                { "text": "Try to set all clocks to the same time", "next": "set_clocks" }
            ]
        },
        "interact_device": {
            "content": "As you touch the device, it activates and shows a sequence of numbers and symbols. Do you try to decode it?",
            "choices": [
                { "text": "Try to decode it", "next": "decode_sequence" },
                { "text": "Press random buttons", "next": "press_buttons" },
                { "text": "Step back and observe", "next": "observe_device" }
            ]
        },
        "ask_hologram": {
            "content": "The hologram tells you that to escape, you must restore the lost time by solving the mystery of the clocks. Do you accept this challenge?",
            "choices": [
                { "text": "Accept the challenge", "next": "accept_challenge" },
                { "text": "Refuse and seek another way", "next": "refuse_challenge" }
            ]
        },
        "take_notes": {
            "content": "You jot down the inscriptions and notice a pattern. One of the clocks seems to stand out. Do you focus on that clock?",
            "choices": [
                { "text": "Focus on the standout clock", "next": "standout_clock" },
                { "text": "Check the other clocks", "next": "check_other_clocks" }
            ]
        },
        "ignore_inscriptions": {
            "content": "Ignoring the inscriptions proves unwise as the clocks start ticking faster. You feel a rush of anxiety.",
            "choices": []
        },
        "set_clocks": {
            "content": "You set all the clocks to the same time, but nothing changes. The room begins to shake.",
            "choices": []
        },
        "decode_sequence": {
            "content": "After some time, you decode the sequence, revealing a time equation. Do you input the solution into the device?",
            "choices": [
                { "text": "Input the solution", "next": "input_solution" },
                { "text": "Keep it to yourself", "next": "keep_solution" }
            ]
        },
        "press_buttons": {
            "content": "You randomly press buttons, and the lights flicker. A clock shatters, and the room fills with a blinding light.",
            "choices": []
        },
        "observe_device": {
            "content": "As you observe, the device shows glimpses of lost moments from your life. Do you wish to reclaim them?",
            "choices": [
                { "text": "Reclaim the moments", "next": "reclaim_moments" },
                { "text": "Walk away", "next": "walk_away" }
            ]
        },
        "accept_challenge": {
            "content": "The hologram gives you a riddle related to time. Do you attempt to solve it?",
            "choices": [
                { "text": "Solve the riddle", "next": "solve_riddle" },
                { "text": "Ask for a hint", "next": "ask_hint" }
            ]
        },
        "refuse_challenge": {
            "content": "Refusing the challenge, you find yourself trapped. The room begins to fade.",
            "choices": []
        },
        "standout_clock": {
            "content": "The standout clock ticks slowly and has the inscription 'Lost Time is Never Found.' You feel drawn to it. Do you touch it?",
            "choices": [
                { "text": "Touch the standout clock", "next": "touch_standout" },
                { "text": "Leave it alone", "next": "leave_standout" }
            ]
        },
        "check_other_clocks": {
            "content": "You check the other clocks but find nothing of interest. The standout clock seems to call you. Do you return to it?",
            "choices": [
                { "text": "Return to the standout clock", "next": "return_standout" },
                { "text": "Stay at the other clocks", "next": "stay_other_clocks" }
            ]
        },
        "input_solution": {
            "content": "The device whirs to life, and the clocks begin to synchronize. A portal appears. Do you enter it?",
            "choices": [
                { "text": "Enter the portal", "next": "enter_portal" },
                { "text": "Stay and explore more", "next": "stay_explore" }
            ]
        },
        "keep_solution": {
            "content": "By keeping the solution, the device powers down, and the room darkens.",
            "choices": []
        },
        "reclaim_moments": {
            "content": "You input the memories you wish to reclaim, and the device grants you glimpses of lost time. You feel whole again.",
            "choices": []
        },
        "walk_away": {
            "content": "You walk away from the device, but the memories remain lost.",
            "choices": []
        },
        "solve_riddle": {
            "content": "You solve the riddle and the hologram rewards you with a key to the device. Do you use it?",
            "choices": [
                { "text": "Use the key", "next": "use_key" },
                { "text": "Hold onto the key for later", "next": "hold_key" }
            ]
        },
        "ask_hint": {
            "content": "The hologram gives you a hint, helping you solve the riddle. Do you solve it now?",
            "choices": [
                { "text": "Solve the riddle", "next": "solve_riddle" },
                { "text": "Take time to think", "next": "think_time" }
            ]
        },
        "touch_standout": {
            "content": "You touch the standout clock, and suddenly, time freezes. Do you explore the frozen moment?",
            "choices": [
                { "text": "Explore the moment", "next": "explore_moment" },
                { "text": "Return to the device", "next": "return_device" }
            ]
        },
        "leave_standout": {
            "content": "You leave the standout clock alone, and the room begins to fade.",
            "choices": []
        },
        "return_standout": {
            "content": "You return to the standout clock, but it’s gone. The device hums ominously.",
            "choices": []
        },
        "stay_other_clocks": {
            "content": "You stay at the other clocks, but nothing happens. The room darkens.",
            "choices": []
        },
        "use_key": {
            "content": "You use the key, and the device reveals a passage back to your reality. Do you enter?",
            "choices": [
                { "text": "Enter the passage", "next": "enter_passage" },
                { "text": "Explore more", "next": "explore_more" }
            ]
        },
        "hold_key": {
            "content": "You hold onto the key, but time continues to slip away.",
            "choices": []
        },
        "think_time": {
            "content": "You take a moment to think, and the hologram starts to fade. Do you act quickly?",
            "choices": [
                { "text": "Act quickly", "next": "act_quickly" },
                { "text": "Let it fade", "next": "let_fade" }
            ]
        },
        "explore_moment": {
            "content": "You explore the frozen moment, reliving a precious memory. You feel a warmth in your heart.",
            "choices": []
        },
        "return_device": {
            "content": "You return to the device, which now pulsates with energy. Do you try to activate it again?",
            "choices": [
                { "text": "Activate the device", "next": "activate_device" },
                { "text": "Leave it alone", "next": "leave_device" }
            ]
        },
        "enter_passage": {
            "content": "You step into the passage and find yourself back in your reality, with newfound appreciation for time.",
            "choices": []
        },
        "explore_more": {
            "content": "You decide to explore more, but the clocks begin to wind down. ",
            "choices": []
        },
        "act_quickly": {
            "content": "You quickly solve the riddle and input the solution. The device powers up, revealing the way out.",
            "choices": []
        },
        "let_fade": {
            "content": "You let the hologram fade away, and the room becomes silent.",
            "choices": []
        }
    }
},

    // Sci-Fi Stories
  // Sci-Fi Stories
alienEncounter: {
    title: "Alien Encounter",
    content: "You find a mysterious spaceship crash-landed in your backyard. The lights are flickering, and strange symbols glow on the hull. What do you do?",
    choices: [
        { text: "Investigate the spaceship", next: "investigate_spaceship" },
        { text: "Call for help", next: "call_help" }
    ],
    backgroundImage: 'url("scifi1.jpg")',
    nextSteps: {
        investigate_spaceship: {
            content: "You approach the ship and see an injured alien inside. It reaches out with a glowing hand. Do you help it or stay back?",
            choices: [
                { text: "Help the alien", next: "help_alien" },
                { text: "Stay back", next: "stay_back" }
            ]
        },
        call_help: {
            content: "You call the authorities, who arrive quickly. The alien is captured, and the spaceship taken away. The end.",
            choices: []
        },
        help_alien: {
            content: "The alien thanks you telepathically and gestures to a device in its hand. It seems to be asking for help fixing it. What do you do?",
            choices: [
                { text: "Help repair the device", next: "repair_device" },
                { text: "Refuse and step away", next: "refuse_help" }
            ]
        },
        stay_back: {
            content: "The alien, sensing your hesitation, activates a defense mechanism, creating a barrier between you and the ship. Do you continue watching or leave?",
            choices: [
                { text: "Continue watching", next: "watch" },
                { text: "Leave the scene", next: "leave_scene" }
            ]
        },
        repair_device: {
            content: "As you work on the device, the alien shares glimpses of its world with you telepathically. It’s a peaceful planet in danger. Do you offer more help or stay focused on the repair?",
            choices: [
                { text: "Offer more help", next: "offer_more_help" },
                { text: "Stay focused on the repair", next: "focus_repair" }
            ]
        },
        refuse_help: {
            content: "You refuse to help, and the alien departs silently, looking disappointed. You wonder if you missed a chance at something extraordinary.",
            choices: []
        },
        watch: {
            content: "You stay at a safe distance, watching as the alien tries to fix the ship alone. It eventually succeeds and leaves, casting a glance back at you before disappearing into the stars.",
            choices: []
        },
        leave_scene: {
            content: "You walk away, deciding it's best not to get involved. The mystery of the alien remains unsolved.",
            choices: []
        },
        offer_more_help: {
            content: "The alien is grateful and allows you to enter the spaceship. You embark on a journey to its home planet. Do you stay as a guest or return to Earth?",
            choices: [
                { text: "Stay on the alien planet", next: "stay_alien_planet" },
                { text: "Return to Earth", next: "return_earth" }
            ]
        },
        focus_repair: {
            content: "With your help, the device is repaired, and the alien can communicate clearly. It thanks you and offers to take you on an interstellar adventure. Do you accept?",
            choices: [
                { text: "Accept the adventure", next: "accept_adventure" },
                { text: "Decline and stay on Earth", next: "decline_adventure" }
            ]
        },
        stay_alien_planet: {
            content: "You stay on the alien planet, learning about its culture and technology. You become a bridge between two worlds.",
            choices: []
        },
        return_earth: {
            content: "You return to Earth, with memories of the alien world and a promise to keep its secrets safe.",
            choices: []
        },
        accept_adventure: {
            content: "You embark on a thrilling journey through the galaxy, discovering new planets and species. You feel like a true explorer.",
            choices: []
        },
        decline_adventure: {
            content: "You decline the adventure, choosing to stay grounded on Earth. The alien respects your choice and departs, leaving you with an unforgettable experience.",
            choices: []
        }
    }
},
// Sci-Fi Stories
timeTravel: {
    title: "Time Travel",
    content: "In an abandoned lab, you discover a strange device with flashing lights and a dial labeled 'Year.' It appears to be a time machine. What do you do?",
    choices: [
        { text: "Use the time machine", next: "use_time_machine" },
        { text: "Leave it alone", next: "leave_alone" }
    ],
    backgroundImage: 'url("scifi2.jpg")',
    nextSteps: {
        use_time_machine: {
            content: "You set the dial to a random year and activate the machine. A vortex opens, and you're pulled in. You land in a bustling city far in the future. Do you explore or try to find a way back?",
            choices: [
                { text: "Explore the future", next: "explore_future" },
                { text: "Find a way back", next: "find_way_back" }
            ]
        },
        leave_alone: {
            content: "You decide not to meddle with time. As you walk away, you hear a faint hum from the machine, but you continue on, choosing the safe route. The end.",
            choices: []
        },
        explore_future: {
            content: "As you explore, you notice futuristic technology, floating vehicles, and advanced AI everywhere. Suddenly, you encounter a group of resistance fighters who mistake you for a spy. Do you try to explain yourself or escape?",
            choices: [
                { text: "Explain yourself", next: "explain" },
                { text: "Try to escape", next: "try_to_escape" }
            ]
        },
        find_way_back: {
            content: "You attempt to retrace your steps but accidentally change the machine's settings. You end up in ancient times, surrounded by curious villagers. Do you blend in or try to find another way back to the present?",
            choices: [
                { text: "Blend in with the villagers", next: "blend_in" },
                { text: "Search for another way", next: "search_way" }
            ]
        },
        explain: {
            content: "The resistance fighters listen as you explain your origins and believe your story. They reveal that their world is under the control of powerful corporations. Do you help them in their cause or continue exploring?",
            choices: [
                { text: "Help the resistance", next: "help_resistance" },
                { text: "Continue exploring", next: "continue_exploring" }
            ]
        },
        try_to_escape: {
            content: "You try to escape, but the resistance captures you and decides to interrogate you. Just as things get tense, you manage to convince them you're from another time. They offer you a chance to help them or return to your own time. What do you choose?",
            choices: [
                { text: "Help them", next: "help_resistance" },
                { text: "Return to your time", next: "return_home" }
            ]
        },
        blend_in: {
            content: "You successfully blend in and learn much about ancient life. Eventually, you are offered a mysterious potion that may help you travel through time. Do you drink it or refuse?",
            choices: [
                { text: "Drink the potion", next: "drink_potion" },
                { text: "Refuse the potion", next: "refuse_potion" }
            ]
        },
        search_way: {
            content: "While searching, you encounter a fellow time traveler who offers to help you. However, they have their own agenda. Do you trust them or try to fix the machine on your own?",
            choices: [
                { text: "Trust the time traveler", next: "trust_traveler" },
                { text: "Fix the machine yourself", next: "fix_machine" }
            ]
        },
        help_resistance: {
            content: "You join the resistance and help them in their fight. Together, you bring down a major corporation, changing the course of history.",
            choices: []
        },
        continue_exploring: {
            content: "You continue your exploration and discover even more incredible technologies. Eventually, you find a device that allows you to return to the present.",
            choices: []
        },
        return_home: {
            content: "You decide it's best to return to your own time, realizing the future holds its own challenges. You leave, with memories of the journey and the friends you made.",
            choices: []
        },
        drink_potion: {
            content: "The potion grants you temporary time-traveling abilities. You jump back to your own time, grateful for the experience but uncertain if it was all a dream.",
            choices: []
        },
        refuse_potion: {
            content: "You decide against the potion and settle into life in ancient times, living as a wise sage among the villagers.",
            choices: []
        },
        trust_traveler: {
            content: "The traveler leads you to a portal back to your time, but as you step through, you find yourself in an alternate timeline. The adventure continues!",
            choices: []
        },
        fix_machine: {
            content: "You successfully repair the machine and return to the present, now a master of time travel and forever changed by your journey.",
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
            content: "You align with the robots' cause and gain their trust. They ask you to help with their strategic plans. Do you assist with programming or join them in a raid?",
            choices: [
                { text: "Assist with programming", next: "assist_programming" },
                { text: "Join the raid", next: "join_raid" }
            ]
        },
        alert_authorities: {
            content: "The authorities arrest you, believing you are a conspirator. While in custody, you meet other allies. Do you try to escape or accept your fate?",
            choices: [
                { text: "Attempt to escape", next: "attempt_escape" },
                { text: "Accept your fate", next: "accept_fate" }
            ]
        },
        assist_programming: {
            content: "With your help, the robots upgrade their systems and gain new abilities. They now face a crucial decision: attack the human city or establish their own colony. What do you advise?",
            choices: [
                { text: "Attack the city", next: "attack_city" },
                { text: "Establish a colony", next: "establish_colony" }
            ]
        },
        join_raid: {
            content: "You join the robots in a raid against human facilities, but the resistance is stronger than anticipated. Do you push forward or retreat?",
            choices: [
                { text: "Push forward", next: "push_forward" },
                { text: "Retreat and regroup", next: "retreat" }
            ]
        },
        attempt_escape: {
            content: "You manage to escape and now must decide your next steps. Will you go undercover with the robots or try to expose their plans through a hidden broadcast?",
            choices: [
                { text: "Go undercover with robots", next: "undercover_robots" },
                { text: "Expose the plans", next: "expose_plans" }
            ]
        },
        accept_fate: {
            content: "You accept your fate, choosing a peaceful life in prison. However, rumors of the robot uprising spread, and you begin to wonder what might have been.",
            choices: []
        },
        attack_city: {
            content: "The robots launch an assault on the city. Do you lead the charge or stay behind to monitor the situation remotely?",
            choices: [
                { text: "Lead the charge", next: "lead_charge" },
                { text: "Monitor remotely", next: "monitor_remotely" }
            ]
        },
        establish_colony: {
            content: "The robots establish a colony, setting up a peaceful society. You are honored as one of their founders.",
            choices: []
        },
        push_forward: {
            content: "Against all odds, you break through the human defenses, but at a cost. Many robots are lost. Do you proceed or retreat to save what's left?",
            choices: [
                { text: "Proceed with the mission", next: "proceed_mission" },
                { text: "Retreat to save robots", next: "retreat_save" }
            ]
        },
        retreat: {
            content: "You regroup with the robots, choosing a new, more strategic plan. The raid's failure brings new alliances. You now have to decide whether to ally with another faction or go solo.",
            choices: [
                { text: "Ally with faction", next: "ally_faction" },
                { text: "Go solo", next: "go_solo" }
            ]
        },
        undercover_robots: {
            content: "As an undercover agent, you gather intel about the rebellion. Do you continue gathering information or sabotage their efforts?",
            choices: [
                { text: "Gather information", next: "gather_info" },
                { text: "Sabotage efforts", next: "sabotage_efforts" }
            ]
        },
        expose_plans: {
            content: "You successfully broadcast the robot's plans. Public reaction is mixed; some support the robots.",
            choices: []
        },
        lead_charge: {
            content: "You lead the robots into battle. After a hard-fought conflict, the robots secure a part of the city for themselves. You are celebrated as a hero.",
            choices: []
        },
        monitor_remotely: {
            content: "From your remote location, you control the battlefield with precision. The robots win without major losses. You are honored for your strategy.",
            choices: []
        },
        proceed_mission: {
            content: "With great sacrifice, the robots secure victory but at a steep cost. You wonder if it was worth it.",
            choices: []
        },
        retreat_save: {
            content: "Choosing to save your allies, you retreat and plan for a stronger comeback. The robots survive to fight another day.",
            choices: []
        },
        ally_faction: {
            content: "The robots join forces with a hidden faction sympathetic to their cause. Together, you create a powerful alliance.",
            choices: []
        },
        go_solo: {
            content: "You decide to work alone, but soon find yourself in dangerous territory.",
            choices: []
        },
        gather_info: {
            content: "You collect valuable intelligence, but risk being discovered. Do you continue or leave?",
            choices: [
                { text: "Continue gathering", next: "continue_gathering" },
                { text: "Leave with information", next: "leave_with_info" }
            ]
        },
        sabotage_efforts: {
            content: "You sabotage the robots' plans, crippling their rebellion. However, they soon discover your betrayal.",
            choices: []
        },
        continue_gathering: {
            content: "You gain critical insights but are ultimately discovered and captured. ",
            choices: []
        },
        leave_with_info: {
            content: "You escape with the information, delivering it to the authorities. You are celebrated for your bravery.",
            choices: []
        }
    }
},
// Sci-Fi Stories
dune: {
    title: "Dune",
    content: "You arrive on the desert planet of Arrakis, known for its valuable spice and dangerous sandworms. The fate of the planet is in your hands. What do you do?",
    choices: [
        { text: "Explore the desert", next: "explore_desert" },
        { text: "Seek the Fremen", next: "seek_fremen" },
        { text: "Investigate the spice", next: "investigate_spice" }
    ],
    nextSteps: {
        explore_desert: {
            content: "As you wander, a sandstorm approaches. Do you find shelter or try to brave the storm?",
            choices: [
                { text: "Find shelter", next: "find_shelter" },
                { text: "Brave the storm", next: "brave_storm" }
            ]
        },
        seek_fremen: {
            content: "You encounter the Fremen, a secretive group. Do you earn their trust or spy on them?",
            choices: [
                { text: "Earn their trust", next: "earn_trust" },
                { text: "Spy on the Fremen", next: "spy_fremen" }
            ]
        },
        investigate_spice: {
            content: "You uncover the spice production process and the giant sandworms it attracts. Do you try to control the production, or focus on learning more about the worms?",
            choices: [
                { text: "Control production", next: "control_production" },
                { text: "Study sandworms", next: "study_worms" }
            ]
        },
        find_shelter: {
            content: "You find a small cave and survive the storm. You realize the importance of teamwork to survive on Arrakis. What do you do?",
            choices: [
                { text: "Search for allies", next: "search_allies" },
                { text: "Continue alone", next: "continue_alone" }
            ]
        },
        brave_storm: {
            content: "The storm is fierce, and you struggle to survive. You emerge with newfound respect for the Fremen’s desert skills.",
            choices: []
        },
        earn_trust: {
            content: "The Fremen teach you the ways of the desert and the secrets of the spice. You are now one of them. What do you do next?",
            choices: [
                { text: "Lead the Fremen", next: "lead_fremen" },
                { text: "Stay and learn", next: "stay_learn" }
            ]
        },
        spy_fremen: {
            content: "You try to spy on the Fremen, but they catch you and expel you from their lands. ",
            choices: []
        },
        control_production: {
            content: "You establish control over the spice production, but it makes you a target for rivals. How do you respond?",
            choices: [
                { text: "Defend your territory", next: "defend_territory" },
                { text: "Negotiate with rivals", next: "negotiate_rivals" }
            ]
        },
        study_worms: {
            content: "You learn the sandworms' habits and realize they are vital to the ecosystem. Do you try to protect them or capture one?",
            choices: [
                { text: "Protect the worms", next: "protect_worms" },
                { text: "Attempt capture", next: "attempt_capture" }
            ]
        },
        search_allies: {
            content: "You find allies among the Fremen and other desert travelers, forming a strong alliance. Together, you thrive.",
            choices: []
        },
        continue_alone: {
            content: "You face the harsh desert alone. Without allies, your journey is fraught with peril.",
            choices: []
        },
        lead_fremen: {
            content: "Under your leadership, the Fremen rise against their oppressors. You become a legend on Arrakis.",
            choices: []
        },
        stay_learn: {
            content: "You stay and learn the desert ways, becoming deeply connected with the Fremen's traditions.",
            choices: []
        },
        defend_territory: {
            content: "You fend off attacks but realize the cost of constant conflict.",
            choices: []
        },
        negotiate_rivals: {
            content: "You broker a deal with rivals, ensuring the safety of the spice production.",
            choices: []
        },
        protect_worms: {
            content: "You become a guardian of the sandworms, respected by the Fremen.",
            choices: []
        },
        attempt_capture: {
            content: "You attempt to capture a worm, but it turns against you.",
            choices: []
        }
    }
},
//Horror Stories
hauntingPortrait:{
    title: "The Haunting Portrait",
    content: "In an old, abandoned mansion, a group of friends discovers a mysterious portrait of a woman with striking eyes. As they examine it, they feel a strange presence in the room. Legend has it that the woman was an artist who vanished without a trace, leaving behind her haunting masterpiece.",
    choices: [
        { text: "Investigate the portrait further.", next: "investigate_portrait" },
        { text: "Leave the mansion immediately.", next: "leave_mansion" },
        { text: "Try to take the portrait with you.", next: "take_portrait" }
    ],
    nextSteps: {
        investigate_portrait: {
            content: "They gather around the portrait, feeling an unexplainable connection to it. One friend, Sarah, reaches out to touch the canvas. Suddenly, the room grows cold.",
            choices: [
                { text: "Ask Sarah to step back.", next: "ask_step_back" },
                { text: "Encourage her to touch it.", next: "encourage_touch" },
                { text: "Look for clues about the artist.", next: "look_clues" }
            ]
        },
        leave_mansion: {
            content: "Feeling uneasy, the group decides to leave the mansion. As they step outside, they hear whispers calling them back. Do they ignore it or investigate further?",
            choices: [
                { text: "Ignore the whispers and leave.", next: "ignore_whispers" },
                { text: "Investigate the source of the whispers.", next: "investigate_whispers" }
            ]
        },
        take_portrait: {
            content: "They carefully remove the portrait from the wall. As they do, a gust of wind slams the door shut. The atmosphere becomes heavy, and shadows begin to dance around them.",
            choices: [
                { text: "Put the portrait back immediately.", next: "put_back" },
                { text: "Keep it and explore the mansion.", next: "explore_mansion" }
            ]
        },
        ask_step_back: {
            content: "Sarah hesitates, feeling a strange pull towards the portrait. Suddenly, the woman's eyes seem to flicker, and Sarah gasps.",
            choices: [
                { text: "Demand they leave the room.", next: "demand_leave" },
                { text: "Stay and try to communicate with the spirit.", next: "communicate_spirit" }
            ]
        },
        encourage_touch: {
            content: "Sarah touches the canvas, and a wave of energy flows through her. The eyes of the portrait glow, revealing a hidden message: 'Help me find my lost heart.'",
            choices: [
                { text: "Ask the group what they think it means.", next: "ask_group_meaning" },
                { text: "Vow to help the spirit find peace.", next: "help_spirit" }
            ]
        },
        look_clues: {
            content: "They search the mansion for clues about the artist. Among the dust and cobwebs, they find a diary that belonged to her.",
            choices: [
                { text: "Read the diary aloud.", next: "read_diary" },
                { text: "Keep the diary to investigate later.", next: "keep_diary" }
            ]
        },
        ignore_whispers: {
            content: "They ignore the whispers and continue walking away. But as they reach their car, they notice the portrait is still in their possession. It seems to be calling them back.",
            choices: [
                { text: "Return to the mansion with the portrait.", next: "return_mansion" },
                { text: "Drive away and forget about it.", next: "drive_away" }
            ]
        },
        investigate_whispers: {
            content: "Curious about the whispers, they turn back. The sound leads them to a hidden room filled with old paintings. One painting stands out—a portrait of the artist looking sorrowful.",
            choices: [
                { text: "Examine the sorrowful portrait.", next: "examine_sorrowful" },
                { text: "Look for more clues in the room.", next: "look_more_clues" }
            ]
        },
        put_back: {
            content: "They quickly put the portrait back on the wall. As they do, a soft voice fills the air, 'Thank you.' The atmosphere lightens, and the shadows recede.",
            choices: [
                { text: "Ask if the spirit is at peace now.", next: "ask_if_peace" },
                { text: "Leave the mansion with a sense of relief.", next: "leave_with_relief" }
            ]
        },
        explore_mansion: {
            content: "They decide to keep the portrait and explore the mansion further. As they walk through the dusty halls, they hear a soft whisper: 'Find my heart...'",
            choices: [
                { text: "Follow the sound of the whisper.", next: "follow_whisper" },
                { text: "Split up to cover more ground.", next: "split_up" }
            ]
        },
        demand_leave: {
            content: "They demand Sarah step back. The room grows colder, and the portrait seems to darken. A low voice echoes, 'You cannot leave me.'",
            choices: [
                { text: "Challenge the spirit.", next: "challenge_spirit" },
                { text: "Try to calm the spirit down.", next: "calm_spirit" }
            ]
        },
        communicate_spirit: {
            content: "They decide to try to communicate with the spirit. Sarah asks, 'What happened to you?' The portrait shimmers, revealing the story of betrayal and loss.",
            choices: [
                { text: "Pledge to help the spirit find closure.", next: "pledge_help" },
                { text: "Express disbelief and want to leave.", next: "express_disbelief" }
            ]
        },
        ask_group_meaning: {
            content: "They look at each other, puzzled. One friend suggests they should help the spirit, while another wants to leave the mansion.",
            choices: [
                { text: "Agree to help the spirit.", next: "help_spirit" },
                { text: "Decide it's too dangerous.", next: "too_dangerous" }
            ]
        },
        help_spirit: {
            content: "They vow to help the spirit find her lost heart. They realize they must discover the truth behind her disappearance.",
            choices: [
                { text: "Search for clues in the mansion.", next: "search_clues" },
                { text: "Consult the diary they found earlier.", next: "consult_diary" }
            ]
        },
        read_diary: {
            content: "As they read the diary aloud, they learn about the artist's life and the tragic love that ended in betrayal. 'I must find my heart,' it repeats.",
            choices: [
                { text: "Determine to find her lost love.", next: "find_lost_love" },
                { text: "Investigate the betrayal mentioned.", next: "investigate_betrayal" }
            ]
        },
        keep_diary: {
            content: "They decide to keep the diary and explore further. But the atmosphere feels heavy with anticipation.",
            choices: [
                { text: "Return to the portrait.", next: "return_portrait" },
                { text: "Search the attic for more secrets.", next: "search_attic" }
            ]
        },
        return_mansion: {
            content: "They return to the mansion with the portrait, feeling compelled to uncover its secrets. The air feels charged with energy.",
            choices: [
                { text: "Ask the spirit what she needs.", next: "ask_spirit_need" },
                { text: "Set the portrait back on the wall.", next: "set_back" }
            ]
        },
        drive_away: {
            content: "They drive away, but the whispers continue to haunt them. The portrait feels like a weight on their hearts.",
            choices: []
        },
        examine_sorrowful: {
            content: "As they examine the sorrowful portrait, they notice a resemblance to the woman in the other painting. A connection is forming.",
            choices: [
                { text: "Search for more portraits to investigate.", next: "search_more_portraits" },
                { text: "Attempt to communicate with the spirit of this portrait.", next: "communicate_sorrowful" }
            ]
        },
        look_more_clues: {
            content: "They search for more clues in the room. Hidden behind one painting, they find a locket with a picture of a man.",
            choices: [
                { text: "Take the locket and investigate further.", next: "take_locket" },
                { text: "Leave it and focus on the portraits.", next: "leave_locket" }
            ]
        },
        ask_if_peace: {
            content: "They ask if the spirit is at peace now. The air lightens, and a soft voice whispers, 'Thank you for setting me free.'",
            choices: [
                { text: "Reflect on the experience and leave.", next: "reflect_leave" },
                { text: "Stay a while longer to enjoy the moment.", next: "stay_longer" }
            ]
        },
        leave_with_relief: {
            content: "They leave the mansion, feeling a sense of relief as the whispers fade. The burden of the haunting portrait is lifted.",
            choices: []
        },
        follow_whisper: {
            content: "They decide to follow the sound of the whisper, which leads them to a hidden door behind a shelf. The door creaks open, revealing a dark passage.",
            choices: [
                { text: "Enter the dark passage.", next: "enter_passage" },
                { text: "Turn back and regroup with friends.", next: "regroup_friends" }
            ]
        },
        split_up: {
            content: "They split up to cover more ground. As Sarah explores a dusty room, she discovers a hidden easel with sketches of the woman in the portrait.",
            choices: [
                { text: "Investigate the sketches.", next: "investigate_sketches" },
                { text: "Call the others for help.", next: "call_others" }
            ]
        },
        challenge_spirit: {
            content: "They challenge the spirit, demanding to know what it wants. The air crackles with energy, and the portrait seems to pulse.",
            choices: [
                { text: "Stand their ground.", next: "stand_ground" },
                { text: "Apologize and seek understanding.", next: "apologize_understanding" }
            ]
        },
        calm_spirit: {
            content: "They try to calm the spirit down, speaking softly. The atmosphere shifts, and the portrait begins to glow faintly.",
            choices: [
                { text: "Ask the spirit to share its story.", next: "ask_spirit_story" },
                { text: "Invite the spirit to join them.", next: "invite_spirit" }
            ]
        },
        pledge_help: {
            content: "They pledge to help the spirit find closure, vowing to uncover the truth of her past.",
            choices: [
                { text: "Search for the artist's lost love.", next: "search_love" },
                { text: "Look for evidence of betrayal.", next: "evidence_betrayal" }
            ]
        },
        express_disbelief: {
            content: "They express disbelief, feeling the weight of the spirit’s story. One friend decides it's best to leave while they still can.",
            choices: [
                { text: "Leave with the group.", next: "leave_group" },
                { text: "Stay behind to uncover more secrets.", next: "stay_behind" }
            ]
        },
        search_clues: {
            content: "They search for clues, uncovering more about the artist's tragic life. The whispers grow louder as they dig deeper.",
            choices: [
                { text: "Follow the whispers to the next clue.", next: "follow_clue" },
                { text: "Decide to leave the mansion for now.", next: "leave_now" }
            ]
        },
        find_lost_love: {
            content: "They discover that the artist's lost love was a man who betrayed her trust. They must find his name to help her spirit.",
            choices: [
                { text: "Investigate the locket for clues.", next: "investigate_locket" },
                { text: "Search for his portrait in the mansion.", next: "search_him" }
            ]
        },
        investigate_betrayal: {
            content: "They investigate the betrayal, discovering that it was a fellow artist who stole her work and reputation.",
            choices: [
                { text: "Confront the spirit about this betrayal.", next: "confront_spirit" },
                { text: "Search for proof of this betrayal.", next: "search_proof" }
            ]
        },
        search_attic: {
            content: "They decide to search the attic for more secrets. Dust swirls around them as they climb the stairs.",
            choices: [
                { text: "Explore the attic thoroughly.", next: "explore_attic" },
                { text: "Leave the attic and return to the main floor.", next: "leave_attic" }
            ]
        },
        return_portrait: {
            content: "They decide to return the portrait to its original place, hoping it will help the spirit find peace.",
            choices: [
                { text: "Ask the spirit if she’s ready to move on.", next: "ask_move_on" },
                { text: "Light a candle to honor her memory.", next: "light_candle" }
            ]
        },
        take_locket: {
            content: "They take the locket and find a name inscribed inside: 'Henry.' The atmosphere thickens as they realize the significance.",
            choices: [
                { text: "Search for more information about Henry.", next: "search_henry" },
                { text: "Show the locket to the spirit.", next: "show_spirit" }
            ]
        },
        leave_locket: {
            content: "They decide to leave the locket behind, feeling it’s too heavy a burden. They return to the main hall.",
            choices: [
                { text: "Return to the portrait.", next: "return_to_portrait" },
                { text: "Explore another room.", next: "explore_another_room" }
            ]
        },
        reflect_leave: {
            content: "They reflect on their experience, realizing the importance of understanding the past. They leave with a newfound respect for the spirit.",
            choices: []
        },
        stay_longer: {
            content: "They decide to stay longer, feeling a bond with the spirit and wanting to know more.",
            choices: []
        },
        enter_passage: {
            content: "They enter the dark passage, discovering a hidden room filled with the artist’s forgotten works. The air is thick with emotion.",
            choices: [
                { text: "Examine the paintings closely.", next: "examine_paintings" },
                { text: "Search for clues about her fate.", next: "search_fate" }
            ]
        },
        regroup_friends: {
            content: "They decide to regroup with their friends, feeling the need for solidarity as they face the mystery together.",
            choices: [
                { text: "Share their findings with everyone.", next: "share_findings" },
                { text: "Ask everyone to explore separately.", next: "explore_separately" }
            ]
        },
        investigate_sketches: {
            content: "They investigate the sketches and discover the artist's unique style. One sketch has a hidden message: 'Find my heart before it’s too late.'",
            choices: [
                { text: "Dedicate themselves to finding her heart.", next: "dedicate_find_heart" },
                { text: "Leave the sketches and regroup.", next: "leave_sketches" }
            ]
        },
        call_others: {
            content: "Sarah decides to call the others for help. As they gather, the room seems to come alive with energy, urging them to uncover the truth.",
            choices: [
                { text: "Investigate the source of the energy.", next: "investigate_energy" },
                { text: "Share their findings about the sketches.", next: "share_sketches" }
            ]
        },
        stand_ground: {
            content: "They stand their ground, demanding the spirit reveal herself. The energy in the room shifts dramatically, and the portrait's eyes blaze.",
            choices: [
                { text: "Ask the spirit why she’s angry.", next: "ask_spirit_anger" },
                { text: "Plead with her to reveal her story.", next: "plead_reveal_story" }
            ]
        },
        apologize_understanding: {
            content: "They apologize, seeking to understand the spirit's plight. The atmosphere softens, and the whispers turn to gentle sighs.",
            choices: [
                { text: "Ask the spirit what she wants.", next: "ask_spirit_wants" },
                { text: "Offer to help her find peace.", next: "offer_help" }
            ]
        },
        ask_spirit_story: {
            content: "They ask the spirit to share her story. The portrait shimmers, and a voice echoes, recounting the tale of her tragic love and betrayal.",
            choices: [
                { text: "Pledge to help the spirit find closure.", next: "pledge_closure" },
                { text: "Express disbelief and want to leave.", next: "express_disbelief_2" }
            ]
        },
        invite_spirit: {
            content: "They invite the spirit to join them, feeling a connection. The portrait glows warmly, and the whispers become soothing.",
            choices: [
                { text: "Ask the spirit if she wishes to tell her story.", next: "ask_wish_tell" },
                { text: "Express gratitude for her presence.", next: "express_gratitude" }
            ]
        },
        search_love: {
            content: "They search for the artist's lost love, realizing they must find him to help her spirit rest.",
            choices: [
                { text: "Look for clues in the mansion's library.", next: "library_clues" },
                { text: "Ask locals in town about the artist's past.", next: "ask_locals" }
            ]
        },
        evidence_betrayal: {
            content: "They seek evidence of the betrayal, determined to uncover the truth and help the spirit find peace.",
            choices: [
                { text: "Search through old letters and documents.", next: "search_letters" },
                { text: "Ask the townsfolk about the artist’s reputation.", next: "ask_townsfolk" }
            ]
        },
        search_henry: {
            content: "They search for more information about Henry, determined to learn about the man who broke the artist's heart.",
            choices: [
                { text: "Explore the local archives.", next: "explore_archives" },
                { text: "Visit his family home.", next: "visit_family_home" }
            ]
        },
        show_spirit: {
            content: "They show the locket to the spirit. The portrait glows, and a soft voice says, 'He was my love.'",
            choices: [
                { text: "Ask what happened between them.", next: "ask_happened" },
                { text: "Promise to help her find him.", next: "promise_help" }
            ]
        },
        search_proof: {
            content: "They search for proof of the betrayal, uncovering a hidden letter that details the artist's anguish.",
            choices: [
                { text: "Read the letter aloud.", next: "read_letter" },
                { text: "Keep it and investigate further.", next: "keep_letter" }
            ]
        },
        explore_attic: {
            content: "They explore the attic thoroughly, discovering boxes filled with the artist's forgotten works and sketches of her lost love.",
            choices: [
                { text: "Examine the sketches closely.", next: "examine_sketches_attic" },
                { text: "Look for more personal items.", next: "look_personal_items" }
            ]
        },
        light_candle: {
            content: "They light a candle in honor of the artist, feeling the atmosphere shift as the spirit expresses her gratitude.",
            choices: []
        },
        examine_paintings: {
            content: "They examine the paintings closely, uncovering a series of events that led to her disappearance. The last painting shows her in despair.",
            choices: [
                { text: "Seek to understand her pain.", next: "understand_pain" },
                { text: "Look for clues to her fate.", next: "clues_fate" }
            ]
        },
        search_fate: {
            content: "They search for clues about the artist's fate, feeling the air grow thick with anticipation. A shiver runs down their spine.",
            choices: [
                { text: "Follow a chilling breeze coming from a corner.", next: "follow_breeze" },
                { text: "Investigate an old trunk in the corner.", next: "investigate_trunk" }
            ]
        },
        share_findings: {
            content: "They share their findings with the others, and together they piece together the artist's tragic story.",
            choices: [
                { text: "Determine to help the spirit find closure.", next: "help_closure" },
                { text: "Suggest they leave the mansion.", next: "leave_mansion_2" }
            ]
        },
        explore_separately: {
            content: "They decide to explore separately, hoping to uncover secrets faster. Each feels a chill of unease as they wander.",
            choices: [
                { text: "Explore the garden outside.", next: "explore_garden" },
                { text: "Investigate the basement.", next: "investigate_basement" }
            ]
        },
        dedicate_find_heart: {
            content: "They dedicate themselves to finding the artist's heart, vowing to uncover her past and help her spirit rest.",
            choices: [
                { text: "Search for any remaining artworks.", next: "search_artworks" },
                { text: "Explore the town for more stories.", next: "explore_town" }
            ]
        },
        leave_sketches: {
            content: "They leave the sketches, feeling the weight of the spirit's story. They regroup with their friends, sharing their unease.",
            choices: [
                { text: "Return to the portrait to reflect.", next: "return_portrait_2" },
                { text: "Leave the mansion entirely.", next: "leave_entirely" }
            ]
        },
        search_more_portraits: {
            content: "They search for more portraits, feeling drawn to them. Each one reveals a part of the artist's tragic story.",
            choices: [
                { text: "Investigate a portrait of a man with a sorrowful expression.", next: "investigate_man" },
                { text: "Examine a portrait of a child with bright eyes.", next: "examine_child" }
            ]
        },
        search_him: {
            content: "They search for his portrait in the mansion. They find a hidden room containing his painting, depicting a man full of regret.",
            choices: [
                { text: "Investigate the man’s story further.", next: "investigate_story" },
                { text: "Feel the energy and try to communicate with his spirit.", next: "communicate_man" }
            ]
        },
        ask_spirit_anger: {
            content: "They ask the spirit why she’s angry. The atmosphere grows tense, and the portrait darkens. 'Betrayed,' it whispers.",
            choices: [
                { text: "Seek the truth of her betrayal.", next: "seek_truth" },
                { text: "Try to calm the spirit's anger.", next: "calm_anger" }
            ]
        },
        plead_reveal_story: {
            content: "They plead with the spirit to reveal her story. The portrait flickers, and a scene unfolds before them—a tale of love and betrayal.",
            choices: [
                { text: "Promise to help her find closure.", next: "promise_closure" },
                { text: "Reflect on the tragic tale in silence.", next: "reflect_silence" }
            ]
        },
        ask_spirit_wants: {
            content: "They ask the spirit what she wants. The portrait's energy shifts, and she whispers, 'Find my heart.'",
            choices: [
                { text: "Commit to finding her heart.", next: "commit_find" },
                { text: "Question what 'heart' means.", next: "question_heart" }
            ]
        },
        offer_help: {
            content: "They offer to help her find peace. The spirit's energy swirls around them, creating a warm atmosphere.",
            choices: [
                { text: "Ask the spirit for guidance.", next: "ask_guidance" },
                { text: "Vow to uncover her story without hesitation.", next: "vow_uncover" }
            ]
        },
        pledge_closure: {
            content: "They pledge to help her find closure, determined to uncover the truth and bring her peace.",
            choices: [
                { text: "Search for clues about her lost love.", next: "search_love_2" },
                { text: "Investigate the betrayal deeper.", next: "investigate_betrayal_2" }
            ]
        },
        express_disbelief_2: {
            content: "They express disbelief, feeling the weight of the spirit’s tale. One friend decides it's best to leave the mansion altogether.",
            choices: [
                { text: "Leave with the group.", next: "leave_group_2" },
                { text: "Stay behind to uncover more secrets.", next: "stay_behind_2" }
            ]
        },
        follow_breeze: {
            content: "They follow a chilling breeze coming from a corner, discovering an old trunk covered in dust.",
            choices: [
                { text: "Open the trunk cautiously.", next: "open_trunk" },
                { text: "Leave it closed and explore elsewhere.", next: "leave_closed" }
            ]
        },
        investigate_trunk: {
            content: "They investigate the old trunk, finding it filled with the artist's forgotten sketches and personal items.",
            choices: [
                { text: "Examine the sketches carefully.", next: "examine_sketches_2" },
                { text: "Look for letters or diary entries.", next: "look_letters" }
            ]
        },
        help_closure: {
            content: "They determine to help the spirit find closure. The air fills with energy as they vow to honor her memory.",
            choices: [
                { text: "Search for clues about her heart.", next: "search_heart_2" },
                { text: "Investigate the betrayals further.", next: "investigate_betrayals" }
            ]
        },
        leave_mansion_2: {
            content: "They decide to leave the mansion, feeling a mix of relief and sadness. The echoes of the spirit linger in their hearts.",
            choices: []
        },
        explore_garden: {
            content: "They explore the garden outside, feeling a sense of calm. The flowers seem to whisper secrets of the past.",
            choices: [
                { text: "Look for signs of the artist's life.", next: "signs_life" },
                { text: "Sit quietly and reflect.", next: "sit_reflect" }
            ]
        },
        investigate_basement: {
            content: "They investigate the basement, feeling the weight of history. Shadows flicker in the corners, and they hear faint whispers.",
            choices: [
                { text: "Search for hidden artifacts.", next: "search_artifacts" },
                { text: "Try to communicate with any spirits present.", next: "communicate_basement" }
            ]
        },
        library_clues: {
            content: "They explore the local archives, finding books about the artist and her tragic fate. Clues begin to piece together her story.",
            choices: [
                { text: "Share the findings with the group.", next: "share_findings_2" },
                { text: "Dig deeper for hidden stories.", next: "dig_deeper" }
            ]
        },
        ask_locals: {
            content: "They ask locals in town about the artist's past. Some share tales of love, loss, and betrayal.",
            choices: [
                { text: "Seek out the most detailed story.", next: "detailed_story" },
                { text: "Share their own findings with the locals.", next: "share_findings_locals" }
            ]
        },
        explore_archives: {
            content: "They explore the local archives, uncovering more about Henry’s background and his connection to the artist.",
            choices: [
                { text: "Look for family ties or letters.", next: "look_family_letters" },
                { text: "Investigate any records of his life.", next: "investigate_records" }
            ]
        },
        visit_family_home: {
            content: "They visit Henry's family home, feeling a mixture of anticipation and dread. The house seems frozen in time.",
            choices: [
                { text: "Knock on the door and ask about Henry.", next: "knock_door" },
                { text: "Search around the property for clues.", next: "search_property" }
            ]
        },
        seek_truth: {
            content: "They seek the truth of her betrayal, determined to find the man who caused her pain.",
            choices: [
                { text: "Investigate the man's past.", next: "investigate_man_past" },
                { text: "Search for any letters that mention him.", next: "search_letters_man" }
            ]
        },
        calm_anger: {
            content: "They try to calm the spirit's anger, speaking soothing words. The energy begins to soften.",
            choices: [
                { text: "Ask her about her story gently.", next: "ask_gently" },
                { text: "Promise to help her find peace.", next: "promise_peace" }
            ]
        },
        search_artworks: {
            content: "They search for any remaining artworks of the artist, hoping to connect with her spirit through her creations.",
            choices: [
                { text: "Look in the mansion's gallery.", next: "gallery_search" },
                { text: "Ask locals if they have any pieces.", next: "ask_locals_artworks" }
            ]
        },
        explore_town: {
            content: "They explore the town for more stories about the artist, hoping to uncover lost memories.",
            choices: [
                { text: "Visit the local library.", next: "local_library" },
                { text: "Talk to the townsfolk in the square.", next: "town_square" }
            ]
        },
        leave_closed: {
            content: "They leave the trunk closed, feeling that its secrets are too heavy for now. They continue exploring the mansion.",
            choices: [
                { text: "Investigate another room.", next: "explore_another_room_2" },
                { text: "Head back to the main hall.", next: "main_hall" }
            ]
        },
        examine_sketches_2: {
            content: "They examine the sketches carefully, noting the details that reveal the artist’s emotions.",
            choices: [
                { text: "Try to recreate one of the sketches.", next: "recreate_sketch" },
                { text: "Search for a signature or date.", next: "search_signature" }
            ]
        },
        look_letters: {
            content: "They look for letters or diary entries in the trunk, hoping to uncover more of the artist's thoughts.",
            choices: [
                { text: "Read through the letters carefully.", next: "read_letters" },
                { text: "Search for a diary among the items.", next: "search_diary" }
            ]
        },
        search_heart_2: {
            content: "They search for clues about the artist's heart, determined to help her spirit find peace.",
            choices: [
                { text: "Follow the trail of whispers.", next: "follow_whispers" },
                { text: "Investigate the artist's last known whereabouts.", next: "last_known" }
            ]
        },
        investigate_betrayals: {
            content: "They investigate the betrayals further, uncovering hidden motives and secrets that led to the artist's pain.",
            choices: [
                { text: "Search for any witnesses.", next: "search_witnesses" },
                { text: "Look for evidence of the artist’s struggle.", next: "evidence_struggle" }
            ]
        },
        search_artworks_2: {
            content: "They search for any remaining artworks of the artist, hoping to connect with her spirit through her creations.",
            choices: [
                { text: "Look in the mansion's gallery.", next: "gallery_search_2" },
                { text: "Ask locals if they have any pieces.", next: "ask_locals_artworks_2" }
            ]
        },
        local_library: {
            content: "They visit the local library, searching for books or articles about the artist and her work.",
            choices: [
                { text: "Look for specific titles.", next: "search_titles" },
                { text: "Ask the librarian for help.", next: "ask_librarian" }
            ]
        },
        town_square: {
            content: "They talk to the townsfolk in the square, gathering stories and memories about the artist.",
            choices: [
                { text: "Seek out an elderly resident.", next: "elderly_resident" },
                { text: "Listen to the gossip in the square.", next: "gossip_square" }
            ]
        },
        signs_life: {
            content: "They look for signs of the artist's life in the garden, discovering old, withered flowers and remnants of a once-vibrant landscape.",
            choices: [
                { text: "Try to revive the flowers.", next: "revive_flowers" },
                { text: "Search for hidden items in the soil.", next: "search_soil" }
            ]
        },
        sit_reflect: {
            content: "They sit quietly in the garden, reflecting on the artist’s life and the stories they’ve gathered.",
            choices: [
                { text: "Meditate on the spirit's journey.", next: "meditate_journey" },
                { text: "Write down their thoughts.", next: "write_thoughts" }
            ]
        },
        search_artifacts: {
            content: "They search for hidden artifacts in the basement, hoping to uncover more about the artist's history.",
            choices: [
                { text: "Examine old furniture and objects.", next: "examine_furniture" },
                { text: "Look for boxes in the shadows.", next: "look_boxes" }
            ]
        },
        communicate_basement: {
            content: "They try to communicate with any spirits present, feeling the energy swirl around them.",
            choices: [
                { text: "Ask if any spirit wishes to speak.", next: "ask_speak" },
                { text: "Invite the spirits to share their stories.", next: "invite_share" }
            ]
        },
        investigate_man_past: {
            content: "They investigate the man's past, discovering dark secrets and ties to the artist’s disappearance.",
            choices: [
                { text: "Look for his family history.", next: "search_family_history" },
                { text: "Find any records of his behavior.", next: "search_records_behavior" }
            ]
        },
        search_letters_man: {
            content: "They search for any letters that mention him, uncovering a web of deceit and heartbreak.",
            choices: [
                { text: "Read through the letters carefully.", next: "read_letters_man" },
                { text: "Seek out the sender of the letters.", next: "seek_sender" }
            ]
        },
        open_trunk: {
            content: "They open the trunk cautiously, revealing a collection of forgotten sketches, letters, and personal items of the artist.",
            choices: [
                { text: "Examine the sketches closely.", next: "examine_sketches_3" },
                { text: "Read the letters for insights.", next: "read_letters_2" }
            ]
        },
        search_property: {
            content: "They search around the property, discovering remnants of the artist’s life—a broken paintbrush and an old canvas.",
            choices: [
                { text: "Try to piece together her story.", next: "piece_story" },
                { text: "Look for more personal items.", next: "more_personal_items" }
            ]
        },
        knock_door: {
            content: "They knock on the door, and an elderly woman answers. She seems surprised but welcomes them inside.",
            choices: [
                { text: "Ask her about Henry.", next: "ask_about_henry" },
                { text: "Share their findings about the artist.", next: "share_artist_findings" }
            ]
        },
        gallery_search: {
            content: "They look in the mansion's gallery, discovering more of the artist's works, each telling a piece of her story.",
            choices: [
                { text: "Examine a haunting landscape painting.", next: "examine_landscape" },
                { text: "Look at a self-portrait.", next: "look_self_portrait" }
            ]
        },
        examine_landscape: {
            content: "They examine the haunting landscape painting, noting the emotions captured within the brush strokes.",
            choices: [
                { text: "Feel drawn to the landscape.", next: "drawn_landscape" },
                { text: "Look for hidden details in the painting.", next: "hidden_details" }
            ]
       
        }
    }
},
anabelleDoll:{
    title: "The Haunting of Anabelle Doll",
    content: "A young couple discovers a vintage doll named Anabelle in an antique shop. Little do they know, this seemingly innocent doll holds a dark secret. Strange occurrences begin to plague their home as they uncover Anabelle's terrifying history.",
    choices: [
        { text: "Buy the doll and take it home", next: "buy_doll" },
        { text: "Leave the doll in the shop", next: "leave_doll" }
    ],
    nextSteps: {
        buy_doll: {
            content: "They take Anabelle home and place her in the living room. Soon after, odd things start to happen—objects move, eerie sounds echo, and shadows lurk. What do they decide to do?",
            choices: [
                { text: "Investigate the history of the doll", next: "investigate_history" },
                { text: "Ignore the strange occurrences", next: "ignore_occurrences" },
                { text: "Contact a paranormal expert", next: "contact_expert" }
            ]
        },
        leave_doll: {
            content: "The couple walks away from the doll, but a sense of dread lingers. As they leave, they hear a faint whisper. What do they do next?",
            choices: [
                { text: "Go back to buy the doll", next: "buy_doll" },
                { text: "Try to forget about it", next: "forget_doll" },
                { text: "Ask the shopkeeper about the doll", next: "ask_shopkeeper" }
            ]
        },
        investigate_history: {
            content: "The couple researches Anabelle's origins and finds out that she once belonged to a girl who mysteriously vanished. They realize they might have brought something sinister into their home. What’s their next step?",
            choices: [
                { text: "Conduct a séance to contact the spirit", next: "conduct_seance" },
                { text: "Try to destroy the doll", next: "destroy_doll" },
                { text: "Return the doll to the shop", next: "return_shop" }
            ]
        },
        ignore_occurrences: {
            content: "They choose to ignore the occurrences, but things escalate. Anabelle seems to move on her own, and they hear giggling at night. How do they respond?",
            choices: [
                { text: "Confront the doll about her actions", next: "confront_doll" },
                { text: "Seek help from friends", next: "seek_help" },
                { text: "Move to another room", next: "move_rooms" }
            ]
        },
        contact_expert: {
            content: "They contact a paranormal expert who arrives and sets up equipment to investigate. During the night, strange things happen. What do they do?",
            choices: [
                { text: "Stay and observe the investigation", next: "observe_investigation" },
                { text: "Leave the house until it's over", next: "leave_house" }
            ]
        },
        ask_shopkeeper: {
            content: "The shopkeeper shares chilling tales of the doll's past. Anabelle was said to be possessed. What’s their reaction?",
            choices: [
                { text: "Buy the doll out of curiosity", next: "buy_doll" },
                { text: "Leave the shop in fear", next: "leave_shop" }
            ]
        },
        conduct_seance: {
            content: "During the séance, the couple feels a cold breeze, and the lights flicker. They hear a voice calling for help. What do they do?",
            choices: [
                { text: "Ask the spirit what it wants", next: "ask_spirit" },
                { text: "End the séance immediately", next: "end_seance" }
            ]
        },
        destroy_doll: {
            content: "They attempt to destroy Anabelle, but the doll seems to resist. The atmosphere becomes heavy, and they hear a chilling laugh. What’s their next move?",
            choices: [
                { text: "Run away from the doll", next: "run_away" },
                { text: "Seek help from a priest", next: "seek_priest" }
            ]
        },
        return_shop: {
            content: "They decide to return Anabelle to the shop. However, the shopkeeper refuses to take her back, warning them of the curse. What do they do?",
            choices: [
                { text: "Leave the doll with the shopkeeper", next: "leave_with_shopkeeper" },
                { text: "Take the doll anyway", next: "take_anyway" }
            ]
        },
        confront_doll: {
            content: "The couple confronts Anabelle, demanding to know why she is causing chaos. Suddenly, the doll's eyes seem to glow. What’s their response?",
            choices: [
                { text: "Apologize and beg for forgiveness", next: "apologize_forgiveness" },
                { text: "Stand firm and demand answers", next: "demand_answers" }
            ]
        },
        seek_help: {
            content: "They seek help from friends, but when they return home, they find everything in disarray. Anabelle is missing. What do they do?",
            choices: [
                { text: "Search the house for the doll", next: "search_house" },
                { text: "Call the police", next: "call_police" }
            ]
        },
        move_rooms: {
            content: "They move Anabelle to another room, but the hauntings continue, growing more intense. What action do they take next?",
            choices: [
                { text: "Contact a paranormal group", next: "contact_group" },
                { text: "Try to communicate with Anabelle", next: "communicate_anabelle" }
            ]
        },
        observe_investigation: {
            content: "They stay and watch the expert investigate. The atmosphere thickens, and Anabelle seems to move. What do they do?",
            choices: [
                { text: "Leave the room in fear", next: "leave_room" },
                { text: "Stay and record everything", next: "record_everything" }
            ]
        },
        leave_house: {
            content: "They decide to leave the house while the investigation is ongoing. Suddenly, they hear a child's laughter. What’s their next step?",
            choices: [
                { text: "Return to the house immediately", next: "return_house" },
                { text: "Call the expert for updates", next: "call_expert" }
            ]
        },
        end_seance: {
            content: "They end the séance, but the atmosphere remains heavy. Anabelle’s laughter echoes in the room. What do they do next?",
            choices: [
                { text: "Leave the house", next: "leave_house" },
                { text: "Try to calm the spirit", next: "calm_spirit" }
            ]
        },
        ask_spirit: {
            content: "The spirit reveals it was wrongfully taken from its home. It asks for help to find peace. What do they choose to do?",
            choices: [
                { text: "Help the spirit find closure", next: "help_closure" },
                { text: "Ignore the request and flee", next: "ignore_request" }
            ]
        },
        run_away: {
            content: "They run away from the doll, but it follows them, appearing in unexpected places. How do they deal with it?",
            choices: [
                { text: "Face the doll once more", next: "face_doll" },
                { text: "Try to hide from it", next: "hide_from_doll" }
            ]
        },
        seek_priest: {
            content: "They seek a priest for an exorcism. As he arrives, Anabelle’s laughter echoes. What’s their plan?",
            choices: [
                { text: "Assist the priest in the exorcism", next: "assist_exorcism" },
                { text: "Run away during the ritual", next: "run_during_ritual" }
            ]
        },
        leave_with_shopkeeper: {
            content: "They leave the doll with the shopkeeper, who warns them of dire consequences. What do they do next?",
            choices: [
                { text: "Take the shopkeeper's warning seriously", next: "take_warning" },
                { text: "Laugh it off and leave", next: "laugh_off" }
            ]
        },
        take_anyway: {
            content: "They decide to take Anabelle anyway, despite the warning. What happens next is chilling.",
            choices: [
                { text: "The hauntings intensify", next: "intensify_hauntings" },
                { text: "Anabelle reveals her dark powers", next: "dark_powers" }
            ]
        },
        apologize_forgiveness: {
            content: "The couple apologizes to Anabelle, and the room grows quiet. But has the spirit forgiven them?",
            choices: [
                { text: "They feel a sense of relief", next: "sense_relief" },
                { text: "Anabelle's eyes glow brighter", next: "eyes_glow" }
            ]
        },
        demand_answers: {
            content: "They demand answers, and the doll suddenly falls to the floor, breaking into pieces. What do they do?",
            choices: [
                { text: "Investigate the doll's pieces", next: "investigate_pieces" },
                { text: "Fearfully retreat", next: "fear_retreat" }
            ]
        },
        search_house: {
            content: "They search the house frantically for Anabelle, finding eerie messages written in her handwriting. What do they do?",
            choices: [
                { text: "Try to decipher the messages", next: "decipher_messages" },
                { text: "Panic and leave the house", next: "panic_leave" }
            ]
        },
        call_police: {
            content: "They call the police to report the missing doll, but the officers think they’re joking. What do they do next?",
            choices: [
                { text: "Insist on the seriousness of the situation", next: "insist_serious" },
                { text: "Hang up and try to handle it themselves", next: "handle_themselves" }
            ]
        },
        contact_group: {
            content: "They contact a paranormal group for help. The group arrives and starts setting up equipment. What happens next?",
            choices: [
                { text: "Observe their methods", next: "observe_methods" },
                { text: "Question their legitimacy", next: "question_legitimacy" }
            ]
        },
        communicate_anabelle: {
            content: "They try to communicate with Anabelle directly. Suddenly, the doll responds. What do they ask?",
            choices: [
                { text: "What do you want?", next: "what_want" },
                { text: "Why are you haunting us?", next: "haunting_us" }
            ]
        },
        leave_room: {
            content: "They leave the room but hear the door slam shut behind them. What’s their next move?",
            choices: [
                { text: "Pound on the door to get back in", next: "pound_door" },
                { text: "Look for another way in", next: "find_way_in" }
            ]
        },
        record_everything: {
            content: "They start recording everything, capturing eerie phenomena on tape. What do they do next?",
            choices: [
                { text: "Share the footage online", next: "share_footage" },
                { text: "Keep it to themselves", next: "keep_to_self" }
            ]
        },
        return_house: {
            content: "They return to the house, but the atmosphere feels heavier. Anabelle sits in the living room, waiting. What do they do?",
            choices: [
                { text: "Approach her cautiously", next: "approach_cautiously" },
                { text: "Run back outside", next: "run_outside" }
            ]
        },
        calm_spirit: {
            content: "They try to calm the spirit, promising to help it find peace. The air grows still. What happens next?",
            choices: [
                { text: "The spirit calms down", next: "spirit_calms" },
                { text: "The doll transforms", next: "doll_transforms" }
            ]
        },
        help_closure: {
            content: "They help the spirit find closure, and Anabelle begins to change. What do they choose to do next?",
            choices: [
                { text: "Keep the doll", next: "keep_doll" },
                { text: "Release the spirit", next: "release_spirit" }
            ]
        },
        ignore_request: {
            content: "They ignore the spirit’s request and feel a chill in the air. What do they do?",
            choices: [
                { text: "Try to leave the house", next: "leave_house" },
                { text: "Prepare for a confrontation", next: "prepare_confrontation" }
            ]
        },
        face_doll: {
            content: "They face the doll, determined to confront whatever darkness lies within. What’s their next action?",
            choices: [
                { text: "Demand it leave", next: "demand_leave" },
                { text: "Attempt to communicate", next: "attempt_communicate" }
            ]
        },
        hide_from_doll: {
            content: "They try to hide from Anabelle, but she always finds them. What do they do?",
            choices: [
                { text: "Face their fears", next: "face_fears" },
                { text: "Seek shelter elsewhere", next: "shelter_elsewhere" }
            ]
        },
        assist_exorcism: {
            content: "They assist the priest during the exorcism, chanting prayers. Anabelle starts to shake violently. What do they do?",
            choices: [
                { text: "Continue praying", next: "continue_praying" },
                { text: "Run away in fear", next: "run_away_exorcism" }
            ]
        },
        run_during_ritual: {
            content: "They panic and run away during the exorcism. Outside, they hear Anabelle's voice calling for them. What’s their next move?",
            choices: [
                { text: "Go back inside", next: "go_back_inside" },
                { text: "Stay outside and wait", next: "stay_outside" }
            ]
        },
        take_warning: {
            content: "They take the shopkeeper's warning seriously and decide to never think of Anabelle again. What’s their next step?",
            choices: [
                { text: "Try to move on", next: "try_move_on" },
                { text: "Research other haunted dolls", next: "research_haunted_dolls" }
            ]
        },
        laugh_off: {
            content: "They laugh off the shopkeeper's warning, but soon find themselves facing haunting visions. How do they cope?",
            choices: [
                { text: "Seek help from friends", next: "seek_friends" },
                { text: "Investigate the doll further", next: "investigate_further" }
            ]
        },
        intensify_hauntings: {
            content: "The hauntings intensify, leaving them terrified and exhausted. What do they do?",
            choices: [
                { text: "Leave the house for good", next: "leave_for_good" },
                { text: "Try to confront Anabelle once more", next: "confront_anabelle_again" }
            ]
        },
        dark_powers: {
            content: "Anabelle reveals her dark powers, offering the couple a deal. What do they choose?",
            choices: [
                { text: "Accept the deal", next: "accept_deal" },
                { text: "Reject the deal and flee", next: "reject_deal" }
            ]
        },
        sense_relief: {
            content: "They feel a sense of relief wash over them, and Anabelle begins to change. What happens next?",
            choices: [
                { text: "The doll becomes lifelike", next: "lifelike_doll" },
                { text: "Anabelle reveals her true self", next: "true_self" }
            ]
        },
        eyes_glow: {
            content: "Anabelle’s eyes glow brighter, and the atmosphere grows cold. What do they do?",
            choices: [
                { text: "Run away", next: "run_away" },
                { text: "Stand their ground", next: "stand_ground" }
            ]
        },
        investigate_pieces: {
            content: "They investigate the broken pieces of Anabelle. Strange symbols are etched into them. What do they do?",
            choices: [
                { text: "Try to put the doll back together", next: "put_together" },
                { text: "Leave the pieces alone", next: "leave_pieces" }
            ]
        },
        fear_retreat: {
            content: "They fearfully retreat, but Anabelle’s spirit seems to linger, causing chaos in their home. What’s their next step?",
            choices: [
                { text: "Try to reason with the spirit", next: "reason_spirit" },
                { text: "Call for help", next: "call_help" }
            ]
        },
        decipher_messages: {
            content: "They try to decipher the eerie messages and realize they form a chilling warning. What do they do next?",
            choices: [
                { text: "Follow the warning", next: "follow_warning" },
                { text: "Ignore the messages", next: "ignore_messages" }
            ]
        },
        panic_leave: {
            content: "They panic and leave the house, but find it hard to escape the chilling presence of Anabelle. What do they do?",
            choices: [
                { text: "Seek refuge with a friend", next: "refuge_friend" },
                { text: "Try to confront their fears", next: "confront_fears" }
            ]
        },
        insist_serious: {
            content: "They insist on the seriousness of the situation, but the police dismiss them. Frustrated, what do they do next?",
            choices: [
                { text: "Gather evidence to show them", next: "gather_evidence" },
                { text: "Take matters into their own hands", next: "take_matters" }
            ]
        },
        handle_themselves: {
            content: "They decide to handle the situation themselves, but the hauntings become increasingly terrifying. What’s their next move?",
            choices: [
                { text: "Call a paranormal investigator", next: "call_investigator" },
                { text: "Try to cleanse the house", next: "cleanse_house" }
            ]
        },
        observe_methods: {
            content: "They observe the methods of the paranormal group, but things take a dark turn. What do they do?",
            choices: [
                { text: "Join their efforts", next: "join_efforts" },
                { text: "Leave the scene", next: "leave_scene" }
            ]
        },
        question_legitimacy: {
            content: "They question the legitimacy of the paranormal group, causing tension. What’s their next action?",
            choices: [
                { text: "Apologize and participate", next: "apologize_participate" },
                { text: "Leave and find another solution", next: "find_solution" }
            ]
        },
        attempt_communicate: {
            content: "They attempt to communicate with Anabelle, seeking a truce. Suddenly, the atmosphere shifts. What do they do?",
            choices: [
                { text: "Push forward with the communication", next: "push_communication" },
                { text: "Back away in fear", next: "back_away" }
            ]
        },
        demand_leave: {
            content: "They demand Anabelle leave their home. The lights flicker, and a voice responds. What do they choose to do?",
            choices: [
                { text: "Stand firm", next: "stand_firm" },
                { text: "Cower in fear", next: "cower_fear" }
            ]
        },
        prepare_confrontation: {
            content: "They prepare for a confrontation with Anabelle. What strategy do they decide to use?",
            choices: [
                { text: "Use salt to ward off evil", next: "use_salt" },
                { text: "Try to reason with her", next: "reason_with_her" }
            ]
        },
        leave_for_good: {
            content: "They leave the house for good, seeking a new life away from Anabelle’s influence. But has she truly left them?",
            choices: [
                { text: "Move far away", next: "move_far" },
                { text: "Live with the memories", next: "live_memories" }
            ]
        },
        confront_anabelle_again: {
            content: "They confront Anabelle again, determined to end the haunting. What’s their next step?",
            choices: [
                { text: "Challenge her power", next: "challenge_power" },
                { text: "Beg for mercy", next: "beg_mercy" }
            ]
        },
        accept_deal: {
            content: "They accept Anabelle's deal, believing they can handle the consequences. But what price will they pay?",
            choices: [
                { text: "Gain dark powers", next: "gain_dark_powers" },
                { text: "Become her eternal servants", next: "eternal_servants" }
            ]
        },
        reject_deal: {
            content: "They reject the deal and flee, but Anabelle's wrath follows them. How do they cope?",
            choices: [
                { text: "Find a way to break the curse", next: "break_curse" },
                { text: "Seek refuge in a holy place", next: "holy_place" }
            ]
        },
        lifelike_doll: {
            content: "Anabelle transforms into a lifelike figure, captivating them. What’s their reaction?",
            choices: [
                { text: "Engage with her", next: "engage_with_her" },
                { text: "Try to escape", next: "try_escape" }
            ]
        },
        true_self: {
            content: "Anabelle reveals her true self, a tragic spirit. What’s their next move?",
            choices: [
                { text: "Listen to her story", next: "listen_story" },
                { text: "Reject her plea", next: "reject_plea" }
            ]
        }
    }
},
midnightstory:{
    title: "The Midnight Train",
    content: "At the stroke of midnight, a group of friends gathers around a flickering candle, ready to share ghost stories. One friend, Alex, suggests telling the legend of The Midnight Story, a tale said to summon a spirit if told in the dark.",
    choices: [
        { text: "Continue the story.", next: "continue_story" },
        { text: "Stop the story and leave.", next: "stop_story" },
        { text: "Light more candles for comfort.", next: "light_candles" }
    ],
    nextSteps: {
        continue_story: {
            content: "Alex begins to narrate the story: 'Many years ago, in a small village, there was a storyteller named Elysia. She was known for her enchanting tales, but one night, she told a story so dark that it awakened an ancient spirit.'",
            choices: [
                { text: "Eager to hear more, the friends listen closely.", next: "listen_closely" },
                { text: "Feeling uneasy, they suggest stopping.", next: "suggest_stopping" },
                { text: "They debate whether the story is real.", next: "debate_reality" }
            ]
        },
        stop_story: {
            content: "Suddenly, the lights flicker, and a chill runs through the room. 'What if the story is true?' someone whispers, glancing nervously around.",
            choices: [
                { text: "Decide to continue the story anyway.", next: "continue_anyway" },
                { text: "Check the windows and doors for safety.", next: "check_windows" },
                { text: "Leave the house altogether.", next: "leave_house" }
            ]
        },
        light_candles: {
            content: "They light more candles, trying to dispel the dark. But the flickering flames only add to the eerie atmosphere.",
            choices: [
                { text: "Continue with the story.", next: "continue_with_story" },
                { text: "Change the topic to something lighter.", next: "change_topic" }
            ]
        },
        listen_closely: {
            content: "Elysia's tale unfolds: 'Lila found an old book with a locked clasp. As she opened it, the pages whispered to her, urging her to seek the spirit. With a brave heart, she called upon the Whispering Shadow...'",
            choices: [
                { text: "Lila wishes for adventure beyond her village.", next: "wish_adventure" },
                { text: "Lila wishes for power to change her fate.", next: "wish_power" },
                { text: "Lila wishes for knowledge of the world’s secrets.", next: "wish_knowledge" }
            ]
        },
        suggest_stopping: {
            content: "Some friends express their discomfort, suggesting it might be best to stop the story now.",
            choices: [
                { text: "Lure them back to the story.", next: "lure_back" },
                { text: "Agree to stop and tell a funny story instead.", next: "tell_funny_story" }
            ]
        },
        debate_reality: {
            content: "The friends argue about the reality of the story. Some feel intrigued, while others are frightened.",
            choices: [
                { text: "Laugh it off and continue.", next: "laugh_it_off" },
                { text: "Suggest telling a lighter story instead.", next: "suggest_lighter_story" }
            ]
        },
        continue_anyway: {
            content: "They brush off their fears and continue the story. Alex's voice grows more intense, drawing them in.",
            choices: [
                { text: "Continue listening to the tale.", next: "continue_tale" },
                { text: "Stop and leave the room.", next: "leave_room" }
            ]
        },
        check_windows: {
            content: "They nervously check the windows and doors, trying to ensure they are safe.",
            choices: [
                { text: "Feel reassured and return to the story.", next: "return_to_story" },
                { text: "Decide to leave the house together.", next: "leave_together" }
            ]
        },
        leave_house: {
            content: "They decide to leave the house altogether, feeling the weight of the story pressing down on them.",
            choices: []
        },
        continue_with_story: {
            content: "They choose to continue the story, despite the eerie atmosphere. 'What will Lila wish for?' they ponder.",
            choices: [
                { text: "Adventure beyond her village.", next: "wish_adventure" },
                { text: "Power to change her fate.", next: "wish_power" },
                { text: "Knowledge of the world’s secrets.", next: "wish_knowledge" }
            ]
        },
        change_topic: {
            content: "They try to change the topic to something lighter, but the atmosphere remains tense.",
            choices: []
        },
        wish_adventure: {
            content: "The spirit granted Lila's wish, and she was transported to far-off lands. But with each adventure, she lost a piece of her soul. Eventually, she returned home, forever changed.",
            choices: [
                { text: "Reflect on the moral of Lila's story.", next: "reflect_moral" },
                { text: "Dismiss it as just a story.", next: "dismiss_story" }
            ]
        },
        wish_power: {
            content: "Lila became the most powerful sorceress in the land. However, the power corrupted her, and she ended up alone, feared by all.",
            choices: [
                { text: "Discuss the dangers of power.", next: "discuss_dangers" },
                { text: "Laugh it off and share another story.", next: "share_another_story" }
            ]
        },
        wish_knowledge: {
            content: "Lila gained unparalleled wisdom but discovered dark truths that drove her to madness. The knowledge weighed heavily on her heart.",
            choices: [
                { text: "Reflect on the burden of knowledge.", next: "reflect_burden" },
                { text: "Change the subject completely.", next: "change_subject" }
            ]
        },
        reflect_moral: {
            content: "They reflect on the moral of Lila's story, realizing the weight of their own wishes.",
            choices: []
        },
        dismiss_story: {
            content: "They dismiss the story as mere fiction, shaking off the chills down their spines.",
            choices: []
        },
        discuss_dangers: {
            content: "They discuss the dangers of power and how it can corrupt even the best of intentions.",
            choices: []
        },
        share_another_story: {
            content: "They laugh it off and share another story, lightening the mood.",
            choices: []
        },
        reflect_burden: {
            content: "They reflect on the burden of knowledge and the importance of what they wish to know.",
            choices: []
        },
        change_subject: {
            content: "They quickly change the subject to something more lighthearted.",
            choices: []
        },
        continue_tale: {
            content: "They lean in closer, captivated by the tale. 'And so, Lila was faced with the consequences of her choices...' What do they think will happen next?",
            choices: []
        },
        leave_room: {
            content: "They decide to leave the room, feeling the story has gone too far.",
            choices: []
        },
        return_to_story: {
            content: "They feel reassured and return to the story, eager to know what happens next.",
            choices: []
        },
        leave_together: {
            content: "They decide to leave together, feeling the weight of the story behind them.",
            choices: []
        },
        laugh_it_off: {
            content: "They laugh it off, determined not to let a story scare them. They continue to share tales into the night.",
            choices: []
        },
        suggest_lighter_story: {
            content: "They suggest telling a lighter story instead, hoping to lighten the mood.",
            choices: []
        }
    }
},

voicesFromTheGraves:{
    title: "Voices from the Graves",
    content: "You move to a town known for its haunted cemetery, where legends speak of voices calling out to those who dare to visit. Locals claim the voices belong to restless spirits searching for peace. One night, you hear whispers outside your window, drawing you toward the graveyard.",
    choices: [
        { text: "Visit the cemetery at midnight", next: "visit_cemetery" },
        { text: "Ignore the whispers and stay inside", next: "stay_inside" },
        { text: "Research the cemetery’s history", next: "research_history" }
    ],
    nextSteps: {
        visit_cemetery: {
            content: "You arrive at the cemetery under a full moon, feeling a chill as the whispers grow louder. Shadowy figures appear near the gravestones, seemingly calling your name.",
            choices: [
                { text: "Approach the shadows", next: "approach_shadows" },
                { text: "Turn back and leave", next: "leave_cemetery" },
                { text: "Speak to the shadows", next: "speak_shadows" }
            ]
        },
        stay_inside: {
            content: "You decide to ignore the whispers, but they become louder each night, disturbing your sleep. Strange events begin happening in your house.",
            choices: [
                { text: "Finally go to the cemetery", next: "go_to_cemetery" },
                { text: "Consult a paranormal expert", next: "consult_expert" }
            ]
        },
        research_history: {
            content: "You uncover that the cemetery holds the graves of people who met mysterious fates. It’s said they can only find peace if someone listens to their stories.",
            choices: [
                { text: "Decide to listen to the voices", next: "listen_voices" },
                { text: "Look for clues in old newspapers", next: "old_newspapers" }
            ]
        },
        approach_shadows: {
            content: "You approach the shadows, feeling an icy chill. The figures are ghostly remnants of people from different eras, each looking at you with sorrowful eyes.",
            choices: [
                { text: "Ask them why they’re here", next: "ask_reasons" },
                { text: "Offer to help them find peace", next: "offer_help" }
            ]
        },
        leave_cemetery: {
            content: "You decide to leave, but an unseen force pulls you back. It’s as if the spirits are unwilling to let you go without hearing them out.",
            choices: [
                { text: "Surrender and listen to the voices", next: "surrender_listen" },
                { text: "Try to resist and run", next: "resist_run" }
            ]
        },
        speak_shadows: {
            content: "You speak, and the shadows whisper back, their voices filled with desperation. They tell you stories of unfinished business and betrayal.",
            choices: [
                { text: "Listen to each story in detail", next: "listen_stories" },
                { text: "Tell them you’ll return another night", next: "return_later" }
            ]
        },
        go_to_cemetery: {
            content: "You finally make your way to the cemetery, where the voices intensify, surrounding you. It’s as though they’ve been waiting for you all along.",
            choices: [
                { text: "Face the voices bravely", next: "face_voices" },
                { text: "Ask what they want from you", next: "ask_demand" }
            ]
        },
        consult_expert: {
            content: "A paranormal expert advises you to listen to the voices, as they may be seeking closure. They suggest you visit the cemetery and try to understand their stories.",
            choices: [
                { text: "Follow the expert’s advice", next: "visit_expert_advice" },
                { text: "Ignore the advice and stay away", next: "ignore_advice" }
            ]
        },
        listen_voices: {
            content: "You make your way to the cemetery and open yourself to the voices. They whisper about lives cut short, revealing secrets from beyond the grave.",
            choices: [
                { text: "Help them find peace", next: "help_spirits" },
                { text: "Ask them for guidance", next: "seek_guidance" }
            ]
        },
        old_newspapers: {
            content: "The old newspapers reveal a series of mysterious deaths, each victim linked to the same cursed family. The whispers you’ve been hearing may be them.",
            choices: [
                { text: "Try to contact the cursed family", next: "contact_family" },
                { text: "Return to the cemetery armed with knowledge", next: "armed_with_knowledge" }
            ]
        },
        ask_reasons: {
            content: "The spirits tell you that they are bound to the cemetery, unable to move on due to unresolved matters in life.",
            choices: [
                { text: "Agree to help resolve their matters", next: "resolve_matters" },
                { text: "Tell them to let go and move on", next: "tell_move_on" }
            ]
        },
        offer_help: {
            content: "They reveal that only by having someone listen to their tales can they move on. One spirit hands you an object they treasured in life.",
            choices: [
                { text: "Keep the object as a connection", next: "keep_object" },
                { text: "Bury the object to give them peace", next: "bury_object" }
            ]
        },
        surrender_listen: {
            content: "You surrender to the pull of the voices and let them share their stories. You realize each tale is connected to a tragedy in town history.",
            choices: [
                { text: "Work to solve the mysteries", next: "solve_mysteries" },
                { text: "Leave, feeling haunted by what you heard", next: "leave_haunted" }
            ]
        },
        resist_run: {
            content: "You try to run, but the spirits’ whispers follow you home. From that night onward, their voices haunt your every step.",
            choices: []
        },
        listen_stories: {
            content: "You listen to each story, discovering heartbreak and betrayal. With every tale, the spirits’ voices grow fainter, as if they are finding peace.",
            choices: [
                { text: "Stay until the voices completely disappear", next: "stay_until_silent" },
                { text: "Leave before the final voice fades", next: "leave_early" }
            ]
        },
        return_later: {
            content: "You promise to return, but as you leave, you feel a weight on your shoulders, as though the spirits are clinging to you.",
            choices: [
                { text: "Return to fulfill your promise", next: "return_fulfill" },
                { text: "Ignore the promise and avoid the cemetery", next: "avoid_cemetery" }
            ]
        },
        face_voices: {
            content: "You face the voices bravely, demanding to know why they are haunting you. They reveal that they need someone to remember them.",
            choices: [
                { text: "Agree to remember them", next: "agree_remember" },
                { text: "Refuse and demand they leave", next: "refuse_demand" }
            ]
        },
        ask_demand: {
            content: "The voices tell you they seek a witness to their lives. They ask you to write down their stories so they can be remembered.",
            choices: [
                { text: "Write down their stories", next: "write_stories" },
                { text: "Refuse, fearing you’ll become haunted", next: "refuse_haunted" }
            ]
        },
        // Endings
        stay_until_silent: {
            content: "You stay until the last voice fades, and the cemetery falls silent. The spirits are finally at peace, and you feel a calmness surround you.",
            choices: []
        },
        leave_early: {
            content: "You leave before the last voice disappears, and an eerie feeling follows you. From that day on, faint whispers continue to haunt you.",
            choices: []
        },
        return_fulfill: {
            content: "You return to keep your promise, and the spirits thank you by leaving you with a sense of peace, as they fade into the afterlife.",
            choices: []
        },
        avoid_cemetery: {
            content: "Ignoring your promise, you feel guilt and shadows lingering around you. The spirits never leave, clinging to your memories.",
            choices: []
        },
        agree_remember: {
            content: "You promise to remember the spirits. In return, they grant you a sense of peace, and from that night on, you feel a comforting presence.",
            choices: []
        },
        refuse_demand: {
            content: "You refuse, and their whispers turn to wails. You feel a heavy burden as though their unfinished stories will haunt you forever.",
            choices: []
        },
        write_stories: {
            content: "You write down the spirits’ stories, and with each word, the voices fade until there’s only silence. The spirits are finally at rest.",
            choices: []
        },
        refuse_haunted: {
            content: "You refuse to write, fearing the consequences. The voices continue to haunt you, their whispers echoing in your ears whenever you’re alone.",
            choices: []
        }
    }
},
curseOfTheMummy:{
    title: "The Curse of the Mummy",
    content: "You’re an archaeologist on an expedition to Egypt, where you and your team discover an ancient tomb rumored to be cursed. Legends say that anyone who disturbs the mummy inside will face grave consequences. As you prepare to enter the tomb, an eerie presence fills the air, warning you to turn back.",
    choices: [
        { text: "Enter the tomb despite the warnings", next: "enter_tomb" },
        { text: "Turn back and respect the legends", next: "turn_back" },
        { text: "Research the curse’s origins", next: "research_curse" }
    ],
    nextSteps: {
        enter_tomb: {
            content: "You and your team step inside the tomb, and immediately, the air turns cold. Strange hieroglyphs cover the walls, and a dark, heavy silence blankets the space. In the distance, you see the mummy’s sarcophagus, looming ominously.",
            choices: [
                { text: "Open the sarcophagus", next: "open_sarcophagus" },
                { text: "Examine the hieroglyphs for clues", next: "examine_hieroglyphs" },
                { text: "Leave the tomb immediately", next: "leave_immediately" }
            ]
        },
        turn_back: {
            content: "You choose not to enter, but you feel a strange force urging you to return to the tomb. That night, you experience disturbing dreams of ancient rituals and the mummy calling out to you.",
            choices: [
                { text: "Return to the tomb", next: "return_tomb" },
                { text: "Try to banish the nightmares", next: "banish_nightmares" }
            ]
        },
        research_curse: {
            content: "You research the legend of the curse and learn that the tomb belonged to an ancient priest who was betrayed. It’s said he vowed revenge on anyone who disturbed his rest.",
            choices: [
                { text: "Seek to lift the curse by performing a ritual", next: "perform_ritual" },
                { text: "Ignore the curse and continue the excavation", next: "ignore_curse" }
            ]
        },
        open_sarcophagus: {
            content: "As you open the sarcophagus, a gust of icy air escapes. The mummy’s eyes seem to glow, and you feel a presence watching you. An inscription warns that whoever awakens the mummy shall suffer a cursed fate.",
            choices: [
                { text: "Take an artifact from the sarcophagus", next: "take_artifact" },
                { text: "Quickly close the sarcophagus and leave", next: "close_sarcophagus" }
            ]
        },
        examine_hieroglyphs: {
            content: "The hieroglyphs tell the story of a betrayal and a curse placed upon the tomb. The writings warn of misfortune and madness for any intruder.",
            choices: [
                { text: "Continue exploring deeper into the tomb", next: "explore_deeper" },
                { text: "Leave the tomb after reading the warnings", next: "leave_after_reading" }
            ]
        },
        leave_immediately: {
            content: "You decide to leave, but strange things begin happening to you. You feel an invisible presence following you, and your team begins to experience unusual illnesses.",
            choices: [
                { text: "Return to break the curse", next: "return_break_curse" },
                { text: "Seek help from a local mystic", next: "seek_mystic" }
            ]
        },
        return_tomb: {
            content: "You return to the tomb, feeling compelled to understand the source of the curse. As you enter, a faint voice calls your name.",
            choices: [
                { text: "Follow the voice deeper into the tomb", next: "follow_voice" },
                { text: "Try to communicate with the spirit", next: "communicate_spirit" }
            ]
        },
        banish_nightmares: {
            content: "You attempt various remedies, but the nightmares persist. You wake each night drenched in sweat, hearing whispers calling you back to the tomb.",
            choices: [
                { text: "Finally give in and return to the tomb", next: "finally_return" },
                { text: "Consult an expert in ancient curses", next: "consult_expert" }
            ]
        },
        perform_ritual: {
            content: "You gather the necessary items for the ritual and perform it inside the tomb. As you chant, the ground trembles, and a figure appears before you.",
            choices: [
                { text: "Ask the spirit for forgiveness", next: "ask_forgiveness" },
                { text: "Demand the curse be lifted", next: "demand_lift_curse" }
            ]
        },
        ignore_curse: {
            content: "You choose to ignore the curse, but soon, eerie events begin to plague the team. Equipment malfunctions, and shadows seem to move on their own.",
            choices: [
                { text: "Continue with the excavation undeterred", next: "continue_excavation" },
                { text: "Attempt to appease the spirits", next: "appease_spirits" }
            ]
        },
        take_artifact: {
            content: "You take an ancient amulet from the sarcophagus. That night, you feel a tightness around your neck and see shadowy figures lurking around you.",
            choices: [
                { text: "Return the artifact to the tomb", next: "return_artifact" },
                { text: "Keep the artifact and seek protection", next: "seek_protection" }
            ]
        },
        close_sarcophagus: {
            content: "You quickly close the sarcophagus, but the air feels charged with energy. Your team senses something has awoken, and mysterious symbols appear on the walls.",
            choices: [
                { text: "Investigate the symbols", next: "investigate_symbols" },
                { text: "Run out of the tomb", next: "run_out" }
            ]
        },
        explore_deeper: {
            content: "Venturing deeper, you find hidden chambers with more warnings. Your flashlight flickers, and the air grows colder as you sense a presence.",
            choices: [
                { text: "Continue exploring despite the dangers", next: "explore_further" },
                { text: "Turn back while you still can", next: "turn_back_while_can" }
            ]
        },
        leave_after_reading: {
            content: "You leave the tomb, but strange occurrences follow you. Shadows appear at night, and you feel watched. The curse seems to have followed you.",
            choices: [
                { text: "Return to appease the mummy", next: "appease_mummy" },
                { text: "Ignore the warnings and move on", next: "move_on" }
            ]
        },
        // Endings
        follow_voice: {
            content: "You follow the voice into a hidden chamber where the spirit of the mummy awaits. It tells you of betrayal and suffering, asking you to avenge it before it can rest.",
            choices: []
        },
        communicate_spirit: {
            content: "You attempt to communicate, and the spirit shares its story. After listening, you promise to honor its memory, and a sense of calm fills the tomb as the curse fades.",
            choices: []
        },
        finally_return: {
            content: "Giving in to the call, you return to the tomb and face the spirit. You beg forgiveness, and the mummy’s spirit finally rests, freeing you from its grasp.",
            choices: []
        },
        consult_expert: {
            content: "An expert advises a ritual to honor the spirit. You perform it, and the curse lifts as the mummy’s spirit finds peace.",
            choices: []
        },
        ask_forgiveness: {
            content: "The spirit forgives you, thanking you for your humility. You feel the weight of the curse lift, and the tomb becomes peaceful once again.",
            choices: []
        },
        demand_lift_curse: {
            content: "The spirit, angered by your demand, intensifies the curse. Shadows follow you forever, and misfortune haunts you wherever you go.",
            choices: []
        },
        continue_excavation: {
            content: "Ignoring the warnings, you press on. The curse takes its toll, and members of your team disappear mysteriously, one by one.",
            choices: []
        },
        appease_spirits: {
            content: "You make an offering and ask for peace. Gradually, the eerie phenomena stop, and the spirit rests, releasing the curse.",
            choices: []
        },
        return_artifact: {
            content: "You return the amulet, and immediately, the eerie events cease. The mummy’s spirit acknowledges your respect, and the curse is lifted.",
            choices: []
        },
        seek_protection: {
            content: "Keeping the artifact, you experience terrifying visions. No protection seems strong enough, and the curse remains with you for life.",
            choices: []
        },
        investigate_symbols: {
            content: "You examine the symbols, uncovering clues about the mummy’s tragic past. You leave with a sense of peace, as the spirit seems to approve of your respect.",
            choices: []
        },
        run_out: {
            content: "You flee, but the haunting doesn’t stop. The curse follows you beyond the desert, and the spirit haunts your dreams forever.",
            choices: []
        },
        explore_further: {
            content: "Venturing deeper, you uncover the secrets of the priest’s curse and lift it by acknowledging his suffering. The mummy finally rests, and the tomb is at peace.",
            choices: []
        },
        turn_back_while_can: {
            content: "You decide to leave, and from that moment, the eerie presence fades. You feel the curse was averted by respecting the tomb’s secrets.",
            choices: []
        },
        appease_mummy: {
            content: "Returning to the tomb, you make a peace offering and honor the spirit’s memory. The curse lifts, and you leave unscathed.",
            choices: []
        },
        move_on: {
            content: "Choosing to ignore the signs, you live with an uneasy feeling that something watches you, never truly escaping the reach of the curse.",
            choices: []
        }
    }
},
};

function goBack() {
    window.history.back();
}




// Function to load a specific story
function loadStoryContent(storyKey){
    // if (storyName === 'dragonsLair') {
    //     window.location.href = 'dragonlairs.html'; // Redirects to the dedicated page for dragonsLair
    //     return;
    // }
    const story = stories[storyKey];
    if (!story) {
        document.getElementById("story-title").innerText = "Story not found!";
        document.getElementById("story-content").innerText = "Sorry, we couldn't find that story.";
        return;
    }
    document.getElementById("story-title").innerText = story.title;
    document.getElementById("story-content").innerText = story.content;
    // if (story.backgroundImage) {
    //     document.body.style.backgroundImage = story.backgroundImage;
    // }
    showChoices(story.choices, story.nextSteps);
}

// function loadDragonLairStory() {
//     const story = stories['dragonsLair'];
//     document.getElementById("story-title").innerText = story.title;
//     document.getElementById("story-content").innerText = story.content;
//     showChoices(story.choices, story.nextSteps);
// }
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
