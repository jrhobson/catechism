document.addEventListener('DOMContentLoaded', () => {
    const audioCheckboxesContainer = document.getElementById('audio-checkboxes');
    const playCountInput = document.getElementById('play-count');
    const playButton = document.getElementById('play-button');
    const cancelButton = document.getElementById('cancel-button');
    const skipButton = document.getElementById('skip-button');
    const audioPlayer = document.getElementById('audio-player');
    const nowPlayingDisplay = document.getElementById('now-playing');
    const audioTextDisplay = document.getElementById('audio-text-display');

    // --- Configuration ---
    // Restructured to support hierarchical groups
    const audioGroups = [
        {
            name: '10 Commandments',
            id: 'ten-commandments-group',
            isOpen: true, // Default to open
            files: [
                { name: '1st Commandment', filename: 'ten_commandments/1st.mp3', htmlContent: '<b>You shall have no other gods.</b><br><em>What does this mean?&nbsp;</em>We should fear, love, and trust in God above all things.' },
                { name: '2nd Commandment', filename: 'ten_commandments/2nd.mp3', htmlContent: '<b>You shall not misuse the name of the LORD your God.</b><br><em>What does this mean?&nbsp;</em>We should fear and love God so that we do not curse, swear, use satanic arts, lie, or deceive by His name, but call upon it in every trouble, pray, praise, and give thanks.' },
                { name: '3rd Commandment', filename: 'ten_commandments/3rd.mp3', htmlContent: '<b>Remember the Sabbath day by keeping it holy.</b><br><em>What does this mean?&nbsp;</em>We should fear and love God so that we do not despise preaching and His Word, but hold it sacred and gladly hear and learn it.' },
                { name: '4th Commandment', filename: 'ten_commandments/4th.mp3', htmlContent: '<b>Honor your father and your mother.</b><br><em>What does this mean?&nbsp;</em>We should fear and love God so that we do not despise or anger our parents and other authorities, but honor them, serve and obey them, love and cherish them.' },
                { name: '5th Commandment', filename: 'ten_commandments/5th.mp3', htmlContent: '<b>You shall not murder.</b><br><em>What does this mean?&nbsp;</em>We should fear and love God so that we do not hurt or harm our neighbor in his body, but help and support him in every physical need.' },
                { name: '6th Commandment', filename: 'ten_commandments/6th.mp3', htmlContent: '<b>You shall not commit adultery.</b><br><em>What does this mean?&nbsp;</em>We should fear and love God so that we lead a sexually pure and decent life in what we say and do, and husband and wife love and honor each other.' },
                { name: '7th Commandment', filename: 'ten_commandments/7th.mp3', htmlContent: '<b>You shall not steal.</b><br><em>What does this mean?&nbsp;</em>We should fear and love God so that we do not take our neighbor’s money or possessions, or get them in any dishonest way, but help him to improve and protect his possessions and income.' },
                { name: '8th Commandment', filename: 'ten_commandments/8th.mp3', htmlContent: '<b>You shall not give false testimony against your neighbor.</b><br><em>What does this mean?&nbsp;</em>We should fear and love God so that we do not tell lies about our neighbor, betray him, slander him, or hurt his reputation, but defend him, speak well of him, and explain everything in the kindest way.' },
                { name: '9th Commandment', filename: 'ten_commandments/9th.mp3', htmlContent: '<b>You shall not covet your neighbor’s house.</b><br><em>What does this mean?&nbsp;</em>We should fear and love God so that we do not scheme to get our neighbor’s inheritance or house, or get it in a way which only appears right, but help and be of service to him in keeping it.' },
                { name: '10th Commandment', filename: 'ten_commandments/10th.mp3', htmlContent: '<b>You shall not covet your neighbor’s wife, or his manservant or maidservant, his ox or donkey, or anything that belongs to your neighbor.</b><br><em>What does this mean?&nbsp;</em>We should fear and love God so that we do not entice or force away our neighbor’s wife, workers, or animals, or turn them against him, but urge them to stay and do their duty.' },
                { name: 'Close', filename: 'close.mp3', htmlContent: '<b>What does God say about all these commandments?</b><br>He says, “I, the LORD your God, am a jealous God, punishing the children for the sin of the fathers to the third and fourth generation of those who hate Me, but showing love to a thousand generations of those who love Me and keep My commandments.” (Ex. 20: 5–6)<br>What does this mean?&nbsp; God threatens to punish all who break these commandments. Therefore, we should fear His wrath and not do anything against them. But He promises grace and every blessing to all who keep these commandments. Therefore, we should also love and trust in Him and gladly do what He commands.' },
            ]
        },
        {
            name: 'The Creed',
            id: 'creed-group',
            isOpen: false, // Default to closed
            files: [
                { name: 'First Article: Creation', filename: 'creed/1st.mp3', htmlContent: '<b>I believe in God, the Father Almighty, Maker of heaven and earth.</b><br><em>What does this mean?&nbsp;</em>I believe that God has made me and all creatures; that He has given me my body and soul, eyes, ears, and all my members, my reason and all my senses, and still takes care of them.<br>He also gives me clothing and shoes, food and drink, house and home, wife and children, land, animals, and all I have. He richly and daily provides me with all that I need to support this body and life.<br>He defends me against all danger and guards and protects me from all evil.<br>All this He does only out of fatherly, divine goodness and mercy, without any merit or worthiness in me. For all this it is my duty to thank and praise, serve and obey Him.<br>This is most certainly true.' },
                { name: 'Second Article: Redemption', filename: 'creed/2nd.mp3', htmlContent: '<b>And in Jesus Christ, His only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried. He descended into hell. The third day He rose again from the dead. He ascended into heaven and sits at the right hand of God, the Father Almighty. From thence He will come to judge the living and the dead.</b><br><em>What does this mean?&nbsp;</em>I believe that Jesus Christ, true God, begotten of the Father from eternity, and also true man, born of the Virgin Mary, is my Lord,<br>who has redeemed me, a lost and condemned person, purchased and won me from all sins, from death, and from the power of the devil; not with gold or silver, but with His holy, precious blood and with His innocent suffering and death,<br>that I may be His own and live under Him in His kingdom and serve Him in everlasting righteousness, innocence, and blessedness, just as He is risen from the dead, lives and reigns to all eternity.<br>This is most certainly true.' },
                { name: 'Third Article: Sanctification', filename: 'creed/3rd.mp3', htmlContent: '<b>I believe in the Holy Spirit, the holy Christian church, the communion of saints, the forgiveness of sins, the resurrection of the body, and the life everlasting. Amen.</b><br><em>What does this mean?&nbsp;</em>I believe that I cannot by my own reason or strength believe in Jesus Christ, my Lord, or come to Him; but the Holy Spirit has called me by the Gospel, enlightened me with His gifts, sanctified and kept me in the true faith.<br>In the same way He calls, gathers, enlightens, and sanctifies the whole Christian church on earth, and keeps it with Jesus Christ in the one true faith.<br>In this Christian church He daily and richly forgives all my sins and the sins of all believers.<br>On the Last Day He will raise me and all the dead, and give eternal life to me and all believers in Christ.<br>This is most certainly true.' },
            ]
        },
        {
            name: 'The Lord’s Prayer',
            id: 'lords-prayer-group',
            isOpen: false, // Default to closed
            files: [
                { name: 'The Introduction', filename: 'lords_prayer/intro.mp3', htmlContent: '<b>Our Father who art in heaven.</b><br><em>What does this mean?&nbsp;</em>With these words God tenderly invites us to believe that He is our true Father and that we are His true children, so that with all boldness and confidence we may ask Him as dear children ask their dear father.' },
                { name: '1st Petition', filename: 'lords_prayer/1st.mp3', htmlContent: '<b>Hallowed be Thy name.</b><br><em>What does this mean?&nbsp;</em>God’s name is certainly holy in itself, but we pray in this petition that it may be kept holy among us also.<br><em>How is God’s name kept holy?&nbsp;</em>God’s name is kept holy when the Word of God is taught in its truth and purity, and we, as the children of God, also lead holy lives according to it. Help us to do this, dear Father in heaven! But anyone who teaches or lives contrary to God’s Word profanes the name of God among us. Protect us from this, heavenly Father!' },
                { name: '2nd Petition', filename: 'lords_prayer/2nd.mp3', htmlContent: '<b>Thy kingdom come.</b><br><em>What does this mean?&nbsp;</em>The kingdom of God certainly comes by itself without our prayer, but we pray in this petition that it may come to us also.<br><em>How does God’s kingdom come?&nbsp;</em>God’s kingdom comes when our heavenly Father gives us His Holy Spirit, so that by His grace we believe His holy Word and lead godly lives here in time and there in eternity.' },
                { name: '3rd Petition', filename: 'lords_prayer/3rd.mp3', htmlContent: '<b>Thy will be done on earth as it is in heaven.</b><br><em>What does this mean?&nbsp;</em>The good and gracious will of God is done even without our prayer, but we pray in this petition that it may be done among us also.<br><em>How is God’s will done?&nbsp;</em>God’s will is done when He breaks and hinders every evil plan and purpose of the devil, the world, and our sinful nature, which do not want us to hallow God’s name or let His kingdom come; and when He strengthens and keeps us firm in His Word and faith until we die.<br>This is His good and gracious will.' },
                { name: '4th Petition', filename: 'lords_prayer/4th.mp3', htmlContent: '<b>Give us this day our daily bread.</b><br><em>What does this mean?&nbsp;</em>God certainly gives daily bread to everyone without our prayers, even to all evil people, but we pray in this petition that God would lead us to realize this and to receive our daily bread with thanksgiving.<br><em>What is meant by daily bread?&nbsp;</em>Daily bread includes everything that has to do with the support and needs of the body, such as food, drink, clothing, shoes, house, home, land, animals, money, goods, a devout husband or wife, devout children, devout workers, devout and faithful rulers, good government, good weather, peace, health, self-control, good reputation, good friends, faithful neighbors, and the like.' },
                { name: '5th Petition', filename: 'lords_prayer/5th.mp3', htmlContent: '<b>And forgive us our trespasses as we forgive those who trespass against us.</b><br><em>What does this mean?&nbsp;</em>We pray in this petition that our Father in heaven would not look at our sins, or deny our prayer because of them. We are neither worthy of the things for which we pray, nor have we deserved them, but we ask that He would give them all to us by grace, for we daily sin much and surely deserve nothing but punishment. So we too will sincerely forgive and gladly do good to those who sin against us.' },
                { name: '6th Petition', filename: 'lords_prayer/6th.mp3', htmlContent: '<b>And lead us not into temptation.</b><br><em>What does this mean?&nbsp;</em>God tempts no one. We pray in this petition that God would guard and keep us so that the devil, the world, and our sinful nature may not deceive us or mislead us into false belief, despair, and other great shame and vice. Although we are attacked by these things, we pray that we may finally overcome them and win the victory.' },
                { name: '7th Petition', filename: 'lords_prayer/7th.mp3', htmlContent: '<b>But deliver us from evil.</b><br><em>What does this mean?&nbsp;</em>We pray in this petition, in summary, that our Father in heaven would rescue us from every evil of body and soul, possessions and reputation, and finally, when our last hour comes, give us a blessed end, and graciously take us from this valley of sorrow to Himself in heaven.' },
                { name: 'The Conclusion', filename: 'lords_prayer/conclusion.mp3', htmlContent: '<b>For Thine is the kingdom and the power and the glory forever and ever.* Amen.</b><br><em>What does this mean?&nbsp;</em>This means that I should be certain that these petitions are pleasing to our Father in heaven, and are heard by Him; for He Himself has commanded us to pray in this way and has promised to hear us. Amen, amen means “yes, yes, it shall be so.”<br>*These words were not in Luther’s Small Catechism.' },
            ]
        },
        {
            name: 'Other Audio',
            id: 'other-audio-group',
            isOpen: false, // Default to closed
            files: []
        }
        // Add more groups here as needed
    ];
    // --- End Configuration ---

    // Function to populate the audio checkboxes
    function populateAudioCheckboxes() {
        audioCheckboxesContainer.innerHTML = ''; // Clear existing content

        audioGroups.forEach(group => {
            const groupDiv = document.createElement('div');
            groupDiv.className = 'audio-group';

            const groupHeader = document.createElement('div');
            groupHeader.className = 'group-header';
            groupHeader.textContent = group.name;
            const toggleIcon = document.createElement('span');
            toggleIcon.className = 'toggle-icon';
            toggleIcon.textContent = '▼'; // Down arrow
            groupHeader.appendChild(toggleIcon);

            const groupContent = document.createElement('div');
            groupContent.className = 'audio-group-content';
            if (!group.isOpen) {
                groupContent.classList.add('hidden');
                groupHeader.classList.add('collapsed');
                toggleIcon.textContent = '▶'; // Right arrow
            }

            groupHeader.addEventListener('click', () => {
                groupContent.classList.toggle('hidden');
                groupHeader.classList.toggle('collapsed');
                toggleIcon.textContent = groupContent.classList.contains('hidden') ? '▶' : '▼';
            });

            group.files.forEach(audio => {
                const checkboxDiv = document.createElement('div');
                checkboxDiv.className = 'audio-checkbox-item';

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.id = `audio-${group.id}-${audio.filename.replace(/[^a-zA-Z0-9]/g, '-')}`; // Create a unique ID
                checkbox.value = audio.filename;
                checkbox.name = 'audio-track';

                const label = document.createElement('label');
                label.htmlFor = checkbox.id;
                label.textContent = audio.name;

                checkboxDiv.appendChild(checkbox);
                checkboxDiv.appendChild(label);
                groupContent.appendChild(checkboxDiv);
            });

            groupDiv.appendChild(groupHeader);
            groupDiv.appendChild(groupContent);
            audioCheckboxesContainer.appendChild(groupDiv);
        });
    }

    // Function to play audio a specified number of times
    let currentSequenceIndex = 0;
    let currentRepetition = 0;
    let audioFilesToPlay = [];
    let totalPlays = 0; // Moved to global scope

    function playNextInSequence() {
        if (currentRepetition < totalPlays) {
            if (currentSequenceIndex < audioFilesToPlay.length) {
                const filename = audioFilesToPlay[currentSequenceIndex];
                const audioInfo = audioGroups.flatMap(group => group.files).find(audio => audio.filename === filename);
                const trackName = audioInfo ? audioInfo.name : filename;
                const trackHtmlContent = audioInfo ? audioInfo.htmlContent : '';

                nowPlayingDisplay.textContent = `Playing: ${trackName} (Rep ${currentRepetition + 1} of ${totalPlays})`;
                audioTextDisplay.innerHTML = trackHtmlContent;
                audioPlayer.src = `audio/${filename}`;
                audioPlayer.play();
                currentSequenceIndex++;
            } else {
                // End of sequence, start next repetition
                currentSequenceIndex = 0;
                currentRepetition++;
                if (currentRepetition < totalPlays) {
                    playNextInSequence(); // Start the next repetition
                } else {
                    console.log(`Finished playing all sequences ${totalPlays} times.`);
                    nowPlayingDisplay.textContent = 'Finished playing all tracks.';
                    audioTextDisplay.innerHTML = ''; // Clear text display
                    audioPlayer.onended = null; // Remove the event listener
                }
            }
        }
    }

    function playAudioRepeatedly(filenames, repetitions) {
        if (filenames.length === 0) {
            alert('No audio files selected to play.');
            return;
        }

        audioFilesToPlay = filenames;
        currentSequenceIndex = 0;
        currentRepetition = 0;
        totalPlays = repetitions;

        audioPlayer.onended = playNextInSequence;
        playNextInSequence(); // Start the first track
    }

    // Event listener for the cancel button
    cancelButton.addEventListener('click', () => {
        audioPlayer.pause();
        audioPlayer.currentTime = 0; // Rewind to the beginning
        audioPlayer.src = ''; // Clear the audio source
        currentSequenceIndex = 0;
        currentRepetition = 0;
        audioFilesToPlay = [];
        nowPlayingDisplay.textContent = ''; // Clear now playing display
        audioTextDisplay.innerHTML = ''; // Clear text display
        audioPlayer.onended = null; // Remove the event listener
        console.log('Playback cancelled.');
    });

    // Event listener for the skip button
    skipButton.addEventListener('click', () => {
        if (audioFilesToPlay.length > 0 && currentRepetition < totalPlays) {
            audioPlayer.pause(); // Pause current track
            playNextInSequence(); // Immediately play the next track
        } else {
            console.log('No active playback to skip.');
        }
    });

    // Event listener for the play button
    playButton.addEventListener('click', () => {
        const selectedFilenames = Array.from(document.querySelectorAll('input[name="audio-track"]:checked'))
                                    .map(checkbox => checkbox.value);
        const playCount = parseInt(playCountInput.value, 10);

        if (selectedFilenames.length === 0) {
            alert('Please select at least one audio file to play.');
            return;
        }

        if (isNaN(playCount) || playCount < 1) {
            alert('Please enter a valid number of plays (at least 1).');
            return;
        }

        playAudioRepeatedly(selectedFilenames, playCount);
    });

    // Initialize the checkboxes
    populateAudioCheckboxes();
});
