// Public domain KJV, selected from github.com/thiagobodruk/bible json/en_kjv.json. Shuffled once for consistent daily readings.
const DAILY_VERSES = [
 [
  "Take away the wicked from before the king, and his throne shall be established in righteousness.",
  "Proverbs 25:5"
 ],
 [
  "But I will sing of thy power; yea, I will sing aloud of thy mercy in the morning: for thou hast been my defence and refuge in the day of my trouble.",
  "Psalms 59:16"
 ],
 [
  "And now, Lord, what wait I for? my hope is in thee.",
  "Psalms 39:7"
 ],
 [
  "The LORD hath made all things for himself: yea, even the wicked for the day of evil.",
  "Proverbs 16:4"
 ],
 [
  "Therefore the Jews sought the more to kill him, because he not only had broken the sabbath, but said also that God was his Father, making himself equal with God.",
  "John 5:18"
 ],
 [
  "And the scripture was fulfilled which saith, Abraham believed God, and it was imputed unto him for righteousness: and he was called the Friend of God.",
  "James 2:23"
 ],
 [
  "We took sweet counsel together, and walked unto the house of God in company.",
  "Psalms 55:14"
 ],
 [
  "And, behold, two blind men sitting by the way side, when they heard that Jesus passed by, cried out, saying, Have mercy on us, O Lord, thou Son of David.",
  "Matthew 20:30"
 ],
 [
  "For this ye know, that no whoremonger, nor unclean person, nor covetous man, who is an idolater, hath any inheritance in the kingdom of Christ and of God.",
  "Ephesians 5:5"
 ],
 [
  "So the heathen shall fear the name of the LORD , and all the kings of the earth thy glory.",
  "Psalms 102:15"
 ],
 [
  "Be ye also patient; stablish your hearts: for the coming of the Lord draweth nigh.",
  "James 5:8"
 ],
 [
  "And the LORD shall help them, and deliver them: he shall deliver them from the wicked, and save them, because they trust in him.",
  "Psalms 37:40"
 ],
 [
  "And many of the brethren in the Lord, waxing confident by my bonds, are much more bold to speak the word without fear.",
  "Philippians 1:14"
 ],
 [
  "Wherefore he is able also to save them to the uttermost that come unto God by him, seeing he ever liveth to make intercession for them.",
  "Hebrews 7:25"
 ],
 [
  "The God of my mercy shall prevent me: God shall let me see my desire upon mine enemies.",
  "Psalms 59:10"
 ],
 [
  "Jesus answered, Verily, verily, I say unto thee, Except a man be born of water and of the Spirit, he cannot enter into the kingdom of God.",
  "John 3:5"
 ],
 [
  "In the beginning was the Word, and the Word was with God, and the Word was God.",
  "John 1:1"
 ],
 [
  "O God, thou art terrible out of thy holy places: the God of Israel is he that giveth strength and power unto his people. Blessed be God.",
  "Psalms 68:35"
 ],
 [
  "Look thou upon me, and be merciful unto me, as thou usest to do unto those that love thy name.",
  "Psalms 119:132"
 ],
 [
  "For when we were yet without strength, in due time Christ died for the ungodly.",
  "Romans 5:6"
 ],
 [
  "I wait for the LORD , my soul doth wait, and in his word do I hope.",
  "Psalms 130:5"
 ],
 [
  "The LORD executeth righteousness and judgment for all that are oppressed.",
  "Psalms 103:6"
 ],
 [
  "Until I went into the sanctuary of God; then understood I their end.",
  "Psalms 73:17"
 ],
 [
  "Whoso findeth a wife findeth a good thing , and obtaineth favour of the LORD .",
  "Proverbs 18:22"
 ],
 [
  "Unto thee, O my strength, will I sing: for God is my defence, and the God of my mercy.",
  "Psalms 59:17"
 ],
 [
  "Praise the LORD , O Jerusalem; praise thy God, O Zion.",
  "Psalms 147:12"
 ],
 [
  "The statutes of the LORD are right, rejoicing the heart: the commandment of the LORD is pure, enlightening the eyes.",
  "Psalms 19:8"
 ],
 [
  "My praise shall be of thee in the great congregation: I will pay my vows before them that fear him.",
  "Psalms 22:25"
 ],
 [
  "So we, being many, are one body in Christ, and every one members one of another.",
  "Romans 12:5"
 ],
 [
  "But to him that worketh not, but believeth on him that justifieth the ungodly, his faith is counted for righteousness.",
  "Romans 4:5"
 ],
 [
  "But when ye pray, use not vain repetitions, as the heathen do : for they think that they shall be heard for their much speaking.",
  "Matthew 6:7"
 ],
 [
  "I thank God through Jesus Christ our Lord. So then with the mind I myself serve the law of God; but with the flesh the law of sin.",
  "Romans 7:25"
 ],
 [
  "The LORD will destroy the house of the proud: but he will establish the border of the widow.",
  "Proverbs 15:25"
 ],
 [
  "The fear of the LORD is the instruction of wisdom; and before honour is humility.",
  "Proverbs 15:33"
 ],
 [
  "By humility and the fear of the LORD are riches, and honour, and life.",
  "Proverbs 22:4"
 ],
 [
  "Teach me, O LORD , the way of thy statutes; and I shall keep it unto the end.",
  "Psalms 119:33"
 ],
 [
  "Honour and majesty are before him: strength and beauty are in his sanctuary.",
  "Psalms 96:6"
 ],
 [
  "But whoso looketh into the perfect law of liberty, and continueth therein , he being not a forgetful hearer, but a doer of the work, this man shall be blessed in his deed.",
  "James 1:25"
 ],
 [
  "Her children arise up, and call her blessed; her husband also , and he praiseth her.",
  "Proverbs 31:28"
 ],
 [
  "I was glad when they said unto me, Let us go into the house of the LORD .",
  "Psalms 122:1"
 ],
 [
  "LORD , I have hoped for thy salvation, and done thy commandments.",
  "Psalms 119:166"
 ],
 [
  "But God be thanked, that ye were the servants of sin, but ye have obeyed from the heart that form of doctrine which was delivered you.",
  "Romans 6:17"
 ],
 [
  "That I may see the good of thy chosen, that I may rejoice in the gladness of thy nation, that I may glory with thine inheritance.",
  "Psalms 106:5"
 ],
 [
  "The dead praise not the LORD , neither any that go down into silence.",
  "Psalms 115:17"
 ],
 [
  "Jesus answered and said unto them, Ye do err, not knowing the scriptures, nor the power of God.",
  "Matthew 22:29"
 ],
 [
  "Peace be within thy walls, and prosperity within thy palaces.",
  "Psalms 122:7"
 ],
 [
  "To declare, I say , at this time his righteousness: that he might be just, and the justifier of him which believeth in Jesus.",
  "Romans 3:26"
 ],
 [
  "And because iniquity shall abound, the love of many shall wax cold.",
  "Matthew 24:12"
 ],
 [
  "Offer the sacrifices of righteousness, and put your trust in the LORD .",
  "Psalms 4:5"
 ],
 [
  "Blessed be the Lord, who daily loadeth us with benefits, even the God of our salvation. Selah.",
  "Psalms 68:19"
 ],
 [
  "Being then made free from sin, ye became the servants of righteousness.",
  "Romans 6:18"
 ],
 [
  "Let every soul be subject unto the higher powers. For there is no power but of God: the powers that be are ordained of God.",
  "Romans 13:1"
 ],
 [
  "Ye have shamed the counsel of the poor, because the LORD is his refuge.",
  "Psalms 14:6"
 ],
 [
  "The mountains shall bring peace to the people, and the little hills, by righteousness.",
  "Psalms 72:3"
 ],
 [
  "Took branches of palm trees, and went forth to meet him, and cried, Hosanna: Blessed is the King of Israel that cometh in the name of the Lord.",
  "John 12:13"
 ],
 [
  "The LORD hath prepared his throne in the heavens; and his kingdom ruleth over all.",
  "Psalms 103:19"
 ],
 [
  "When Jesus heard it , he marvelled, and said to them that followed, Verily I say unto you, I have not found so great faith, no, not in Israel.",
  "Matthew 8:10"
 ],
 [
  "He that hath received his testimony hath set to his seal that God is true.",
  "John 3:33"
 ],
 [
  "Grace be unto you, and peace, from God our Father, and from the Lord Jesus Christ.",
  "Philippians 1:2"
 ],
 [
  "And when the tempter came to him, he said, If thou be the Son of God, command that these stones be made bread.",
  "Matthew 4:3"
 ],
 [
  "Wherefore he saith, Awake thou that sleepest, and arise from the dead, and Christ shall give thee light.",
  "Ephesians 5:14"
 ],
 [
  "According to thy name, O God, so is thy praise unto the ends of the earth: thy right hand is full of righteousness.",
  "Psalms 48:10"
 ],
 [
  "The memory of the just is blessed: but the name of the wicked shall rot.",
  "Proverbs 10:7"
 ],
 [
  "I called upon the LORD in distress: the LORD answered me, and set me in a large place.",
  "Psalms 118:5"
 ],
 [
  "And that was counted unto him for righteousness unto all generations for evermore.",
  "Psalms 106:31"
 ],
 [
  "O give thanks to the Lord of lords: for his mercy endureth for ever.",
  "Psalms 136:3"
 ],
 [
  "Salute Tryphena and Tryphosa, who labour in the Lord. Salute the beloved Persis, which laboured much in the Lord.",
  "Romans 16:12"
 ],
 [
  "And no man taketh this honour unto himself, but he that is called of God, as was Aaron.",
  "Hebrews 5:4"
 ],
 [
  "This then is the message which we have heard of him, and declare unto you, that God is light, and in him is no darkness at all.",
  "1 John 1:5"
 ],
 [
  "House and riches are the inheritance of fathers: and a prudent wife is from the LORD .",
  "Proverbs 19:14"
 ],
 [
  "It is joy to the just to do judgment: but destruction shall be to the workers of iniquity.",
  "Proverbs 21:15"
 ],
 [
  "The hill of God is as the hill of Bashan; an high hill as the hill of Bashan.",
  "Psalms 68:15"
 ],
 [
  "He that hath my commandments, and keepeth them, he it is that loveth me: and he that loveth me shall be loved of my Father, and I will love him, and will manifest myself to him.",
  "John 14:21"
 ],
 [
  "Awake, why sleepest thou, O Lord? arise, cast us not off for ever.",
  "Psalms 44:23"
 ],
 [
  "Pray for us: for we trust we have a good conscience, in all things willing to live honestly.",
  "Hebrews 13:18"
 ],
 [
  "And the prayer of faith shall save the sick, and the Lord shall raise him up; and if he have committed sins, they shall be forgiven him.",
  "James 5:15"
 ],
 [
  "He is the LORD our God: his judgments are in all the earth.",
  "Psalms 105:7"
 ],
 [
  "Praise waiteth for thee, O God, in Sion: and unto thee shall the vow be performed.",
  "Psalms 65:1"
 ],
 [
  "For if our heart condemn us, God is greater than our heart, and knoweth all things.",
  "1 John 3:20"
 ],
 [
  "But as for me, my prayer is unto thee, O LORD , in an acceptable time: O God, in the multitude of thy mercy hear me, in the truth of thy salvation.",
  "Psalms 69:13"
 ],
 [
  "The words of the LORD are pure words: as silver tried in a furnace of earth, purified seven times.",
  "Psalms 12:6"
 ],
 [
  "For he looked for a city which hath foundations, whose builder and maker is God.",
  "Hebrews 11:10"
 ],
 [
  "Honour thy father and thy mother: and, Thou shalt love thy neighbour as thyself.",
  "Matthew 19:19"
 ],
 [
  "That which we have seen and heard declare we unto you, that ye also may have fellowship with us: and truly our fellowship is with the Father, and with his Son Jesus Christ.",
  "1 John 1:3"
 ],
 [
  "In the day of my trouble I sought the Lord: my sore ran in the night, and ceased not: my soul refused to be comforted.",
  "Psalms 77:2"
 ],
 [
  "My meditation of him shall be sweet: I will be glad in the LORD .",
  "Psalms 104:34"
 ],
 [
  "These things I command you, that ye love one another.",
  "John 15:17"
 ],
 [
  "When they saw the star, they rejoiced with exceeding great joy.",
  "Matthew 2:10"
 ],
 [
  "But Christ as a son over his own house; whose house are we, if we hold fast the confidence and the rejoicing of the hope firm unto the end.",
  "Hebrews 3:6"
 ],
 [
  "Herein is our love made perfect, that we may have boldness in the day of judgment: because as he is, so are we in this world.",
  "1 John 4:17"
 ],
 [
  "Neither be ye called masters: for one is your Master, even Christ.",
  "Matthew 23:10"
 ],
 [
  "Who against hope believed in hope, that he might become the father of many nations; according to that which was spoken, So shall thy seed be.",
  "Romans 4:18"
 ],
 [
  "And, behold, there came a leper and worshipped him, saying, Lord, if thou wilt, thou canst make me clean.",
  "Matthew 8:2"
 ],
 [
  "Blessed is every one that feareth the LORD ; that walketh in his ways.",
  "Psalms 128:1"
 ],
 [
  "For let not that man think that he shall receive any thing of the Lord.",
  "James 1:7"
 ],
 [
  "Serve the LORD with gladness: come before his presence with singing.",
  "Psalms 100:2"
 ],
 [
  "Because that which may be known of God is manifest in them; for God hath shewed it unto them.",
  "Romans 1:19"
 ],
 [
  "That the righteousness of the law might be fulfilled in us, who walk not after the flesh, but after the Spirit.",
  "Romans 8:4"
 ],
 [
  "I will sing unto the LORD , because he hath dealt bountifully with me.",
  "Psalms 13:6"
 ],
 [
  "Let God arise, let his enemies be scattered: let them also that hate him flee before him.",
  "Psalms 68:1"
 ],
 [
  "Say unto God, How terrible art thou in thy works! through the greatness of thy power shall thine enemies submit themselves unto thee.",
  "Psalms 66:3"
 ],
 [
  "In God we boast all the day long, and praise thy name for ever. Selah.",
  "Psalms 44:8"
 ],
 [
  "The LORD shall judge the people: judge me, O LORD , according to my righteousness, and according to mine integrity that is in me.",
  "Psalms 7:8"
 ],
 [
  "They said in their hearts, Let us destroy them together: they have burned up all the synagogues of God in the land.",
  "Psalms 74:8"
 ],
 [
  "The hearing ear, and the seeing eye, the LORD hath made even both of them.",
  "Proverbs 20:12"
 ],
 [
  "The transgression of the wicked saith within my heart, that there is no fear of God before his eyes.",
  "Psalms 36:1"
 ],
 [
  "Arise, O LORD ; O God, lift up thine hand: forget not the humble.",
  "Psalms 10:12"
 ],
 [
  "Wherefore they are no more twain, but one flesh. What therefore God hath joined together, let not man put asunder.",
  "Matthew 19:6"
 ],
 [
  "Behold, a virgin shall be with child, and shall bring forth a son, and they shall call his name Emmanuel, which being interpreted is, God with us.",
  "Matthew 1:23"
 ],
 [
  "I said unto the LORD , Thou art my God: hear the voice of my supplications, O LORD .",
  "Psalms 140:6"
 ],
 [
  "It is as sport to a fool to do mischief: but a man of understanding hath wisdom.",
  "Proverbs 10:23"
 ],
 [
  "The wisdom of the prudent is to understand his way: but the folly of fools is deceit.",
  "Proverbs 14:8"
 ],
 [
  "My heart panteth, my strength faileth me: as for the light of mine eyes, it also is gone from me.",
  "Psalms 38:10"
 ],
 [
  "When a wicked man dieth, his expectation shall perish: and the hope of unjust men perisheth.",
  "Proverbs 11:7"
 ],
 [
  "For there is not a word in my tongue, but , lo, O LORD , thou knowest it altogether.",
  "Psalms 139:4"
 ],
 [
  "I have called upon thee, for thou wilt hear me, O God: incline thine ear unto me, and hear my speech.",
  "Psalms 17:6"
 ],
 [
  "The LORD hath been mindful of us: he will bless us; he will bless the house of Israel; he will bless the house of Aaron.",
  "Psalms 115:12"
 ],
 [
  "Even the Spirit of truth; whom the world cannot receive, because it seeth him not, neither knoweth him: but ye know him; for he dwelleth with you, and shall be in you.",
  "John 14:17"
 ],
 [
  "O sing unto the LORD a new song; for he hath done marvellous things: his right hand, and his holy arm, hath gotten him the victory.",
  "Psalms 98:1"
 ],
 [
  "The sacrifices of God are a broken spirit: a broken and a contrite heart, O God, thou wilt not despise.",
  "Psalms 51:17"
 ],
 [
  "Jesus answered, Neither hath this man sinned, nor his parents: but that the works of God should be made manifest in him.",
  "John 9:3"
 ],
 [
  "She said, No man, Lord. And Jesus said unto her, Neither do I condemn thee: go, and sin no more.",
  "John 8:11"
 ],
 [
  "For Moses describeth the righteousness which is of the law, That the man which doeth those things shall live by them.",
  "Romans 10:5"
 ],
 [
  "The glory of young men is their strength: and the beauty of old men is the gray head.",
  "Proverbs 20:29"
 ],
 [
  "No man hath seen God at any time; the only begotten Son, which is in the bosom of the Father, he hath declared him.",
  "John 1:18"
 ],
 [
  "The LORD hath sworn, and will not repent, Thou art a priest for ever after the order of Melchizedek.",
  "Psalms 110:4"
 ],
 [
  "Let the sinners be consumed out of the earth, and let the wicked be no more. Bless thou the LORD , O my soul. Praise ye the LORD .",
  "Psalms 104:35"
 ],
 [
  "Nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord.",
  "Romans 8:39"
 ],
 [
  "Love worketh no ill to his neighbour: therefore love is the fulfilling of the law.",
  "Romans 13:10"
 ],
 [
  "For the LORD taketh pleasure in his people: he will beautify the meek with salvation.",
  "Psalms 149:4"
 ],
 [
  "O LORD , thou hast searched me, and known me .",
  "Psalms 139:1"
 ],
 [
  "My son, if thine heart be wise, my heart shall rejoice, even mine.",
  "Proverbs 23:15"
 ],
 [
  "Wives, submit yourselves unto your own husbands, as it is fit in the Lord.",
  "Colossians 3:18"
 ],
 [
  "Hear my voice, O God, in my prayer: preserve my life from fear of the enemy.",
  "Psalms 64:1"
 ],
 [
  "And these things write we unto you, that your joy may be full.",
  "1 John 1:4"
 ],
 [
  "Thy God hath commanded thy strength: strengthen, O God, that which thou hast wrought for us.",
  "Psalms 68:28"
 ],
 [
  "Owe no man any thing, but to love one another: for he that loveth another hath fulfilled the law.",
  "Romans 13:8"
 ],
 [
  "Great is the LORD , and greatly to be praised in the city of our God, in the mountain of his holiness.",
  "Psalms 48:1"
 ],
 [
  "Righteousness keepeth him that is upright in the way: but wickedness overthroweth the sinner.",
  "Proverbs 13:6"
 ],
 [
  "Let us therefore, as many as be perfect, be thus minded: and if in any thing ye be otherwise minded, God shall reveal even this unto you.",
  "Philippians 3:15"
 ],
 [
  "The fear of the LORD is the beginning of knowledge: but fools despise wisdom and instruction.",
  "Proverbs 1:7"
 ],
 [
  "It is God that girdeth me with strength, and maketh my way perfect.",
  "Psalms 18:32"
 ],
 [
  "Jesus saith unto him, Thomas, because thou hast seen me, thou hast believed: blessed are they that have not seen, and yet have believed.",
  "John 20:29"
 ],
 [
  "And let the peace of God rule in your hearts, to the which also ye are called in one body; and be ye thankful.",
  "Colossians 3:15"
 ],
 [
  "I know, and am persuaded by the Lord Jesus, that there is nothing unclean of itself: but to him that esteemeth any thing to be unclean, to him it is unclean.",
  "Romans 14:14"
 ],
 [
  "For God is not unrighteous to forget your work and labour of love, which ye have shewed toward his name, in that ye have ministered to the saints, and do minister.",
  "Hebrews 6:10"
 ],
 [
  "For the LORD shall be thy confidence, and shall keep thy foot from being taken.",
  "Proverbs 3:26"
 ],
 [
  "And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God.",
  "Romans 12:2"
 ],
 [
  "But he giveth more grace. Wherefore he saith, God resisteth the proud, but giveth grace unto the humble.",
  "James 4:6"
 ],
 [
  "And my tongue shall speak of thy righteousness and of thy praise all the day long.",
  "Psalms 35:28"
 ],
 [
  "For thou, LORD , wilt bless the righteous; with favour wilt thou compass him as with a shield.",
  "Psalms 5:12"
 ],
 [
  "As for me, I will call upon God; and the LORD shall save me.",
  "Psalms 55:16"
 ],
 [
  "O magnify the LORD with me, and let us exalt his name together.",
  "Psalms 34:3"
 ],
 [
  "And delivered his strength into captivity, and his glory into the enemy’s hand.",
  "Psalms 78:61"
 ],
 [
  "But our God is in the heavens: he hath done whatsoever he hath pleased.",
  "Psalms 115:3"
 ],
 [
  "And Jesus answered and said unto him, Blessed art thou, Simon Bar-jona: for flesh and blood hath not revealed it unto thee, but my Father which is in heaven.",
  "Matthew 16:17"
 ],
 [
  "But now ye seek to kill me, a man that hath told you the truth, which I have heard of God: this did not Abraham.",
  "John 8:40"
 ],
 [
  "The fear of the LORD is to hate evil: pride, and arrogancy, and the evil way, and the froward mouth, do I hate.",
  "Proverbs 8:13"
 ],
 [
  "Pray ye therefore the Lord of the harvest, that he will send forth labourers into his harvest.",
  "Matthew 9:38"
 ],
 [
  "Put on the whole armour of God, that ye may be able to stand against the wiles of the devil.",
  "Ephesians 6:11"
 ],
 [
  "We have thought of thy lovingkindness, O God, in the midst of thy temple.",
  "Psalms 48:9"
 ],
 [
  "Before the mountains were brought forth, or ever thou hadst formed the earth and the world, even from everlasting to everlasting, thou art God.",
  "Psalms 90:2"
 ],
 [
  "The LORD preserveth the strangers; he relieveth the fatherless and widow: but the way of the wicked he turneth upside down.",
  "Psalms 146:9"
 ],
 [
  "But the hour cometh, and now is, when the true worshippers shall worship the Father in spirit and in truth: for the Father seeketh such to worship him.",
  "John 4:23"
 ],
 [
  "Beware lest any man spoil you through philosophy and vain deceit, after the tradition of men, after the rudiments of the world, and not after Christ.",
  "Colossians 2:8"
 ],
 [
  "Remember this, that the enemy hath reproached, O LORD , and that the foolish people have blasphemed thy name.",
  "Psalms 74:18"
 ],
 [
  "In this was manifested the love of God toward us, because that God sent his only begotten Son into the world, that we might live through him.",
  "1 John 4:9"
 ],
 [
  "But thou art he that took me out of the womb: thou didst make me hope when I was upon my mother’s breasts.",
  "Psalms 22:9"
 ],
 [
  "I have taught thee in the way of wisdom; I have led thee in right paths.",
  "Proverbs 4:11"
 ],
 [
  "Keep me, O LORD , from the hands of the wicked; preserve me from the violent man; who have purposed to overthrow my goings.",
  "Psalms 140:4"
 ],
 [
  "But now in Christ Jesus ye who sometimes were far off are made nigh by the blood of Christ.",
  "Ephesians 2:13"
 ],
 [
  "I will early destroy all the wicked of the land; that I may cut off all wicked doers from the city of the LORD .",
  "Psalms 101:8"
 ],
 [
  "The earth shook, the heavens also dropped at the presence of God: even Sinai itself was moved at the presence of God, the God of Israel.",
  "Psalms 68:8"
 ],
 [
  "He maketh the barren woman to keep house, and to be a joyful mother of children. Praise ye the LORD .",
  "Psalms 113:9"
 ],
 [
  "Then shalt thou be pleased with the sacrifices of righteousness, with burnt offering and whole burnt offering: then shall they offer bullocks upon thine altar.",
  "Psalms 51:19"
 ],
 [
  "For to be carnally minded is death; but to be spiritually minded is life and peace.",
  "Romans 8:6"
 ],
 [
  "That I may cause those that love me to inherit substance; and I will fill their treasures.",
  "Proverbs 8:21"
 ],
 [
  "I am afflicted very much: quicken me, O LORD , according unto thy word.",
  "Psalms 119:107"
 ],
 [
  "I will go in the strength of the Lord GOD : I will make mention of thy righteousness, even of thine only.",
  "Psalms 71:16"
 ],
 [
  "For by thee I have run through a troop; and by my God have I leaped over a wall.",
  "Psalms 18:29"
 ],
 [
  "A man shall be commended according to his wisdom: but he that is of a perverse heart shall be despised.",
  "Proverbs 12:8"
 ],
 [
  "For for this cause pay ye tribute also: for they are God’s ministers, attending continually upon this very thing.",
  "Romans 13:6"
 ],
 [
  "Draw me not away with the wicked, and with the workers of iniquity, which speak peace to their neighbours, but mischief is in their hearts.",
  "Psalms 28:3"
 ],
 [
  "And he saith unto him, Verily, verily, I say unto you, Hereafter ye shall see heaven open, and the angels of God ascending and descending upon the Son of man.",
  "John 1:51"
 ],
 [
  "Cometh this blessedness then upon the circumcision only , or upon the uncircumcision also? for we say that faith was reckoned to Abraham for righteousness.",
  "Romans 4:9"
 ],
 [
  "The LORD hath done great things for us; whereof we are glad.",
  "Psalms 126:3"
 ],
 [
  "But do thou for me, O GOD the Lord, for thy name’s sake: because thy mercy is good, deliver thou me.",
  "Psalms 109:21"
 ],
 [
  "There are many devices in a man’s heart; nevertheless the counsel of the LORD , that shall stand.",
  "Proverbs 19:21"
 ],
 [
  "The name of the LORD is a strong tower: the righteous runneth into it, and is safe.",
  "Proverbs 18:10"
 ],
 [
  "Then said Martha unto Jesus, Lord, if thou hadst been here, my brother had not died.",
  "John 11:21"
 ],
 [
  "God is a Spirit: and they that worship him must worship him in spirit and in truth.",
  "John 4:24"
 ],
 [
  "Let not thine heart envy sinners: but be thou in the fear of the LORD all the day long.",
  "Proverbs 23:17"
 ],
 [
  "By mercy and truth iniquity is purged: and by the fear of the LORD men depart from evil.",
  "Proverbs 16:6"
 ],
 [
  "Therefore, my brethren dearly beloved and longed for, my joy and crown, so stand fast in the Lord, my dearly beloved.",
  "Philippians 4:1"
 ],
 [
  "My soul longeth, yea, even fainteth for the courts of the LORD : my heart and my flesh crieth out for the living God.",
  "Psalms 84:2"
 ],
 [
  "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.",
  "Philippians 4:6"
 ],
 [
  "Jesus said unto them, If God were your Father, ye would love me: for I proceeded forth and came from God; neither came I of myself, but he sent me.",
  "John 8:42"
 ],
 [
  "And how shall they preach, except they be sent? as it is written, How beautiful are the feet of them that preach the gospel of peace, and bring glad tidings of good things!",
  "Romans 10:15"
 ],
 [
  "That we should be to the praise of his glory, who first trusted in Christ.",
  "Ephesians 1:12"
 ],
 [
  "The LORD will not suffer the soul of the righteous to famish: but he casteth away the substance of the wicked.",
  "Proverbs 10:3"
 ],
 [
  "The earth, O LORD , is full of thy mercy: teach me thy statutes.",
  "Psalms 119:64"
 ],
 [
  "For the LORD will judge his people, and he will repent himself concerning his servants.",
  "Psalms 135:14"
 ],
 [
  "The righteous man wisely considereth the house of the wicked: but God overthroweth the wicked for their wickedness.",
  "Proverbs 21:12"
 ],
 [
  "For I have kept the ways of the LORD , and have not wickedly departed from my God.",
  "Psalms 18:21"
 ],
 [
  "For the same cause also do ye joy, and rejoice with me.",
  "Philippians 2:18"
 ],
 [
  "Because thy lovingkindness is better than life, my lips shall praise thee.",
  "Psalms 63:3"
 ],
 [
  "O God, the proud are risen against me, and the assemblies of violent men have sought after my soul; and have not set thee before them.",
  "Psalms 86:14"
 ],
 [
  "For ye are dead, and your life is hid with Christ in God.",
  "Colossians 3:3"
 ],
 [
  "Exalt ye the LORD our God, and worship at his footstool; for he is holy.",
  "Psalms 99:5"
 ],
 [
  "The Jews answered him, We have a law, and by our law he ought to die, because he made himself the Son of God.",
  "John 19:7"
 ],
 [
  "But Jesus beheld them , and said unto them, With men this is impossible; but with God all things are possible.",
  "Matthew 19:26"
 ],
 [
  "Mine eyes are ever toward the LORD ; for he shall pluck my feet out of the net.",
  "Psalms 25:15"
 ],
 [
  "And hope maketh not ashamed; because the love of God is shed abroad in our hearts by the Holy Ghost which is given unto us.",
  "Romans 5:5"
 ],
 [
  "The LORD is nigh unto all them that call upon him, to all that call upon him in truth.",
  "Psalms 145:18"
 ],
 [
  "Knowing that Christ being raised from the dead dieth no more; death hath no more dominion over him.",
  "Romans 6:9"
 ],
 [
  "Until the time that his word came: the word of the LORD tried him.",
  "Psalms 105:19"
 ],
 [
  "I have remembered thy name, O LORD , in the night, and have kept thy law.",
  "Psalms 119:55"
 ],
 [
  "And as they were eating, Jesus took bread, and blessed it , and brake it , and gave it to the disciples, and said, Take, eat; this is my body.",
  "Matthew 26:26"
 ],
 [
  "That as sin hath reigned unto death, even so might grace reign through righteousness unto eternal life by Jesus Christ our Lord.",
  "Romans 5:21"
 ],
 [
  "I pray for them: I pray not for the world, but for them which thou hast given me; for they are thine.",
  "John 17:9"
 ],
 [
  "For many shall come in my name, saying, I am Christ; and shall deceive many.",
  "Matthew 24:5"
 ],
 [
  "A minister of the sanctuary, and of the true tabernacle, which the Lord pitched, and not man.",
  "Hebrews 8:2"
 ],
 [
  "He that covereth his sins shall not prosper: but whoso confesseth and forsaketh them shall have mercy.",
  "Proverbs 28:13"
 ],
 [
  "Rooted and built up in him, and stablished in the faith, as ye have been taught, abounding therein with thanksgiving.",
  "Colossians 2:7"
 ],
 [
  "Hear my prayer, O God; give ear to the words of my mouth.",
  "Psalms 54:2"
 ],
 [
  "Bless ye God in the congregations, even the Lord, from the fountain of Israel.",
  "Psalms 68:26"
 ],
 [
  "And Jacob begat Joseph the husband of Mary, of whom was born Jesus, who is called Christ.",
  "Matthew 1:16"
 ],
 [
  "Hearken unto the voice of my cry, my King, and my God: for unto thee will I pray.",
  "Psalms 5:2"
 ],
 [
  "Mercy and truth are met together; righteousness and peace have kissed each other .",
  "Psalms 85:10"
 ],
 [
  "My flesh and my heart faileth: but God is the strength of my heart, and my portion for ever.",
  "Psalms 73:26"
 ],
 [
  "And his lord was wroth, and delivered him to the tormentors, till he should pay all that was due unto him.",
  "Matthew 18:34"
 ],
 [
  "For his merciful kindness is great toward us: and the truth of the LORD endureth for ever. Praise ye the LORD .",
  "Psalms 117:2"
 ],
 [
  "Ye have heard that it hath been said, Thou shalt love thy neighbour, and hate thine enemy.",
  "Matthew 5:43"
 ],
 [
  "This also shall please the LORD better than an ox or bullock that hath horns and hoofs.",
  "Psalms 69:31"
 ],
 [
  "The wicked borroweth, and payeth not again: but the righteous sheweth mercy, and giveth.",
  "Psalms 37:21"
 ],
 [
  "I will also clothe her priests with salvation: and her saints shall shout aloud for joy.",
  "Psalms 132:16"
 ],
 [
  "And if children, then heirs; heirs of God, and joint-heirs with Christ; if so be that we suffer with him , that we may be also glorified together.",
  "Romans 8:17"
 ],
 [
  "And Peter answered him and said, Lord, if it be thou, bid me come unto thee on the water.",
  "Matthew 14:28"
 ],
 [
  "Turn us again, O God of hosts, and cause thy face to shine; and we shall be saved.",
  "Psalms 80:7"
 ],
 [
  "Then saith Jesus unto him, Get thee hence, Satan: for it is written, Thou shalt worship the Lord thy God, and him only shalt thou serve.",
  "Matthew 4:10"
 ],
 [
  "The righteous shall be glad in the LORD , and shall trust in him; and all the upright in heart shall glory.",
  "Psalms 64:10"
 ],
 [
  "Thou lovest righteousness, and hatest wickedness: therefore God, thy God, hath anointed thee with the oil of gladness above thy fellows.",
  "Psalms 45:7"
 ],
 [
  "Then said they unto him, Lord, evermore give us this bread.",
  "John 6:34"
 ],
 [
  "Therefore will I give thanks unto thee, O LORD , among the heathen, and sing praises unto thy name.",
  "Psalms 18:49"
 ],
 [
  "His work is honourable and glorious: and his righteousness endureth for ever.",
  "Psalms 111:3"
 ],
 [
  "For I said, Hear me , lest otherwise they should rejoice over me: when my foot slippeth, they magnify themselves against me.",
  "Psalms 38:16"
 ],
 [
  "The LORD shall count, when he writeth up the people, that this man was born there. Selah.",
  "Psalms 87:6"
 ],
 [
  "For the LORD will not cast off his people, neither will he forsake his inheritance.",
  "Psalms 94:14"
 ],
 [
  "There be many that say, Who will shew us any good? LORD , lift thou up the light of thy countenance upon us.",
  "Psalms 4:6"
 ],
 [
  "O God, thou hast cast us off, thou hast scattered us, thou hast been displeased; O turn thyself to us again.",
  "Psalms 60:1"
 ],
 [
  "Thou hast ascended on high, thou hast led captivity captive: thou hast received gifts for men; yea, for the rebellious also, that the LORD God might dwell among them .",
  "Psalms 68:18"
 ],
 [
  "He that believeth on the Son of God hath the witness in himself: he that believeth not God hath made him a liar; because he believeth not the record that God gave of his Son.",
  "1 John 5:10"
 ],
 [
  "By the word of the LORD were the heavens made; and all the host of them by the breath of his mouth.",
  "Psalms 33:6"
 ],
 [
  "But I trust in the Lord Jesus to send Timotheus shortly unto you, that I also may be of good comfort, when I know your state.",
  "Philippians 2:19"
 ],
 [
  "Divers weights, and divers measures, both of them are alike abomination to the LORD .",
  "Proverbs 20:10"
 ],
 [
  "O God, my heart is fixed; I will sing and give praise, even with my glory.",
  "Psalms 108:1"
 ],
 [
  "For thy name’s sake, O LORD , pardon mine iniquity; for it is great.",
  "Psalms 25:11"
 ],
 [
  "After a long time the lord of those servants cometh, and reckoneth with them.",
  "Matthew 25:19"
 ],
 [
  "In thee, O LORD , do I put my trust; let me never be ashamed: deliver me in thy righteousness.",
  "Psalms 31:1"
 ],
 [
  "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
  "John 3:16"
 ],
 [
  "And changed the glory of the uncorruptible God into an image made like to corruptible man, and to birds, and fourfooted beasts, and creeping things.",
  "Romans 1:23"
 ],
 [
  "Let no man deceive you with vain words: for because of these things cometh the wrath of God upon the children of disobedience.",
  "Ephesians 5:6"
 ],
 [
  "But he is a Jew, which is one inwardly; and circumcision is that of the heart, in the spirit, and not in the letter; whose praise is not of men, but of God.",
  "Romans 2:29"
 ],
 [
  "Blessed be God, which hath not turned away my prayer, nor his mercy from me.",
  "Psalms 66:20"
 ],
 [
  "But put ye on the Lord Jesus Christ, and make not provision for the flesh, to fulfil the lusts thereof.",
  "Romans 13:14"
 ],
 [
  "My tongue also shall talk of thy righteousness all the day long: for they are confounded, for they are brought unto shame, that seek my hurt.",
  "Psalms 71:24"
 ],
 [
  "They say unto him, Cæsar’s. Then saith he unto them, Render therefore unto Cæsar the things which are Cæsar’s; and unto God the things that are God’s.",
  "Matthew 22:21"
 ],
 [
  "O give thanks unto the LORD ; for he is good: for his mercy endureth for ever.",
  "Psalms 136:1"
 ],
 [
  "There is no wisdom nor understanding nor counsel against the LORD .",
  "Proverbs 21:30"
 ],
 [
  "Hear my prayer, O LORD , and let my cry come unto thee.",
  "Psalms 102:1"
 ],
 [
  "Wherefore take unto you the whole armour of God, that ye may be able to withstand in the evil day, and having done all, to stand.",
  "Ephesians 6:13"
 ],
 [
  "LORD , how are they increased that trouble me! many are they that rise up against me.",
  "Psalms 3:1"
 ],
 [
  "And, having made peace through the blood of his cross, by him to reconcile all things unto himself; by him, I say , whether they be things in earth, or things in heaven.",
  "Colossians 1:20"
 ],
 [
  "Pilate saith unto them, What shall I do then with Jesus which is called Christ? They all say unto him, Let him be crucified.",
  "Matthew 27:22"
 ],
 [
  "Let all those that seek thee rejoice and be glad in thee: let such as love thy salvation say continually, The LORD be magnified.",
  "Psalms 40:16"
 ],
 [
  "Be pleased, O LORD , to deliver me: O LORD , make haste to help me.",
  "Psalms 40:13"
 ],
 [
  "And again I say unto you, It is easier for a camel to go through the eye of a needle, than for a rich man to enter into the kingdom of God.",
  "Matthew 19:24"
 ],
 [
  "Whosoever therefore resisteth the power, resisteth the ordinance of God: and they that resist shall receive to themselves damnation.",
  "Romans 13:2"
 ],
 [
  "Lest I be full, and deny thee , and say, Who is the LORD ? or lest I be poor, and steal, and take the name of my God in vain .",
  "Proverbs 30:9"
 ],
 [
  "The LORD is good to all: and his tender mercies are over all his works.",
  "Psalms 145:9"
 ],
 [
  "Then said I, Lo, I come (in the volume of the book it is written of me,) to do thy will, O God.",
  "Hebrews 10:7"
 ],
 [
  "The lot is cast into the lap; but the whole disposing thereof is of the LORD .",
  "Proverbs 16:33"
 ],
 [
  "Be of good courage, and he shall strengthen your heart, all ye that hope in the LORD .",
  "Psalms 31:24"
 ],
 [
  "Nevertheless I tell you the truth; It is expedient for you that I go away: for if I go not away, the Comforter will not come unto you; but if I depart, I will send him unto you.",
  "John 16:7"
 ],
 [
  "For they being ignorant of God’s righteousness, and going about to establish their own righteousness, have not submitted themselves unto the righteousness of God.",
  "Romans 10:3"
 ],
 [
  "Through faith he kept the passover, and the sprinkling of blood, lest he that destroyed the firstborn should touch them.",
  "Hebrews 11:28"
 ],
 [
  "My foot standeth in an even place: in the congregations will I bless the LORD .",
  "Psalms 26:12"
 ],
 [
  "Into thine hand I commit my spirit: thou hast redeemed me, O LORD God of truth.",
  "Psalms 31:5"
 ],
 [
  "Be thou exalted, O God, above the heavens: let thy glory be above all the earth.",
  "Psalms 57:11"
 ],
 [
  "Where there is neither Greek nor Jew, circumcision nor uncircumcision, Barbarian, Scythian, bond nor free: but Christ is all, and in all.",
  "Colossians 3:11"
 ],
 [
  "This wisdom descendeth not from above, but is earthly, sensual, devilish.",
  "James 3:15"
 ],
 [
  "Righteous art thou, O LORD , and upright are thy judgments.",
  "Psalms 119:137"
 ],
 [
  "But thou, O LORD , be merciful unto me, and raise me up, that I may requite them.",
  "Psalms 41:10"
 ],
 [
  "This gate of the LORD , into which the righteous shall enter.",
  "Psalms 118:20"
 ],
 [
  "Oh how great is thy goodness, which thou hast laid up for them that fear thee; which thou hast wrought for them that trust in thee before the sons of men!",
  "Psalms 31:19"
 ],
 [
  "For the kingdom is the LORD’s : and he is the governor among the nations.",
  "Psalms 22:28"
 ],
 [
  "O taste and see that the LORD is good: blessed is the man that trusteth in him.",
  "Psalms 34:8"
 ],
 [
  "But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.",
  "Romans 5:8"
 ],
 [
  "Cast me not off in the time of old age; forsake me not when my strength faileth.",
  "Psalms 71:9"
 ],
 [
  "Then the Lord awaked as one out of sleep, and like a mighty man that shouteth by reason of wine.",
  "Psalms 78:65"
 ],
 [
  "As for me, I will behold thy face in righteousness: I shall be satisfied, when I awake, with thy likeness.",
  "Psalms 17:15"
 ],
 [
  "Wherefore be ye not unwise, but understanding what the will of the Lord is .",
  "Ephesians 5:17"
 ],
 [
  "Thy name, O LORD , endureth for ever; and thy memorial, O LORD , throughout all generations.",
  "Psalms 135:13"
 ],
 [
  "Grace be with all them that love our Lord Jesus Christ in sincerity. Amen.",
  "Ephesians 6:24"
 ],
 [
  "And he that doubteth is damned if he eat, because he eateth not of faith: for whatsoever is not of faith is sin.",
  "Romans 14:23"
 ],
 [
  "Thou shalt make them as a fiery oven in the time of thine anger: the LORD shall swallow them up in his wrath, and the fire shall devour them.",
  "Psalms 21:9"
 ],
 [
  "I remembered thy judgments of old, O LORD ; and have comforted myself.",
  "Psalms 119:52"
 ],
 [
  "By the which will we are sanctified through the offering of the body of Jesus Christ once for all .",
  "Hebrews 10:10"
 ],
 [
  "Remember the word unto thy servant, upon which thou hast caused me to hope.",
  "Psalms 119:49"
 ],
 [
  "It is time for thee , LORD , to work: for they have made void thy law.",
  "Psalms 119:126"
 ],
 [
  "The LORD reigneth; let the people tremble: he sitteth between the cherubims; let the earth be moved.",
  "Psalms 99:1"
 ],
 [
  "But thou, O Lord, art a God full of compassion, and gracious, longsuffering, and plenteous in mercy and truth.",
  "Psalms 86:15"
 ],
 [
  "He that hath the Son hath life; and he that hath not the Son of God hath not life.",
  "1 John 5:12"
 ],
 [
  "Put not your trust in princes, nor in the son of man, in whom there is no help.",
  "Psalms 146:3"
 ],
 [
  "O LORD , thou hast brought up my soul from the grave: thou hast kept me alive, that I should not go down to the pit.",
  "Psalms 30:3"
 ],
 [
  "The LORD preserveth the simple: I was brought low, and he helped me.",
  "Psalms 116:6"
 ],
 [
  "He maketh peace in thy borders, and filleth thee with the finest of the wheat.",
  "Psalms 147:14"
 ],
 [
  "And ye now therefore have sorrow: but I will see you again, and your heart shall rejoice, and your joy no man taketh from you.",
  "John 16:22"
 ],
 [
  "Lo, children are an heritage of the LORD : and the fruit of the womb is his reward.",
  "Psalms 127:3"
 ],
 [
  "The heavens declare the glory of God; and the firmament sheweth his handywork.",
  "Psalms 19:1"
 ],
 [
  "For with the heart man believeth unto righteousness; and with the mouth confession is made unto salvation.",
  "Romans 10:10"
 ],
 [
  "The princes of the people are gathered together, even the people of the God of Abraham: for the shields of the earth belong unto God: he is greatly exalted.",
  "Psalms 47:9"
 ],
 [
  "The law of the LORD is perfect, converting the soul: the testimony of the LORD is sure, making wise the simple.",
  "Psalms 19:7"
 ],
 [
  "My strength is dried up like a potsherd; and my tongue cleaveth to my jaws; and thou hast brought me into the dust of death.",
  "Psalms 22:15"
 ],
 [
  "Have mercy upon me, O God, according to thy lovingkindness: according unto the multitude of thy tender mercies blot out my transgressions.",
  "Psalms 51:1"
 ],
 [
  "There is none that understandeth, there is none that seeketh after God.",
  "Romans 3:11"
 ],
 [
  "He shall reward evil unto mine enemies: cut them off in thy truth.",
  "Psalms 54:5"
 ],
 [
  "My soul fainteth for thy salvation: but I hope in thy word.",
  "Psalms 119:81"
 ],
 [
  "Then again called they the man that was blind, and said unto him, Give God the praise: we know that this man is a sinner.",
  "John 9:24"
 ],
 [
  "If we receive the witness of men, the witness of God is greater: for this is the witness of God which he hath testified of his Son.",
  "1 John 5:9"
 ],
 [
  "Teach me to do thy will; for thou art my God: thy spirit is good; lead me into the land of uprightness.",
  "Psalms 143:10"
 ],
 [
  "In my distress I cried unto the LORD , and he heard me.",
  "Psalms 120:1"
 ],
 [
  "His name shall endure for ever: his name shall be continued as long as the sun: and men shall be blessed in him: all nations shall call him blessed.",
  "Psalms 72:17"
 ],
 [
  "An inheritance may be gotten hastily at the beginning; but the end thereof shall not be blessed.",
  "Proverbs 20:21"
 ],
 [
  "But when the multitudes saw it , they marvelled, and glorified God, which had given such power unto men.",
  "Matthew 9:8"
 ],
 [
  "The blessing of the LORD , it maketh rich, and he addeth no sorrow with it.",
  "Proverbs 10:22"
 ],
 [
  "Let the iniquity of his fathers be remembered with the LORD ; and let not the sin of his mother be blotted out.",
  "Psalms 109:14"
 ],
 [
  "I will sing unto the LORD as long as I live: I will sing praise to my God while I have my being.",
  "Psalms 104:33"
 ],
 [
  "For the LORD will plead their cause, and spoil the soul of those that spoiled them.",
  "Proverbs 22:23"
 ],
 [
  "Then Peter took him, and began to rebuke him, saying, Be it far from thee, Lord: this shall not be unto thee.",
  "Matthew 16:22"
 ],
 [
  "For he whom God hath sent speaketh the words of God: for God giveth not the Spirit by measure unto him .",
  "John 3:34"
 ],
 [
  "Esteeming the reproach of Christ greater riches than the treasures in Egypt: for he had respect unto the recompence of the reward.",
  "Hebrews 11:26"
 ],
 [
  "And he said unto him, Why callest thou me good? there is none good but one, that is , God: but if thou wilt enter into life, keep the commandments.",
  "Matthew 19:17"
 ],
 [
  "I will extol thee, O LORD ; for thou hast lifted me up, and hast not made my foes to rejoice over me.",
  "Psalms 30:1"
 ],
 [
  "But unto thee have I cried, O LORD ; and in the morning shall my prayer prevent thee.",
  "Psalms 88:13"
 ],
 [
  "For God is the King of all the earth: sing ye praises with understanding.",
  "Psalms 47:7"
 ],
 [
  "The right hand of the LORD is exalted: the right hand of the LORD doeth valiantly.",
  "Psalms 118:16"
 ],
 [
  "For all the gods of the nations are idols: but the LORD made the heavens.",
  "Psalms 96:5"
 ],
 [
  "Jesus said unto him, Thou shalt love the Lord thy God with all thy heart, and with all thy soul, and with all thy mind.",
  "Matthew 22:37"
 ],
 [
  "The LORD is in his holy temple, the LORD’s throne is in heaven: his eyes behold, his eyelids try, the children of men.",
  "Psalms 11:4"
 ],
 [
  "I will bless the LORD at all times: his praise shall continually be in my mouth.",
  "Psalms 34:1"
 ],
 [
  "Yea, a man may say, Thou hast faith, and I have works: shew me thy faith without thy works, and I will shew thee my faith by my works.",
  "James 2:18"
 ],
 [
  "I will praise thee, O LORD , among the people: and I will sing praises unto thee among the nations.",
  "Psalms 108:3"
 ],
 [
  "But overthrew Pharaoh and his host in the Red sea: for his mercy endureth for ever.",
  "Psalms 136:15"
 ],
 [
  "By thee have I been holden up from the womb: thou art he that took me out of my mother’s bowels: my praise shall be continually of thee.",
  "Psalms 71:6"
 ],
 [
  "The LORD shall send the rod of thy strength out of Zion: rule thou in the midst of thine enemies.",
  "Psalms 110:2"
 ],
 [
  "Because thou hast been my help, therefore in the shadow of thy wings will I rejoice.",
  "Psalms 63:7"
 ],
 [
  "Mine eye mourneth by reason of affliction: LORD , I have called daily upon thee, I have stretched out my hands unto thee.",
  "Psalms 88:9"
 ],
 [
  "So teach us to number our days, that we may apply our hearts unto wisdom.",
  "Psalms 90:12"
 ],
 [
  "Called of God an high priest after the order of Melchisedec.",
  "Hebrews 5:10"
 ],
 [
  "I have chosen the way of truth: thy judgments have I laid before me .",
  "Psalms 119:30"
 ],
 [
  "Thou therefore, O LORD God of hosts, the God of Israel, awake to visit all the heathen: be not merciful to any wicked transgressors. Selah.",
  "Psalms 59:5"
 ],
 [
  "For length of days, and long life, and peace, shall they add to thee.",
  "Proverbs 3:2"
 ],
 [
  "But to do good and to communicate forget not: for with such sacrifices God is well pleased.",
  "Hebrews 13:16"
 ],
 [
  "I will abide in thy tabernacle for ever: I will trust in the covert of thy wings. Selah.",
  "Psalms 61:4"
 ],
 [
  "For this is the love of God, that we keep his commandments: and his commandments are not grievous.",
  "1 John 5:3"
 ],
 [
  "For every one that useth milk is unskilful in the word of righteousness: for he is a babe.",
  "Hebrews 5:13"
 ],
 [
  "Evil men understand not judgment: but they that seek the LORD understand all things .",
  "Proverbs 28:5"
 ],
 [
  "For God sent not his Son into the world to condemn the world; but that the world through him might be saved.",
  "John 3:17"
 ],
 [
  "In this the children of God are manifest, and the children of the devil: whosoever doeth not righteousness is not of God, neither he that loveth not his brother.",
  "1 John 3:10"
 ],
 [
  "Let the house of Aaron now say, that his mercy endureth for ever.",
  "Psalms 118:3"
 ],
 [
  "LORD , I have loved the habitation of thy house, and the place where thine honour dwelleth.",
  "Psalms 26:8"
 ],
 [
  "In my distress I called upon the LORD , and cried unto my God: he heard my voice out of his temple, and my cry came before him, even into his ears.",
  "Psalms 18:6"
 ],
 [
  "Do they not err that devise evil? but mercy and truth shall be to them that devise good.",
  "Proverbs 14:22"
 ],
 [
  "Then cometh Jesus with them unto a place called Gethsemane, and saith unto the disciples, Sit ye here, while I go and pray yonder.",
  "Matthew 26:36"
 ],
 [
  "I will be glad and rejoice in thee: I will sing praise to thy name, O thou most High.",
  "Psalms 9:2"
 ],
 [
  "Because of his strength will I wait upon thee: for God is my defence.",
  "Psalms 59:9"
 ],
 [
  "Uphold me according unto thy word, that I may live: and let me not be ashamed of my hope.",
  "Psalms 119:116"
 ],
 [
  "And honour not his father or his mother, he shall be free . Thus have ye made the commandment of God of none effect by your tradition.",
  "Matthew 15:6"
 ],
 [
  "Great peace have they which love thy law: and nothing shall offend them.",
  "Psalms 119:165"
 ],
 [
  "I press toward the mark for the prize of the high calling of God in Christ Jesus.",
  "Philippians 3:14"
 ],
 [
  "Blessed is that man that maketh the LORD his trust, and respecteth not the proud, nor such as turn aside to lies.",
  "Psalms 40:4"
 ],
 [
  "He that committeth sin is of the devil; for the devil sinneth from the beginning. For this purpose the Son of God was manifested, that he might destroy the works of the devil.",
  "1 John 3:8"
 ],
 [
  "But I am poor and needy; yet the Lord thinketh upon me: thou art my help and my deliverer; make no tarrying, O my God.",
  "Psalms 40:17"
 ],
 [
  "Let my mouth be filled with thy praise and with thy honour all the day.",
  "Psalms 71:8"
 ],
 [
  "Let love be without dissimulation. Abhor that which is evil; cleave to that which is good.",
  "Romans 12:9"
 ],
 [
  "Mine eyes fail for thy salvation, and for the word of thy righteousness.",
  "Psalms 119:123"
 ],
 [
  "And the fruit of righteousness is sown in peace of them that make peace.",
  "James 3:18"
 ],
 [
  "By faith he forsook Egypt, not fearing the wrath of the king: for he endured, as seeing him who is invisible.",
  "Hebrews 11:27"
 ],
 [
  "Nathanael answered and saith unto him, Rabbi, thou art the Son of God; thou art the King of Israel.",
  "John 1:49"
 ],
 [
  "The voice of the LORD is powerful; the voice of the LORD is full of majesty.",
  "Psalms 29:4"
 ],
 [
  "Jesus saith unto them, Come and dine. And none of the disciples durst ask him, Who art thou? knowing that it was the Lord.",
  "John 21:12"
 ],
 [
  "And he said, Lord, I believe. And he worshipped him.",
  "John 9:38"
 ],
 [
  "And blessed is he , whosoever shall not be offended in me.",
  "Matthew 11:6"
 ],
 [
  "And every man that hath this hope in him purifieth himself, even as he is pure.",
  "1 John 3:3"
 ],
 [
  "And I have declared unto them thy name, and will declare it : that the love wherewith thou hast loved me may be in them, and I in them.",
  "John 17:26"
 ],
 [
  "For our heart shall rejoice in him, because we have trusted in his holy name.",
  "Psalms 33:21"
 ],
 [
  "All the paths of the LORD are mercy and truth unto such as keep his covenant and his testimonies.",
  "Psalms 25:10"
 ],
 [
  "He that is of God heareth God’s words: ye therefore hear them not, because ye are not of God.",
  "John 8:47"
 ],
 [
  "God shall hear, and afflict them, even he that abideth of old. Selah. Because they have no changes, therefore they fear not God.",
  "Psalms 55:19"
 ],
 [
  "For I will not trust in my bow, neither shall my sword save me.",
  "Psalms 44:6"
 ],
 [
  "But I know, that even now, whatsoever thou wilt ask of God, God will give it thee.",
  "John 11:22"
 ],
 [
  "Trust not in oppression, and become not vain in robbery: if riches increase, set not your heart upon them .",
  "Psalms 62:10"
 ],
 [
  "O ye sons of men, how long will ye turn my glory into shame? how long will ye love vanity, and seek after leasing? Selah.",
  "Psalms 4:2"
 ],
 [
  "The LORD preserveth all them that love him: but all the wicked will he destroy.",
  "Psalms 145:20"
 ],
 [
  "Hear my prayer, O LORD , and give ear unto my cry; hold not thy peace at my tears: for I am a stranger with thee, and a sojourner, as all my fathers were .",
  "Psalms 39:12"
 ],
 [
  "Then will I go unto the altar of God, unto God my exceeding joy: yea, upon the harp will I praise thee, O God my God.",
  "Psalms 43:4"
 ],
 [
  "For my mouth shall speak truth; and wickedness is an abomination to my lips.",
  "Proverbs 8:7"
 ],
 [
  "After this manner therefore pray ye: Our Father which art in heaven, Hallowed be thy name.",
  "Matthew 6:9"
 ],
 [
  "For ever, O LORD , thy word is settled in heaven.",
  "Psalms 119:89"
 ],
 [
  "Now consider this, ye that forget God, lest I tear you in pieces, and there be none to deliver.",
  "Psalms 50:22"
 ],
 [
  "Whosoever shall confess that Jesus is the Son of God, God dwelleth in him, and he in God.",
  "1 John 4:15"
 ],
 [
  "I will cry unto God most high; unto God that performeth all things for me.",
  "Psalms 57:2"
 ],
 [
  "They break in pieces thy people, O LORD , and afflict thine heritage.",
  "Psalms 94:5"
 ],
 [
  "Surely he scorneth the scorners: but he giveth grace unto the lowly.",
  "Proverbs 3:34"
 ],
 [
  "Let me not be ashamed, O LORD ; for I have called upon thee: let the wicked be ashamed, and let them be silent in the grave.",
  "Psalms 31:17"
 ],
 [
  "But my God shall supply all your need according to his riches in glory by Christ Jesus.",
  "Philippians 4:19"
 ],
 [
  "Him that is weak in the faith receive ye, but not to doubtful disputations.",
  "Romans 14:1"
 ],
 [
  "The steps of a good man are ordered by the LORD : and he delighteth in his way.",
  "Psalms 37:23"
 ],
 [
  "Do good, O LORD , unto those that be good, and to them that are upright in their hearts.",
  "Psalms 125:4"
 ],
 [
  "From the rising of the sun unto the going down of the same the LORD’s name is to be praised.",
  "Psalms 113:3"
 ],
 [
  "Wives, submit yourselves unto your own husbands, as unto the Lord.",
  "Ephesians 5:22"
 ],
 [
  "The LORD is my rock, and my fortress, and my deliverer; my God, my strength, in whom I will trust; my buckler, and the horn of my salvation, and my high tower.",
  "Psalms 18:2"
 ],
 [
  "And Jesus answering said unto him, Suffer it to be so now: for thus it becometh us to fulfil all righteousness. Then he suffered him.",
  "Matthew 3:15"
 ],
 [
  "A wise man scaleth the city of the mighty, and casteth down the strength of the confidence thereof.",
  "Proverbs 21:22"
 ],
 [
  "I Tertius, who wrote this epistle, salute you in the Lord.",
  "Romans 16:22"
 ],
 [
  "Commit thy way unto the LORD ; trust also in him; and he shall bring it to pass.",
  "Psalms 37:5"
 ],
 [
  "Thou hast dealt well with thy servant, O LORD , according unto thy word.",
  "Psalms 119:65"
 ],
 [
  "Give unto the LORD the glory due unto his name; worship the LORD in the beauty of holiness.",
  "Psalms 29:2"
 ],
 [
  "The LORD loveth the gates of Zion more than all the dwellings of Jacob.",
  "Psalms 87:2"
 ],
 [
  "Every way of a man is right in his own eyes: but the LORD pondereth the hearts.",
  "Proverbs 21:2"
 ],
 [
  "For the LORD giveth wisdom: out of his mouth cometh knowledge and understanding.",
  "Proverbs 2:6"
 ],
 [
  "Oh that the salvation of Israel were come out of Zion! When God bringeth back the captivity of his people, Jacob shall rejoice, and Israel shall be glad.",
  "Psalms 53:6"
 ],
 [
  "Marriage is honourable in all, and the bed undefiled: but whoremongers and adulterers God will judge.",
  "Hebrews 13:4"
 ],
 [
  "And after eight days again his disciples were within, and Thomas with them: then came Jesus, the doors being shut, and stood in the midst, and said, Peace be unto you.",
  "John 20:26"
 ],
 [
  "Yet the LORD will command his lovingkindness in the daytime, and in the night his song shall be with me, and my prayer unto the God of my life.",
  "Psalms 42:8"
 ],
 [
  "Trust in the LORD , and do good; so shalt thou dwell in the land, and verily thou shalt be fed.",
  "Psalms 37:3"
 ],
 [
  "For meat destroy not the work of God. All things indeed are pure; but it is evil for that man who eateth with offence.",
  "Romans 14:20"
 ],
 [
  "I said, LORD , be merciful unto me: heal my soul; for I have sinned against thee.",
  "Psalms 41:4"
 ],
 [
  "For whom the Lord loveth he chasteneth, and scourgeth every son whom he receiveth.",
  "Hebrews 12:6"
 ],
 [
  "Praise ye the LORD . I will praise the LORD with my whole heart, in the assembly of the upright, and in the congregation.",
  "Psalms 111:1"
 ],
 [
  "Examine me, O LORD , and prove me; try my reins and my heart.",
  "Psalms 26:2"
 ],
 [
  "But he turned, and said unto Peter, Get thee behind me, Satan: thou art an offence unto me: for thou savourest not the things that be of God, but those that be of men.",
  "Matthew 16:23"
 ],
 [
  "And say to Archippus, Take heed to the ministry which thou hast received in the Lord, that thou fulfil it.",
  "Colossians 4:17"
 ],
 [
  "At thy rebuke, O God of Jacob, both the chariot and horse are cast into a dead sleep.",
  "Psalms 76:6"
 ],
 [
  "They shall put you out of the synagogues: yea, the time cometh, that whosoever killeth you will think that he doeth God service.",
  "John 16:2"
 ],
 [
  "Have mercy upon me, O LORD , for I am in trouble: mine eye is consumed with grief, yea , my soul and my belly.",
  "Psalms 31:9"
 ],
 [
  "Let my soul live, and it shall praise thee; and let thy judgments help me.",
  "Psalms 119:175"
 ],
 [
  "Many of the people therefore, when they heard this saying, said, Of a truth this is the Prophet.",
  "John 7:40"
 ],
 [
  "So then it is not of him that willeth, nor of him that runneth, but of God that sheweth mercy.",
  "Romans 9:16"
 ],
 [
  "I will greatly praise the LORD with my mouth; yea, I will praise him among the multitude.",
  "Psalms 109:30"
 ],
 [
  "The lips of the righteous feed many: but fools die for want of wisdom.",
  "Proverbs 10:21"
 ],
 [
  "He that hath pity upon the poor lendeth unto the LORD ; and that which he hath given will he pay him again.",
  "Proverbs 19:17"
 ],
 [
  "By whom also we have access by faith into this grace wherein we stand, and rejoice in hope of the glory of God.",
  "Romans 5:2"
 ],
 [
  "They that are of a froward heart are abomination to the LORD : but such as are upright in their way are his delight.",
  "Proverbs 11:20"
 ],
 [
  "For the froward is abomination to the LORD : but his secret is with the righteous.",
  "Proverbs 3:32"
 ],
 [
  "Slay them not, lest my people forget: scatter them by thy power; and bring them down, O Lord our shield.",
  "Psalms 59:11"
 ],
 [
  "Thou answeredst them, O LORD our God: thou wast a God that forgavest them, though thou tookest vengeance of their inventions.",
  "Psalms 99:8"
 ],
 [
  "The LORD will perfect that which concerneth me: thy mercy, O LORD , endureth for ever: forsake not the works of thine own hands.",
  "Psalms 138:8"
 ],
 [
  "Through desire a man, having separated himself, seeketh and intermeddleth with all wisdom.",
  "Proverbs 18:1"
 ],
 [
  "Beloved, if God so loved us, we ought also to love one another.",
  "1 John 4:11"
 ],
 [
  "Salute every saint in Christ Jesus. The brethren which are with me greet you.",
  "Philippians 4:21"
 ],
 [
  "He shall judge thy people with righteousness, and thy poor with judgment.",
  "Psalms 72:2"
 ],
 [
  "If they shall fall away, to renew them again unto repentance; seeing they crucify to themselves the Son of God afresh, and put him to an open shame.",
  "Hebrews 6:6"
 ],
 [
  "Shew thy marvellous lovingkindness, O thou that savest by thy right hand them which put their trust in thee from those that rise up against them .",
  "Psalms 17:7"
 ],
 [
  "Hear the right, O LORD , attend unto my cry, give ear unto my prayer, that goeth not out of feigned lips.",
  "Psalms 17:1"
 ],
 [
  "Let all those that seek thee rejoice and be glad in thee: and let such as love thy salvation say continually, Let God be magnified.",
  "Psalms 70:4"
 ],
 [
  "Give ear, O LORD , unto my prayer; and attend to the voice of my supplications.",
  "Psalms 86:6"
 ],
 [
  "And that ye put on the new man, which after God is created in righteousness and true holiness.",
  "Ephesians 4:24"
 ],
 [
  "He hath remembered his mercy and his truth toward the house of Israel: all the ends of the earth have seen the salvation of our God.",
  "Psalms 98:3"
 ],
 [
  "For though I be absent in the flesh, yet am I with you in the spirit, joying and beholding your order, and the stedfastness of your faith in Christ.",
  "Colossians 2:5"
 ],
 [
  "But verily God hath heard me; he hath attended to the voice of my prayer.",
  "Psalms 66:19"
 ],
 [
  "That I may shew forth all thy praise in the gates of the daughter of Zion: I will rejoice in thy salvation.",
  "Psalms 9:14"
 ],
 [
  "Or he that exhorteth, on exhortation: he that giveth, let him do it with simplicity; he that ruleth, with diligence; he that sheweth mercy, with cheerfulness.",
  "Romans 12:8"
 ],
 [
  "To the praise of the glory of his grace, wherein he hath made us accepted in the beloved.",
  "Ephesians 1:6"
 ],
 [
  "Watch therefore: for ye know not what hour your Lord doth come.",
  "Matthew 24:42"
 ],
 [
  "O LORD , how manifold are thy works! in wisdom hast thou made them all: the earth is full of thy riches.",
  "Psalms 104:24"
 ],
 [
  "Hear, O my people, and I will speak; O Israel, and I will testify against thee: I am God, even thy God.",
  "Psalms 50:7"
 ],
 [
  "Among the gods there is none like unto thee, O Lord; neither are there any works like unto thy works.",
  "Psalms 86:8"
 ],
 [
  "For whatsoever things were written aforetime were written for our learning, that we through patience and comfort of the scriptures might have hope.",
  "Romans 15:4"
 ],
 [
  "We know that whosoever is born of God sinneth not; but he that is begotten of God keepeth himself, and that wicked one toucheth him not.",
  "1 John 5:18"
 ],
 [
  "Rest in the LORD , and wait patiently for him: fret not thyself because of him who prospereth in his way, because of the man who bringeth wicked devices to pass.",
  "Psalms 37:7"
 ],
 [
  "Therefore hath he mercy on whom he will have mercy , and whom he will he hardeneth.",
  "Romans 9:18"
 ],
 [
  "My defence is of God, which saveth the upright in heart.",
  "Psalms 7:10"
 ],
 [
  "I will praise thee; for I am fearfully and wonderfully made: marvellous are thy works; and that my soul knoweth right well.",
  "Psalms 139:14"
 ],
 [
  "And this is his commandment, That we should believe on the name of his Son Jesus Christ, and love one another, as he gave us commandment.",
  "1 John 3:23"
 ],
 [
  "But I trusted in thee, O LORD : I said, Thou art my God.",
  "Psalms 31:14"
 ],
 [
  "Hatred stirreth up strifes: but love covereth all sins.",
  "Proverbs 10:12"
 ],
 [
  "Though the LORD be high, yet hath he respect unto the lowly: but the proud he knoweth afar off.",
  "Psalms 138:6"
 ],
 [
  "They that forsake the law praise the wicked: but such as keep the law contend with them.",
  "Proverbs 28:4"
 ],
 [
  "Chasten thy son while there is hope, and let not thy soul spare for his crying.",
  "Proverbs 19:18"
 ],
 [
  "He turned the sea into dry land: they went through the flood on foot: there did we rejoice in him.",
  "Psalms 66:6"
 ],
 [
  "Buried with him in baptism, wherein also ye are risen with him through the faith of the operation of God, who hath raised him from the dead.",
  "Colossians 2:12"
 ],
 [
  "He is not here: for he is risen, as he said. Come, see the place where the Lord lay.",
  "Matthew 28:6"
 ],
 [
  "Thou hast loved righteousness, and hated iniquity; therefore God, even thy God, hath anointed thee with the oil of gladness above thy fellows.",
  "Hebrews 1:9"
 ],
 [
  "Blessed are the meek: for they shall inherit the earth.",
  "Matthew 5:5"
 ],
 [
  "He loveth righteousness and judgment: the earth is full of the goodness of the LORD .",
  "Psalms 33:5"
 ],
 [
  "Say among the heathen that the LORD reigneth: the world also shall be established that it shall not be moved: he shall judge the people righteously.",
  "Psalms 96:10"
 ],
 [
  "Let no corrupt communication proceed out of your mouth, but that which is good to the use of edifying, that it may minister grace unto the hearers.",
  "Ephesians 4:29"
 ],
 [
  "Blessed is the nation whose God is the LORD ; and the people whom he hath chosen for his own inheritance.",
  "Psalms 33:12"
 ],
 [
  "Endeavouring to keep the unity of the Spirit in the bond of peace.",
  "Ephesians 4:3"
 ],
 [
  "But he answered and said, It is written, Man shall not live by bread alone, but by every word that proceedeth out of the mouth of God.",
  "Matthew 4:4"
 ],
 [
  "My help cometh from the LORD , which made heaven and earth.",
  "Psalms 121:2"
 ],
 [
  "For the Son of man is Lord even of the sabbath day.",
  "Matthew 12:8"
 ],
 [
  "Deliver me from mine enemies, O my God: defend me from them that rise up against me.",
  "Psalms 59:1"
 ],
 [
  "But he that had received one went and digged in the earth, and hid his lord’s money.",
  "Matthew 25:18"
 ],
 [
  "So likewise shall my heavenly Father do also unto you, if ye from your hearts forgive not every one his brother their trespasses.",
  "Matthew 18:35"
 ],
 [
  "For I have said, Mercy shall be built up for ever: thy faithfulness shalt thou establish in the very heavens.",
  "Psalms 89:2"
 ],
 [
  "Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.",
  "Psalms 23:6"
 ],
 [
  "I am the LORD thy God, which brought thee out of the land of Egypt: open thy mouth wide, and I will fill it.",
  "Psalms 81:10"
 ],
 [
  "The LORD is high above all nations, and his glory above the heavens.",
  "Psalms 113:4"
 ],
 [
  "The counsel of the LORD standeth for ever, the thoughts of his heart to all generations.",
  "Psalms 33:11"
 ],
 [
  "The LORD hath sworn in truth unto David; he will not turn from it; Of the fruit of thy body will I set upon thy throne.",
  "Psalms 132:11"
 ],
 [
  "For they speak not peace: but they devise deceitful matters against them that are quiet in the land.",
  "Psalms 35:20"
 ],
 [
  "I laid me down and slept; I awaked; for the LORD sustained me.",
  "Psalms 3:5"
 ],
 [
  "O worship the LORD in the beauty of holiness: fear before him, all the earth.",
  "Psalms 96:9"
 ],
 [
  "Children, obey your parents in the Lord: for this is right.",
  "Ephesians 6:1"
 ],
 [
  "Hereby perceive we the love of God , because he laid down his life for us: and we ought to lay down our lives for the brethren.",
  "1 John 3:16"
 ],
 [
  "And he that shall swear by heaven, sweareth by the throne of God, and by him that sitteth thereon.",
  "Matthew 23:22"
 ],
 [
  "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
  "James 5:16"
 ],
 [
  "Evening, and morning, and at noon, will I pray, and cry aloud: and he shall hear my voice.",
  "Psalms 55:17"
 ],
 [
  "And for their sakes I sanctify myself, that they also might be sanctified through the truth.",
  "John 17:19"
 ],
 [
  "I will give thee thanks in the great congregation: I will praise thee among much people.",
  "Psalms 35:18"
 ],
 [
  "Therefore as the church is subject unto Christ, so let the wives be to their own husbands in every thing.",
  "Ephesians 5:24"
 ],
 [
  "He that loveth pureness of heart, for the grace of his lips the king shall be his friend.",
  "Proverbs 22:11"
 ],
 [
  "There is no king saved by the multitude of an host: a mighty man is not delivered by much strength.",
  "Psalms 33:16"
 ],
 [
  "These things I have spoken unto you, that in me ye might have peace. In the world ye shall have tribulation: but be of good cheer; I have overcome the world.",
  "John 16:33"
 ],
 [
  "Greater love hath no man than this, that a man lay down his life for his friends.",
  "John 15:13"
 ],
 [
  "Let us therefore follow after the things which make for peace, and things wherewith one may edify another.",
  "Romans 14:19"
 ],
 [
  "Let their way be dark and slippery: and let the angel of the LORD persecute them.",
  "Psalms 35:6"
 ],
 [
  "Wisdom is too high for a fool: he openeth not his mouth in the gate.",
  "Proverbs 24:7"
 ],
 [
  "I cried unto the LORD with my voice; with my voice unto the LORD did I make my supplication.",
  "Psalms 142:1"
 ],
 [
  "The king shall joy in thy strength, O LORD ; and in thy salvation how greatly shall he rejoice!",
  "Psalms 21:1"
 ],
 [
  "Whither the tribes go up, the tribes of the LORD , unto the testimony of Israel, to give thanks unto the name of the LORD .",
  "Psalms 122:4"
 ],
 [
  "I neither learned wisdom, nor have the knowledge of the holy.",
  "Proverbs 30:3"
 ],
 [
  "O give thanks unto the God of heaven: for his mercy endureth for ever.",
  "Psalms 136:26"
 ],
 [
  "For I know that the LORD is great, and that our Lord is above all gods.",
  "Psalms 135:5"
 ],
 [
  "Be merciful unto me, O Lord: for I cry unto thee daily.",
  "Psalms 86:3"
 ],
 [
  "Zion heard, and was glad; and the daughters of Judah rejoiced because of thy judgments, O LORD .",
  "Psalms 97:8"
 ],
 [
  "And he that searcheth the hearts knoweth what is the mind of the Spirit, because he maketh intercession for the saints according to the will of God.",
  "Romans 8:27"
 ],
 [
  "Labour not to be rich: cease from thine own wisdom.",
  "Proverbs 23:4"
 ],
 [
  "Who is he that condemneth? It is Christ that died, yea rather, that is risen again, who is even at the right hand of God, who also maketh intercession for us.",
  "Romans 8:34"
 ],
 [
  "But the LORD is my defence; and my God is the rock of my refuge.",
  "Psalms 94:22"
 ],
 [
  "By faith the walls of Jericho fell down, after they were compassed about seven days.",
  "Hebrews 11:30"
 ],
 [
  "He also exalteth the horn of his people, the praise of all his saints; even of the children of Israel, a people near unto him. Praise ye the LORD .",
  "Psalms 148:14"
 ],
 [
  "O the depth of the riches both of the wisdom and knowledge of God! how unsearchable are his judgments, and his ways past finding out!",
  "Romans 11:33"
 ],
 [
  "To do justice and judgment is more acceptable to the LORD than sacrifice.",
  "Proverbs 21:3"
 ],
 [
  "For thy mercy is great above the heavens: and thy truth reacheth unto the clouds.",
  "Psalms 108:4"
 ],
 [
  "When God arose to judgment, to save all the meek of the earth. Selah.",
  "Psalms 76:9"
 ],
 [
  "Quicken me, O LORD , for thy name’s sake: for thy righteousness’ sake bring my soul out of trouble.",
  "Psalms 143:11"
 ],
 [
  "But we see Jesus, who was made a little lower than the angels for the suffering of death, crowned with glory and honour; that he by the grace of God should taste death for every man.",
  "Hebrews 2:9"
 ],
 [
  "The LORD taketh pleasure in them that fear him, in those that hope in his mercy.",
  "Psalms 147:11"
 ],
 [
  "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.",
  "James 1:5"
 ],
 [
  "Except the LORD build the house, they labour in vain that build it: except the LORD keep the city, the watchman waketh but in vain.",
  "Psalms 127:1"
 ],
 [
  "Finally, my brethren, be strong in the Lord, and in the power of his might.",
  "Ephesians 6:10"
 ],
 [
  "My soul hath kept thy testimonies; and I love them exceedingly.",
  "Psalms 119:167"
 ],
 [
  "Then answered Peter, and said unto Jesus, Lord, it is good for us to be here: if thou wilt, let us make here three tabernacles; one for thee, and one for Moses, and one for Elias.",
  "Matthew 17:4"
 ],
 [
  "But if ye forgive not men their trespasses, neither will your Father forgive your trespasses.",
  "Matthew 6:15"
 ],
 [
  "He that handleth a matter wisely shall find good: and whoso trusteth in the LORD , happy is he.",
  "Proverbs 16:20"
 ],
 [
  "I will also praise thee with the psaltery, even thy truth, O my God: unto thee will I sing with the harp, O thou Holy One of Israel.",
  "Psalms 71:22"
 ],
 [
  "Turn thee unto me, and have mercy upon me; for I am desolate and afflicted.",
  "Psalms 25:16"
 ],
 [
  "The eyes of the LORD preserve knowledge, and he overthroweth the words of the transgressor.",
  "Proverbs 22:12"
 ],
 [
  "The Lord at thy right hand shall strike through kings in the day of his wrath.",
  "Psalms 110:5"
 ],
 [
  "A man’s heart deviseth his way: but the LORD directeth his steps.",
  "Proverbs 16:9"
 ],
 [
  "Behold, we count them happy which endure. Ye have heard of the patience of Job, and have seen the end of the Lord; that the Lord is very pitiful, and of tender mercy.",
  "James 5:11"
 ],
 [
  "In the lips of him that hath understanding wisdom is found: but a rod is for the back of him that is void of understanding.",
  "Proverbs 10:13"
 ],
 [
  "Treasures of wickedness profit nothing: but righteousness delivereth from death.",
  "Proverbs 10:2"
 ],
 [
  "They envied Moses also in the camp, and Aaron the saint of the LORD .",
  "Psalms 106:16"
 ],
 [
  "He that followeth after righteousness and mercy findeth life, righteousness, and honour.",
  "Proverbs 21:21"
 ],
 [
  "To him which led his people through the wilderness: for his mercy endureth for ever.",
  "Psalms 136:16"
 ],
 [
  "LORD , make me to know mine end, and the measure of my days, what it is; that I may know how frail I am .",
  "Psalms 39:4"
 ],
 [
  "James, a servant of God and of the Lord Jesus Christ, to the twelve tribes which are scattered abroad, greeting.",
  "James 1:1"
 ],
 [
  "I rejoice at thy word, as one that findeth great spoil.",
  "Psalms 119:162"
 ],
 [
  "For great is thy mercy toward me: and thou hast delivered my soul from the lowest hell.",
  "Psalms 86:13"
 ],
 [
  "For the LORD loveth judgment, and forsaketh not his saints; they are preserved for ever: but the seed of the wicked shall be cut off.",
  "Psalms 37:28"
 ],
 [
  "Who changed the truth of God into a lie, and worshipped and served the creature more than the Creator, who is blessed for ever. Amen.",
  "Romans 1:25"
 ],
 [
  "In the way of righteousness is life; and in the pathway thereof there is no death.",
  "Proverbs 12:28"
 ],
 [
  "Ye that love the LORD , hate evil: he preserveth the souls of his saints; he delivereth them out of the hand of the wicked.",
  "Psalms 97:10"
 ],
 [
  "I will praise thee for ever, because thou hast done it: and I will wait on thy name; for it is good before thy saints.",
  "Psalms 52:9"
 ],
 [
  "Thou didst divide the sea by thy strength: thou brakest the heads of the dragons in the waters.",
  "Psalms 74:13"
 ],
 [
  "God hath spoken in his holiness; I will rejoice, I will divide Shechem, and mete out the valley of Succoth.",
  "Psalms 108:7"
 ],
 [
  "Then called I upon the name of the LORD ; O LORD , I beseech thee, deliver my soul.",
  "Psalms 116:4"
 ],
 [
  "The father of the righteous shall greatly rejoice: and he that begetteth a wise child shall have joy of him.",
  "Proverbs 23:24"
 ],
 [
  "For I say unto you, Ye shall not see me henceforth, till ye shall say, Blessed is he that cometh in the name of the Lord.",
  "Matthew 23:39"
 ],
 [
  "Thy righteousness is like the great mountains; thy judgments are a great deep: O LORD , thou preservest man and beast.",
  "Psalms 36:6"
 ],
 [
  "For my love they are my adversaries: but I give myself unto prayer.",
  "Psalms 109:4"
 ],
 [
  "And forgive us our debts, as we forgive our debtors.",
  "Matthew 6:12"
 ],
 [
  "The king’s heart is in the hand of the LORD , as the rivers of water: he turneth it whithersoever he will.",
  "Proverbs 21:1"
 ],
 [
  "The preparations of the heart in man, and the answer of the tongue, is from the LORD .",
  "Proverbs 16:1"
 ],
 [
  "He that walketh uprightly, and worketh righteousness, and speaketh the truth in his heart.",
  "Psalms 15:2"
 ],
 [
  "That thy trust may be in the LORD , I have made known to thee this day, even to thee.",
  "Proverbs 22:19"
 ],
 [
  "For in thee, O LORD , do I hope: thou wilt hear, O Lord my God.",
  "Psalms 38:15"
 ],
 [
  "Blessed be the LORD God of Israel from everlasting to everlasting: and let all the people say, Amen. Praise ye the LORD .",
  "Psalms 106:48"
 ],
 [
  "God shall bless us; and all the ends of the earth shall fear him.",
  "Psalms 67:7"
 ],
 [
  "Consume them in wrath, consume them , that they may not be: and let them know that God ruleth in Jacob unto the ends of the earth. Selah.",
  "Psalms 59:13"
 ],
 [
  "But lusted exceedingly in the wilderness, and tempted God in the desert.",
  "Psalms 106:14"
 ],
 [
  "Submitting yourselves one to another in the fear of God.",
  "Ephesians 5:21"
 ],
 [
  "That ye receive her in the Lord, as becometh saints, and that ye assist her in whatsoever business she hath need of you: for she hath been a succourer of many, and of myself also.",
  "Romans 16:2"
 ],
 [
  "For they that are such serve not our Lord Jesus Christ, but their own belly; and by good words and fair speeches deceive the hearts of the simple.",
  "Romans 16:18"
 ],
 [
  "Arise, O LORD , in thine anger, lift up thyself because of the rage of mine enemies: and awake for me to the judgment that thou hast commanded.",
  "Psalms 7:6"
 ],
 [
  "Also unto thee, O Lord, belongeth mercy: for thou renderest to every man according to his work.",
  "Psalms 62:12"
 ],
 [
  "Verily, verily, I say unto you, That ye shall weep and lament, but the world shall rejoice: and ye shall be sorrowful, but your sorrow shall be turned into joy.",
  "John 16:20"
 ],
 [
  "If thou faint in the day of adversity, thy strength is small.",
  "Proverbs 24:10"
 ],
 [
  "He was a burning and a shining light: and ye were willing for a season to rejoice in his light.",
  "John 5:35"
 ],
 [
  "Teach me thy way, O LORD ; I will walk in thy truth: unite my heart to fear thy name.",
  "Psalms 86:11"
 ],
 [
  "The LORD is merciful and gracious, slow to anger, and plenteous in mercy.",
  "Psalms 103:8"
 ],
 [
  "Then came she and worshipped him, saying, Lord, help me.",
  "Matthew 15:25"
 ],
 [
  "Then when Mary was come where Jesus was, and saw him, she fell down at his feet, saying unto him, Lord, if thou hadst been here, my brother had not died.",
  "John 11:32"
 ],
 [
  "And they say unto her, Woman, why weepest thou? She saith unto them, Because they have taken away my Lord, and I know not where they have laid him.",
  "John 20:13"
 ],
 [
  "The Lord shall laugh at him: for he seeth that his day is coming.",
  "Psalms 37:13"
 ],
 [
  "Riches profit not in the day of wrath: but righteousness delivereth from death.",
  "Proverbs 11:4"
 ],
 [
  "Because for the work of Christ he was nigh unto death, not regarding his life, to supply your lack of service toward me.",
  "Philippians 2:30"
 ],
 [
  "I will make thy name to be remembered in all generations: therefore shall the people praise thee for ever and ever.",
  "Psalms 45:17"
 ],
 [
  "If ye were of the world, the world would love his own: but because ye are not of the world, but I have chosen you out of the world, therefore the world hateth you.",
  "John 15:19"
 ],
 [
  "The LORD is the portion of mine inheritance and of my cup: thou maintainest my lot.",
  "Psalms 16:5"
 ],
 [
  "We know that God spake unto Moses: as for this fellow , we know not from whence he is.",
  "John 9:29"
 ],
 [
  "All the words of my mouth are in righteousness; there is nothing froward or perverse in them.",
  "Proverbs 8:8"
 ],
 [
  "Knowing that whatsoever good thing any man doeth, the same shall he receive of the Lord, whether he be bond or free.",
  "Ephesians 6:8"
 ],
 [
  "And if the house be worthy, let your peace come upon it: but if it be not worthy, let your peace return to you.",
  "Matthew 10:13"
 ],
 [
  "Even so then at this present time also there is a remnant according to the election of grace.",
  "Romans 11:5"
 ],
 [
  "Thou shalt arise, and have mercy upon Zion: for the time to favour her, yea, the set time, is come.",
  "Psalms 102:13"
 ],
 [
  "But what saith the answer of God unto him? I have reserved to myself seven thousand men, who have not bowed the knee to the image of Baal.",
  "Romans 11:4"
 ],
 [
  "Therefore his sisters sent unto him, saying, Lord, behold, he whom thou lovest is sick.",
  "John 11:3"
 ],
 [
  "Then Simon Peter answered him, Lord, to whom shall we go? thou hast the words of eternal life.",
  "John 6:68"
 ],
 [
  "I am the God of Abraham, and the God of Isaac, and the God of Jacob? God is not the God of the dead, but of the living.",
  "Matthew 22:32"
 ],
 [
  "Let not them that wait on thee, O Lord GOD of hosts, be ashamed for my sake: let not those that seek thee be confounded for my sake, O God of Israel.",
  "Psalms 69:6"
 ],
 [
  "And grieve not the holy Spirit of God, whereby ye are sealed unto the day of redemption.",
  "Ephesians 4:30"
 ],
 [
  "And again he saith, Rejoice, ye Gentiles, with his people.",
  "Romans 15:10"
 ],
 [
  "For the LORD heareth the poor, and despiseth not his prisoners.",
  "Psalms 69:33"
 ],
 [
  "The LORD looketh from heaven; he beholdeth all the sons of men.",
  "Psalms 33:13"
 ],
 [
  "The meek shall eat and be satisfied: they shall praise the LORD that seek him: your heart shall live for ever.",
  "Psalms 22:26"
 ],
 [
  "For the LORD most high is terrible; he is a great King over all the earth.",
  "Psalms 47:2"
 ],
 [
  "Bless the LORD , O my soul. O LORD my God, thou art very great; thou art clothed with honour and majesty.",
  "Psalms 104:1"
 ],
 [
  "O fear the LORD , ye his saints: for there is no want to them that fear him.",
  "Psalms 34:9"
 ],
 [
  "When I said, My foot slippeth; thy mercy, O LORD , held me up.",
  "Psalms 94:18"
 ],
 [
  "God be merciful unto us, and bless us; and cause his face to shine upon us; Selah.",
  "Psalms 67:1"
 ],
 [
  "And if Christ be in you, the body is dead because of sin; but the Spirit is life because of righteousness.",
  "Romans 8:10"
 ],
 [
  "Thou puttest away all the wicked of the earth like dross: therefore I love thy testimonies.",
  "Psalms 119:119"
 ],
 [
  "The LORD is righteous in all his ways, and holy in all his works.",
  "Psalms 145:17"
 ],
 [
  "Death and life are in the power of the tongue: and they that love it shall eat the fruit thereof.",
  "Proverbs 18:21"
 ],
 [
  "The righteous shall see it , and rejoice: and all iniquity shall stop her mouth.",
  "Psalms 107:42"
 ],
 [
  "Do we then make void the law through faith? God forbid: yea, we establish the law.",
  "Romans 3:31"
 ],
 [
  "Remember, O LORD , the children of Edom in the day of Jerusalem; who said, Rase it , rase it, even to the foundation thereof.",
  "Psalms 137:7"
 ],
 [
  "The LORD also thundered in the heavens, and the Highest gave his voice; hail stones and coals of fire.",
  "Psalms 18:13"
 ],
 [
  "For such as be blessed of him shall inherit the earth; and they that be cursed of him shall be cut off.",
  "Psalms 37:22"
 ],
 [
  "Where is boasting then? It is excluded. By what law? of works? Nay: but by the law of faith.",
  "Romans 3:27"
 ],
 [
  "Let Israel hope in the LORD : for with the LORD there is mercy, and with him is plenteous redemption.",
  "Psalms 130:7"
 ],
 [
  "And he saith unto them, Why are ye fearful, O ye of little faith? Then he arose, and rebuked the winds and the sea; and there was a great calm.",
  "Matthew 8:26"
 ],
 [
  "Jesus said unto him, It is written again, Thou shalt not tempt the Lord thy God.",
  "Matthew 4:7"
 ],
 [
  "This is my commandment, That ye love one another, as I have loved you.",
  "John 15:12"
 ],
 [
  "Blessed art thou, O LORD : teach me thy statutes.",
  "Psalms 119:12"
 ],
 [
  "So shall I have wherewith to answer him that reproacheth me: for I trust in thy word.",
  "Psalms 119:42"
 ],
 [
  "And they have rewarded me evil for good, and hatred for my love.",
  "Psalms 109:5"
 ],
 [
  "I sent him therefore the more carefully, that, when ye see him again, ye may rejoice, and that I may be the less sorrowful.",
  "Philippians 2:28"
 ],
 [
  "He trusted in God; let him deliver him now, if he will have him: for he said, I am the Son of God.",
  "Matthew 27:43"
 ],
 [
  "For God is my record, how greatly I long after you all in the bowels of Jesus Christ.",
  "Philippians 1:8"
 ],
 [
  "Turn us again, O God, and cause thy face to shine; and we shall be saved.",
  "Psalms 80:3"
 ],
 [
  "And, ye fathers, provoke not your children to wrath: but bring them up in the nurture and admonition of the Lord.",
  "Ephesians 6:4"
 ],
 [
  "Vow, and pay unto the LORD your God: let all that be round about him bring presents unto him that ought to be feared.",
  "Psalms 76:11"
 ],
 [
  "Glorious things are spoken of thee, O city of God. Selah.",
  "Psalms 87:3"
 ],
 [
  "Why art thou cast down, O my soul? and why art thou disquieted in me? hope thou in God: for I shall yet praise him for the help of his countenance.",
  "Psalms 42:5"
 ],
 [
  "So shall the knowledge of wisdom be unto thy soul: when thou hast found it , then there shall be a reward, and thy expectation shall not be cut off.",
  "Proverbs 24:14"
 ],
 [
  "I will freely sacrifice unto thee: I will praise thy name, O LORD ; for it is good.",
  "Psalms 54:6"
 ],
 [
  "Remember them which have the rule over you, who have spoken unto you the word of God: whose faith follow, considering the end of their conversation.",
  "Hebrews 13:7"
 ],
 [
  "But forasmuch as he had not to pay, his lord commanded him to be sold, and his wife, and children, and all that he had, and payment to be made.",
  "Matthew 18:25"
 ],
 [
  "Salute one another with an holy kiss. The churches of Christ salute you.",
  "Romans 16:16"
 ],
 [
  "The LORD shall preserve thee from all evil: he shall preserve thy soul.",
  "Psalms 121:7"
 ],
 [
  "For it is God which worketh in you both to will and to do of his good pleasure.",
  "Philippians 2:13"
 ],
 [
  "Restore unto me the joy of thy salvation; and uphold me with thy free spirit.",
  "Psalms 51:12"
 ],
 [
  "Now we know that God heareth not sinners: but if any man be a worshipper of God, and doeth his will, him he heareth.",
  "John 9:31"
 ],
 [
  "These words spake his parents, because they feared the Jews: for the Jews had agreed already, that if any man did confess that he was Christ, he should be put out of the synagogue.",
  "John 9:22"
 ],
 [
  "And the heavens shall declare his righteousness: for God is judge himself. Selah.",
  "Psalms 50:6"
 ],
 [
  "Salute Rufus chosen in the Lord, and his mother and mine.",
  "Romans 16:13"
 ],
 [
  "I will offer to thee the sacrifice of thanksgiving, and will call upon the name of the LORD .",
  "Psalms 116:17"
 ],
 [
  "Behold therefore the goodness and severity of God: on them which fell, severity; but toward thee, goodness, if thou continue in his goodness: otherwise thou also shalt be cut off.",
  "Romans 11:22"
 ],
 [
  "The heavens declare his righteousness, and all the people see his glory.",
  "Psalms 97:6"
 ],
 [
  "For the LORD is great, and greatly to be praised: he is to be feared above all gods.",
  "Psalms 96:4"
 ],
 [
  "Blessed are the pure in heart: for they shall see God.",
  "Matthew 5:8"
 ],
 [
  "Yea, the LORD shall give that which is good; and our land shall yield her increase.",
  "Psalms 85:12"
 ],
 [
  "As for God, his way is perfect: the word of the LORD is tried: he is a buckler to all those that trust in him.",
  "Psalms 18:30"
 ],
 [
  "By him therefore let us offer the sacrifice of praise to God continually, that is, the fruit of our lips giving thanks to his name.",
  "Hebrews 13:15"
 ],
 [
  "For the LORD hath chosen Jacob unto himself, and Israel for his peculiar treasure.",
  "Psalms 135:4"
 ],
 [
  "Let us therefore come boldly unto the throne of grace, that we may obtain mercy, and find grace to help in time of need.",
  "Hebrews 4:16"
 ],
 [
  "God looked down from heaven upon the children of men, to see if there were any that did understand, that did seek God.",
  "Psalms 53:2"
 ],
 [
  "O give thanks unto the God of gods: for his mercy endureth for ever.",
  "Psalms 136:2"
 ],
 [
  "My lips shall greatly rejoice when I sing unto thee; and my soul, which thou hast redeemed.",
  "Psalms 71:23"
 ],
 [
  "Thou art my King, O God: command deliverances for Jacob.",
  "Psalms 44:4"
 ],
 [
  "Who art thou that judgest another man’s servant? to his own master he standeth or falleth. Yea, he shall be holden up: for God is able to make him stand.",
  "Romans 14:4"
 ],
 [
  "And Jesus, which is called Justus, who are of the circumcision. These only are my fellowworkers unto the kingdom of God, which have been a comfort unto me.",
  "Colossians 4:11"
 ],
 [
  "We are of God: he that knoweth God heareth us; he that is not of God heareth not us. Hereby know we the spirit of truth, and the spirit of error.",
  "1 John 4:6"
 ],
 [
  "But I am poor and needy: make haste unto me, O God: thou art my help and my deliverer; O LORD , make no tarrying.",
  "Psalms 70:5"
 ],
 [
  "This is he that came by water and blood, even Jesus Christ; not by water only, but by water and blood. And it is the Spirit that beareth witness, because the Spirit is truth.",
  "1 John 5:6"
 ],
 [
  "For unto us was the gospel preached, as well as unto them: but the word preached did not profit them, not being mixed with faith in them that heard it .",
  "Hebrews 4:2"
 ],
 [
  "Judge me, O LORD my God, according to thy righteousness; and let them not rejoice over me.",
  "Psalms 35:24"
 ],
 [
  "But the LORD shall endure for ever: he hath prepared his throne for judgment.",
  "Psalms 9:7"
 ],
 [
  "But let the righteous be glad; let them rejoice before God: yea, let them exceedingly rejoice.",
  "Psalms 68:3"
 ],
 [
  "The thoughts of the wicked are an abomination to the LORD : but the words of the pure are pleasant words.",
  "Proverbs 15:26"
 ],
 [
  "But let all those that put their trust in thee rejoice: let them ever shout for joy, because thou defendest them: let them also that love thy name be joyful in thee.",
  "Psalms 5:11"
 ],
 [
  "Praise ye the LORD . Praise, O ye servants of the LORD , praise the name of the LORD .",
  "Psalms 113:1"
 ],
 [
  "For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord.",
  "Romans 6:23"
 ],
 [
  "As the mountains are round about Jerusalem, so the LORD is round about his people from henceforth even for ever.",
  "Psalms 125:2"
 ],
 [
  "Now the just shall live by faith: but if any man draw back, my soul shall have no pleasure in him.",
  "Hebrews 10:38"
 ],
 [
  "They prevented me in the day of my calamity: but the LORD was my stay.",
  "Psalms 18:18"
 ],
 [
  "Oh let the wickedness of the wicked come to an end; but establish the just: for the righteous God trieth the hearts and reins.",
  "Psalms 7:9"
 ],
 [
  "Riches and honour are with me; yea , durable riches and righteousness.",
  "Proverbs 8:18"
 ],
 [
  "The righteousness of the upright shall deliver them: but transgressors shall be taken in their own naughtiness.",
  "Proverbs 11:6"
 ],
 [
  "But that ye may know that the Son of man hath power on earth to forgive sins, (then saith he to the sick of the palsy,) Arise, take up thy bed, and go unto thine house.",
  "Matthew 9:6"
 ],
 [
  "Hitherto have ye asked nothing in my name: ask, and ye shall receive, that your joy may be full.",
  "John 16:24"
 ],
 [
  "Let thy mercies come also unto me, O LORD , even thy salvation, according to thy word.",
  "Psalms 119:41"
 ],
 [
  "I wisdom dwell with prudence, and find out knowledge of witty inventions.",
  "Proverbs 8:12"
 ],
 [
  "Surely the wrath of man shall praise thee: the remainder of wrath shalt thou restrain.",
  "Psalms 76:10"
 ],
 [
  "A father of the fatherless, and a judge of the widows, is God in his holy habitation.",
  "Psalms 68:5"
 ],
 [
  "For we are the circumcision, which worship God in the spirit, and rejoice in Christ Jesus, and have no confidence in the flesh.",
  "Philippians 3:3"
 ],
 [
  "My soul hath long dwelt with him that hateth peace.",
  "Psalms 120:6"
 ],
 [
  "But know that the LORD hath set apart him that is godly for himself: the LORD will hear when I call unto him.",
  "Psalms 4:3"
 ],
 [
  "Herein is love, not that we loved God, but that he loved us, and sent his Son to be the propitiation for our sins.",
  "1 John 4:10"
 ],
 [
  "Draw nigh to God, and he will draw nigh to you. Cleanse your hands, ye sinners; and purify your hearts, ye double minded.",
  "James 4:8"
 ],
 [
  "When the righteous are in authority, the people rejoice: but when the wicked beareth rule, the people mourn.",
  "Proverbs 29:2"
 ],
 [
  "I cried with my whole heart; hear me, O LORD : I will keep thy statutes.",
  "Psalms 119:145"
 ],
 [
  "Now therefore hearken unto me, O ye children: for blessed are they that keep my ways.",
  "Proverbs 8:32"
 ],
 [
  "Pray for the peace of Jerusalem: they shall prosper that love thee.",
  "Psalms 122:6"
 ],
 [
  "O keep my soul, and deliver me: let me not be ashamed; for I put my trust in thee.",
  "Psalms 25:20"
 ],
 [
  "A good man obtaineth favour of the LORD : but a man of wicked devices will he condemn.",
  "Proverbs 12:2"
 ],
 [
  "For thou art great, and doest wondrous things: thou art God alone.",
  "Psalms 86:10"
 ],
 [
  "I will take the cup of salvation, and call upon the name of the LORD .",
  "Psalms 116:13"
 ],
 [
  "God standeth in the congregation of the mighty; he judgeth among the gods.",
  "Psalms 82:1"
 ],
 [
  "That in the ages to come he might shew the exceeding riches of his grace in his kindness toward us through Christ Jesus.",
  "Ephesians 2:7"
 ],
 [
  "When my father and my mother forsake me, then the LORD will take me up.",
  "Psalms 27:10"
 ],
 [
  "Commit thy works unto the LORD , and thy thoughts shall be established.",
  "Proverbs 16:3"
 ],
 [
  "O Lord, open thou my lips; and my mouth shall shew forth thy praise.",
  "Psalms 51:15"
 ],
 [
  "The LORD taketh my part with them that help me: therefore shall I see my desire upon them that hate me.",
  "Psalms 118:7"
 ],
 [
  "The eyes of the LORD are upon the righteous, and his ears are open unto their cry.",
  "Psalms 34:15"
 ],
 [
  "Now to him that worketh is the reward not reckoned of grace, but of debt.",
  "Romans 4:4"
 ],
 [
  "Him therefore I hope to send presently, so soon as I shall see how it will go with me.",
  "Philippians 2:23"
 ],
 [
  "I cried to thee, O LORD ; and unto the LORD I made supplication.",
  "Psalms 30:8"
 ],
 [
  "For the LORD is a great God, and a great King above all gods.",
  "Psalms 95:3"
 ],
 [
  "Pilate saith unto him, What is truth? And when he had said this, he went out again unto the Jews, and saith unto them, I find in him no fault at all .",
  "John 18:38"
 ],
 [
  "He that loveth not knoweth not God; for God is love.",
  "1 John 4:8"
 ],
 [
  "No man can serve two masters: for either he will hate the one, and love the other; or else he will hold to the one, and despise the other. Ye cannot serve God and mammon.",
  "Matthew 6:24"
 ],
 [
  "Deliver me, O my God, out of the hand of the wicked, out of the hand of the unrighteous and cruel man.",
  "Psalms 71:4"
 ],
 [
  "When the LORD turned again the captivity of Zion, we were like them that dream.",
  "Psalms 126:1"
 ],
 [
  "The young lions roar after their prey, and seek their meat from God.",
  "Psalms 104:21"
 ],
 [
  "In the transgression of an evil man there is a snare: but the righteous doth sing and rejoice.",
  "Proverbs 29:6"
 ],
 [
  "Let the people praise thee, O God; let all the people praise thee.",
  "Psalms 67:5"
 ],
 [
  "And said, This fellow said, I am able to destroy the temple of God, and to build it in three days.",
  "Matthew 26:61"
 ],
 [
  "O LORD my God, I cried unto thee, and thou hast healed me.",
  "Psalms 30:2"
 ],
 [
  "Even so have these also now not believed, that through your mercy they also may obtain mercy.",
  "Romans 11:31"
 ],
 [
  "For thou wilt light my candle: the LORD my God will enlighten my darkness.",
  "Psalms 18:28"
 ],
 [
  "Save, LORD : let the king hear us when we call.",
  "Psalms 20:9"
 ],
 [
  "Let not him that eateth despise him that eateth not; and let not him which eateth not judge him that eateth: for God hath received him.",
  "Romans 14:3"
 ],
 [
  "Then shalt thou understand righteousness, and judgment, and equity; yea , every good path.",
  "Proverbs 2:9"
 ],
 [
  "Who shall lay any thing to the charge of God’s elect? It is God that justifieth.",
  "Romans 8:33"
 ],
 [
  "But the other of love, knowing that I am set for the defence of the gospel.",
  "Philippians 1:17"
 ],
 [
  "And was there until the death of Herod: that it might be fulfilled which was spoken of the Lord by the prophet, saying, Out of Egypt have I called my son.",
  "Matthew 2:15"
 ],
 [
  "Thou hast given a banner to them that fear thee, that it may be displayed because of the truth. Selah.",
  "Psalms 60:4"
 ],
 [
  "Return unto thy rest, O my soul; for the LORD hath dealt bountifully with thee.",
  "Psalms 116:7"
 ],
 [
  "By faith they passed through the Red sea as by dry land : which the Egyptians assaying to do were drowned.",
  "Hebrews 11:29"
 ],
 [
  "Let them be as chaff before the wind: and let the angel of the LORD chase them .",
  "Psalms 35:5"
 ],
 [
  "Shew us thy mercy, O LORD , and grant us thy salvation.",
  "Psalms 85:7"
 ],
 [
  "Blessed be the LORD , who hath not given us as a prey to their teeth.",
  "Psalms 124:6"
 ],
 [
  "How amiable are thy tabernacles, O LORD of hosts!",
  "Psalms 84:1"
 ],
 [
  "The poor and the deceitful man meet together: the LORD lighteneth both their eyes.",
  "Proverbs 29:13"
 ],
 [
  "The Son of man came eating and drinking, and they say, Behold a man gluttonous, and a winebibber, a friend of publicans and sinners. But wisdom is justified of her children.",
  "Matthew 11:19"
 ],
 [
  "For thou, Lord, art good, and ready to forgive; and plenteous in mercy unto all them that call upon thee.",
  "Psalms 86:5"
 ],
 [
  "He that saith, I know him, and keepeth not his commandments, is a liar, and the truth is not in him.",
  "1 John 2:4"
 ],
 [
  "He delighteth not in the strength of the horse: he taketh not pleasure in the legs of a man.",
  "Psalms 147:10"
 ],
 [
  "Plead my cause , O LORD , with them that strive with me: fight against them that fight against me.",
  "Psalms 35:1"
 ],
 [
  "Blessed are the undefiled in the way, who walk in the law of the LORD .",
  "Psalms 119:1"
 ],
 [
  "Make you perfect in every good work to do his will, working in you that which is wellpleasing in his sight, through Jesus Christ; to whom be glory for ever and ever. Amen.",
  "Hebrews 13:21"
 ],
 [
  "The fear of the LORD is a fountain of life, to depart from the snares of death.",
  "Proverbs 14:27"
 ],
 [
  "Saying, What think ye of Christ? whose son is he? They say unto him, The Son of David.",
  "Matthew 22:42"
 ],
 [
  "Let them exalt him also in the congregation of the people, and praise him in the assembly of the elders.",
  "Psalms 107:32"
 ],
 [
  "For thou art not a God that hath pleasure in wickedness: neither shall evil dwell with thee.",
  "Psalms 5:4"
 ],
 [
  "Love not the world, neither the things that are in the world. If any man love the world, the love of the Father is not in him.",
  "1 John 2:15"
 ],
 [
  "Every word of God is pure: he is a shield unto them that put their trust in him.",
  "Proverbs 30:5"
 ],
 [
  "And he confessed, and denied not; but confessed, I am not the Christ.",
  "John 1:20"
 ],
 [
  "Oh that the salvation of Israel were come out of Zion! when the LORD bringeth back the captivity of his people, Jacob shall rejoice, and Israel shall be glad.",
  "Psalms 14:7"
 ],
 [
  "For the oppression of the poor, for the sighing of the needy, now will I arise, saith the LORD ; I will set him in safety from him that puffeth at him.",
  "Psalms 12:5"
 ],
 [
  "For I say unto you, That except your righteousness shall exceed the righteousness of the scribes and Pharisees, ye shall in no case enter into the kingdom of heaven.",
  "Matthew 5:20"
 ],
 [
  "Mark the perfect man , and behold the upright: for the end of that man is peace.",
  "Psalms 37:37"
 ],
 [
  "In whom we have boldness and access with confidence by the faith of him.",
  "Ephesians 3:12"
 ],
 [
  "If I then, your Lord and Master, have washed your feet; ye also ought to wash one another’s feet.",
  "John 13:14"
 ],
 [
  "The LORD knoweth the thoughts of man, that they are vanity.",
  "Psalms 94:11"
 ],
 [
  "He shall cover thee with his feathers, and under his wings shalt thou trust: his truth shall be thy shield and buckler.",
  "Psalms 91:4"
 ],
 [
  "And he shall bring forth thy righteousness as the light, and thy judgment as the noonday.",
  "Psalms 37:6"
 ],
 [
  "The LORD doth build up Jerusalem: he gathereth together the outcasts of Israel.",
  "Psalms 147:2"
 ],
 [
  "He also that had received two talents came and said, Lord, thou deliveredst unto me two talents: behold, I have gained two other talents beside them.",
  "Matthew 25:22"
 ],
 [
  "I cried unto the LORD with my voice, and he heard me out of his holy hill. Selah.",
  "Psalms 3:4"
 ],
 [
  "Through faith we understand that the worlds were framed by the word of God, so that things which are seen were not made of things which do appear.",
  "Hebrews 11:3"
 ],
 [
  "If this man were not of God, he could do nothing.",
  "John 9:33"
 ],
 [
  "Every day will I bless thee; and I will praise thy name for ever and ever.",
  "Psalms 145:2"
 ],
 [
  "Though he fall, he shall not be utterly cast down: for the LORD upholdeth him with his hand.",
  "Psalms 37:24"
 ],
 [
  "The waters saw thee, O God, the waters saw thee; they were afraid: the depths also were troubled.",
  "Psalms 77:16"
 ],
 [
  "Divers weights are an abomination unto the LORD ; and a false balance is not good.",
  "Proverbs 20:23"
 ],
 [
  "Blessed is the man to whom the Lord will not impute sin.",
  "Romans 4:8"
 ],
 [
  "For the bread of God is he which cometh down from heaven, and giveth life unto the world.",
  "John 6:33"
 ],
 [
  "He first findeth his own brother Simon, and saith unto him, We have found the Messias, which is, being interpreted, the Christ.",
  "John 1:41"
 ],
 [
  "He that sitteth in the heavens shall laugh: the Lord shall have them in derision.",
  "Psalms 2:4"
 ],
 [
  "Beloved, if our heart condemn us not, then have we confidence toward God.",
  "1 John 3:21"
 ],
 [
  "Lying lips are abomination to the LORD : but they that deal truly are his delight.",
  "Proverbs 12:22"
 ],
 [
  "For the husband is the head of the wife, even as Christ is the head of the church: and he is the saviour of the body.",
  "Ephesians 5:23"
 ],
 [
  "God is in the midst of her; she shall not be moved: God shall help her, and that right early.",
  "Psalms 46:5"
 ],
 [
  "The wicked is driven away in his wickedness: but the righteous hath hope in his death.",
  "Proverbs 14:32"
 ],
 [
  "The LORD of hosts is with us; the God of Jacob is our refuge. Selah.",
  "Psalms 46:11"
 ],
 [
  "Concerning zeal, persecuting the church; touching the righteousness which is in the law, blameless.",
  "Philippians 3:6"
 ],
 [
  "To God only wise, be glory through Jesus Christ for ever. Amen.",
  "Romans 16:27"
 ],
 [
  "But we will bless the LORD from this time forth and for evermore. Praise the LORD .",
  "Psalms 115:18"
 ],
 [
  "There is no fear in love; but perfect love casteth out fear: because fear hath torment. He that feareth is not made perfect in love.",
  "1 John 4:18"
 ],
 [
  "The LORD hath chastened me sore: but he hath not given me over unto death.",
  "Psalms 118:18"
 ],
 [
  "For God will save Zion, and will build the cities of Judah: that they may dwell there, and have it in possession.",
  "Psalms 69:35"
 ],
 [
  "Saying, God hath forsaken him: persecute and take him; for there is none to deliver him .",
  "Psalms 71:11"
 ],
 [
  "He restoreth my soul: he leadeth me in the paths of righteousness for his name’s sake.",
  "Psalms 23:3"
 ],
 [
  "Have mercy upon us, O LORD , have mercy upon us: for we are exceedingly filled with contempt.",
  "Psalms 123:3"
 ],
 [
  "If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness.",
  "1 John 1:9"
 ],
 [
  "Serve the LORD with fear, and rejoice with trembling.",
  "Psalms 2:11"
 ],
 [
  "Better is little with the fear of the LORD than great treasure and trouble therewith.",
  "Proverbs 15:16"
 ],
 [
  "By faith Moses, when he was born, was hid three months of his parents, because they saw he was a proper child; and they were not afraid of the king’s commandment.",
  "Hebrews 11:23"
 ],
 [
  "Sanctify them through thy truth: thy word is truth.",
  "John 17:17"
 ],
 [
  "Now unto God and our Father be glory for ever and ever. Amen.",
  "Philippians 4:20"
 ],
 [
  "Unto thee will I cry, O LORD my rock; be not silent to me: lest, if thou be silent to me, I become like them that go down into the pit.",
  "Psalms 28:1"
 ],
 [
  "O love the LORD , all ye his saints: for the LORD preserveth the faithful, and plentifully rewardeth the proud doer.",
  "Psalms 31:23"
 ],
 [
  "And the world passeth away, and the lust thereof: but he that doeth the will of God abideth for ever.",
  "1 John 2:17"
 ],
 [
  "Let thy priests be clothed with righteousness; and let thy saints shout for joy.",
  "Psalms 132:9"
 ],
 [
  "For they loved the praise of men more than the praise of God.",
  "John 12:43"
 ],
 [
  "Praise ye the LORD . Praise the LORD , O my soul.",
  "Psalms 146:1"
 ],
 [
  "For this shall every one that is godly pray unto thee in a time when thou mayest be found: surely in the floods of great waters they shall not come nigh unto him.",
  "Psalms 32:6"
 ],
 [
  "Saying, I will declare thy name unto my brethren, in the midst of the church will I sing praise unto thee.",
  "Hebrews 2:12"
 ],
 [
  "Knowing this , that the trying of your faith worketh patience.",
  "James 1:3"
 ],
 [
  "But he whose descent is not counted from them received tithes of Abraham, and blessed him that had the promises.",
  "Hebrews 7:6"
 ],
 [
  "Labour not for the meat which perisheth, but for that meat which endureth unto everlasting life, which the Son of man shall give unto you: for him hath God the Father sealed.",
  "John 6:27"
 ],
 [
  "Epaphras, who is one of you, a servant of Christ, saluteth you, always labouring fervently for you in prayers, that ye may stand perfect and complete in all the will of God.",
  "Colossians 4:12"
 ],
 [
  "He layeth up sound wisdom for the righteous: he is a buckler to them that walk uprightly.",
  "Proverbs 2:7"
 ],
 [
  "Let your moderation be known unto all men. The Lord is at hand.",
  "Philippians 4:5"
 ],
 [
  "Arise, O God, plead thine own cause: remember how the foolish man reproacheth thee daily.",
  "Psalms 74:22"
 ],
 [
  "Reprove not a scorner, lest he hate thee: rebuke a wise man, and he will love thee.",
  "Proverbs 9:8"
 ],
 [
  "Put them in fear, O LORD : that the nations may know themselves to be but men. Selah.",
  "Psalms 9:20"
 ],
 [
  "By faith Abraham, when he was called to go out into a place which he should after receive for an inheritance, obeyed; and he went out, not knowing whither he went.",
  "Hebrews 11:8"
 ],
 [
  "O LORD of hosts, blessed is the man that trusteth in thee.",
  "Psalms 84:12"
 ],
 [
  "As righteousness tendeth to life: so he that pursueth evil pursueth it to his own death.",
  "Proverbs 11:19"
 ],
 [
  "Jesus answered and said unto him, Verily, verily, I say unto thee, Except a man be born again, he cannot see the kingdom of God.",
  "John 3:3"
 ],
 [
  "In God is my salvation and my glory: the rock of my strength, and my refuge, is in God.",
  "Psalms 62:7"
 ],
 [
  "Justice and judgment are the habitation of thy throne: mercy and truth shall go before thy face.",
  "Psalms 89:14"
 ],
 [
  "But my faithfulness and my mercy shall be with him: and in my name shall his horn be exalted.",
  "Psalms 89:24"
 ],
 [
  "For this is the message that ye heard from the beginning, that we should love one another.",
  "1 John 3:11"
 ],
 [
  "Great deliverance giveth he to his king; and sheweth mercy to his anointed, to David, and to his seed for evermore.",
  "Psalms 18:50"
 ],
 [
  "He that hath a bountiful eye shall be blessed; for he giveth of his bread to the poor.",
  "Proverbs 22:9"
 ],
 [
  "Arise, O LORD ; let not man prevail: let the heathen be judged in thy sight.",
  "Psalms 9:19"
 ],
 [
  "When the people are gathered together, and the kingdoms, to serve the LORD .",
  "Psalms 102:22"
 ],
 [
  "Then they cried unto the LORD in their trouble, and he delivered them out of their distresses.",
  "Psalms 107:6"
 ],
 [
  "That your rejoicing may be more abundant in Jesus Christ for me by my coming to you again.",
  "Philippians 1:26"
 ],
 [
  "Preserve my soul; for I am holy: O thou my God, save thy servant that trusteth in thee.",
  "Psalms 86:2"
 ],
 [
  "Blessed is the people that know the joyful sound: they shall walk, O LORD , in the light of thy countenance.",
  "Psalms 89:15"
 ],
 [
  "Bless the LORD , ye his angels, that excel in strength, that do his commandments, hearkening unto the voice of his word.",
  "Psalms 103:20"
 ],
 [
  "Hear, O LORD , when I cry with my voice: have mercy also upon me, and answer me.",
  "Psalms 27:7"
 ],
 [
  "Where no oxen are , the crib is clean: but much increase is by the strength of the ox.",
  "Proverbs 14:4"
 ],
 [
  "When thou saidst , Seek ye my face; my heart said unto thee, Thy face, LORD , will I seek.",
  "Psalms 27:8"
 ],
 [
  "Praise ye the LORD . Sing unto the LORD a new song, and his praise in the congregation of saints.",
  "Psalms 149:1"
 ],
 [
  "With a strong hand, and with a stretched out arm: for his mercy endureth for ever.",
  "Psalms 136:12"
 ],
 [
  "In thy name shall they rejoice all the day: and in thy righteousness shall they be exalted.",
  "Psalms 89:16"
 ],
 [
  "The salutation by the hand of me Paul. Remember my bonds. Grace be with you. Amen.",
  "Colossians 4:18"
 ],
 [
  "Let mount Zion rejoice, let the daughters of Judah be glad, because of thy judgments.",
  "Psalms 48:11"
 ],
 [
  "Hast thou faith? have it to thyself before God. Happy is he that condemneth not himself in that thing which he alloweth.",
  "Romans 14:22"
 ],
 [
  "Consider how I love thy precepts: quicken me, O LORD , according to thy lovingkindness.",
  "Psalms 119:159"
 ],
 [
  "Set a watch, O LORD , before my mouth; keep the door of my lips.",
  "Psalms 141:3"
 ],
 [
  "Trust in the LORD with all thine heart; and lean not unto thine own understanding.",
  "Proverbs 3:5"
 ],
 [
  "The righteousness of thy testimonies is everlasting: give me understanding, and I shall live.",
  "Psalms 119:144"
 ],
 [
  "Verily, verily, I say unto you, The servant is not greater than his lord; neither he that is sent greater than he that sent him.",
  "John 13:16"
 ],
 [
  "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
  "Psalms 34:18"
 ],
 [
  "That I may come unto you with joy by the will of God, and may with you be refreshed.",
  "Romans 15:32"
 ],
 [
  "And if any man say ought unto you, ye shall say, The Lord hath need of them; and straightway he will send them.",
  "Matthew 21:3"
 ],
 [
  "Let the heavens rejoice, and let the earth be glad; let the sea roar, and the fulness thereof.",
  "Psalms 96:11"
 ],
 [
  "We will rejoice in thy salvation, and in the name of our God we will set up our banners: the LORD fulfil all thy petitions.",
  "Psalms 20:5"
 ],
 [
  "Let not them that are mine enemies wrongfully rejoice over me: neither let them wink with the eye that hate me without a cause.",
  "Psalms 35:19"
 ],
 [
  "Sing forth the honour of his name: make his praise glorious.",
  "Psalms 66:2"
 ],
 [
  "For that ye ought to say, If the Lord will, we shall live, and do this, or that.",
  "James 4:15"
 ],
 [
  "Lord, they have killed thy prophets, and digged down thine altars; and I am left alone, and they seek my life.",
  "Romans 11:3"
 ],
 [
  "And that every tongue should confess that Jesus Christ is Lord, to the glory of God the Father.",
  "Philippians 2:11"
 ],
 [
  "It is a fearful thing to fall into the hands of the living God.",
  "Hebrews 10:31"
 ],
 [
  "Their sorrows shall be multiplied that hasten after another god: their drink offerings of blood will I not offer, nor take up their names into my lips.",
  "Psalms 16:4"
 ],
 [
  "Be merciful unto me, O God, be merciful unto me: for my soul trusteth in thee: yea, in the shadow of thy wings will I make my refuge, until these calamities be overpast.",
  "Psalms 57:1"
 ],
 [
  "Only by pride cometh contention: but with the well advised is wisdom.",
  "Proverbs 13:10"
 ],
 [
  "To all that be in Rome, beloved of God, called to be saints: Grace to you and peace from God our Father, and the Lord Jesus Christ.",
  "Romans 1:7"
 ],
 [
  "And I saw, and bare record that this is the Son of God.",
  "John 1:34"
 ],
 [
  "And all men shall fear, and shall declare the work of God; for they shall wisely consider of his doing.",
  "Psalms 64:9"
 ],
 [
  "It is better to trust in the LORD than to put confidence in man.",
  "Psalms 118:8"
 ],
 [
  "O satisfy us early with thy mercy; that we may rejoice and be glad all our days.",
  "Psalms 90:14"
 ],
 [
  "Yet they say, The LORD shall not see, neither shall the God of Jacob regard it .",
  "Psalms 94:7"
 ],
 [
  "Sing unto God, sing praises to his name: extol him that rideth upon the heavens by his name Jah , and rejoice before him.",
  "Psalms 68:4"
 ],
 [
  "But thou, O God, shalt bring them down into the pit of destruction: bloody and deceitful men shall not live out half their days; but I will trust in thee.",
  "Psalms 55:23"
 ],
 [
  "He shall cry unto me, Thou art my father, my God, and the rock of my salvation.",
  "Psalms 89:26"
 ],
 [
  "And saying, Thou that destroyest the temple, and buildest it in three days, save thyself. If thou be the Son of God, come down from the cross.",
  "Matthew 27:40"
 ],
 [
  "And take not the word of truth utterly out of my mouth; for I have hoped in thy judgments.",
  "Psalms 119:43"
 ],
 [
  "Lo, this is the man that made not God his strength; but trusted in the abundance of his riches, and strengthened himself in his wickedness.",
  "Psalms 52:7"
 ],
 [
  "Wisdom resteth in the heart of him that hath understanding: but that which is in the midst of fools is made known.",
  "Proverbs 14:33"
 ],
 [
  "But blessed are your eyes, for they see: and your ears, for they hear.",
  "Matthew 13:16"
 ],
 [
  "He that despiseth his neighbour sinneth: but he that hath mercy on the poor, happy is he.",
  "Proverbs 14:21"
 ],
 [
  "Create in me a clean heart, O God; and renew a right spirit within me.",
  "Psalms 51:10"
 ],
 [
  "For thou hast made him most blessed for ever: thou hast made him exceeding glad with thy countenance.",
  "Psalms 21:6"
 ],
 [
  "Teach me thy way, O LORD , and lead me in a plain path, because of mine enemies.",
  "Psalms 27:11"
 ],
 [
  "O LORD our Lord, how excellent is thy name in all the earth!",
  "Psalms 8:9"
 ],
 [
  "The LORD said unto my Lord, Sit thou at my right hand, until I make thine enemies thy footstool.",
  "Psalms 110:1"
 ],
 [
  "And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.",
  "John 1:14"
 ],
 [
  "They compassed me about; yea, they compassed me about: but in the name of the LORD I will destroy them.",
  "Psalms 118:11"
 ],
 [
  "And hereby we know that we are of the truth, and shall assure our hearts before him.",
  "1 John 3:19"
 ],
 [
  "They shall abundantly utter the memory of thy great goodness, and shall sing of thy righteousness.",
  "Psalms 145:7"
 ],
 [
  "Speak not in the ears of a fool: for he will despise the wisdom of thy words.",
  "Proverbs 23:9"
 ],
 [
  "Bow down thine ear, O LORD , hear me: for I am poor and needy.",
  "Psalms 86:1"
 ],
 [
  "Likewise greet the church that is in their house. Salute my wellbeloved Epaenetus, who is the firstfruits of Achaia unto Christ.",
  "Romans 16:5"
 ],
 [
  "The LORD rewarded me according to my righteousness; according to the cleanness of my hands hath he recompensed me.",
  "Psalms 18:20"
 ],
 [
  "And we know that we are of God, and the whole world lieth in wickedness.",
  "1 John 5:19"
 ],
 [
  "My goodness, and my fortress; my high tower, and my deliverer; my shield, and he in whom I trust; who subdueth my people under me.",
  "Psalms 144:2"
 ],
 [
  "Save me, O God, by thy name, and judge me by thy strength.",
  "Psalms 54:1"
 ],
 [
  "Pull me out of the net that they have laid privily for me: for thou art my strength.",
  "Psalms 31:4"
 ],
 [
  "Insomuch that the multitude wondered, when they saw the dumb to speak, the maimed to be whole, the lame to walk, and the blind to see: and they glorified the God of Israel.",
  "Matthew 15:31"
 ],
 [
  "The eyes of the LORD are in every place, beholding the evil and the good.",
  "Proverbs 15:3"
 ],
 [
  "Before Ephraim and Benjamin and Manasseh stir up thy strength, and come and save us.",
  "Psalms 80:2"
 ],
 [
  "There were they in great fear: for God is in the generation of the righteous.",
  "Psalms 14:5"
 ],
 [
  "She girdeth her loins with strength, and strengtheneth her arms.",
  "Proverbs 31:17"
 ],
 [
  "I said, O my God, take me not away in the midst of my days: thy years are throughout all generations.",
  "Psalms 102:24"
 ],
 [
  "I was cast upon thee from the womb: thou art my God from my mother’s belly.",
  "Psalms 22:10"
 ],
 [
  "Blessed is the man that walketh not in the counsel of the ungodly, nor standeth in the way of sinners, nor sitteth in the seat of the scornful.",
  "Psalms 1:1"
 ],
 [
  "But I will declare for ever; I will sing praises to the God of Jacob.",
  "Psalms 75:9"
 ],
 [
  "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.",
  "Psalms 34:17"
 ],
 [
  "Forbearing one another, and forgiving one another, if any man have a quarrel against any: even as Christ forgave you, so also do ye.",
  "Colossians 3:13"
 ],
 [
  "For whether we live, we live unto the Lord; and whether we die, we die unto the Lord: whether we live therefore, or die, we are the Lord’s.",
  "Romans 14:8"
 ],
 [
  "Knowing that of the Lord ye shall receive the reward of the inheritance: for ye serve the Lord Christ.",
  "Colossians 3:24"
 ],
 [
  "I have hated them that regard lying vanities: but I trust in the LORD .",
  "Psalms 31:6"
 ],
 [
  "And in nothing terrified by your adversaries: which is to them an evident token of perdition, but to you of salvation, and that of God.",
  "Philippians 1:28"
 ],
 [
  "Blessed are they that mourn: for they shall be comforted.",
  "Matthew 5:4"
 ],
 [
  "Deliver me in thy righteousness, and cause me to escape: incline thine ear unto me, and save me.",
  "Psalms 71:2"
 ],
 [
  "All nations whom thou hast made shall come and worship before thee, O Lord; and shall glorify thy name.",
  "Psalms 86:9"
 ],
 [
  "The grace of our Lord Jesus Christ be with you all. Amen.",
  "Philippians 4:23"
 ],
 [
  "Saying, This is the blood of the testament which God hath enjoined unto you.",
  "Hebrews 9:20"
 ],
 [
  "Let thy mercy, O LORD , be upon us, according as we hope in thee.",
  "Psalms 33:22"
 ],
 [
  "For as many as are led by the Spirit of God, they are the sons of God.",
  "Romans 8:14"
 ],
 [
  "And let the beauty of the LORD our God be upon us: and establish thou the work of our hands upon us; yea, the work of our hands establish thou it.",
  "Psalms 90:17"
 ],
 [
  "For what saith the scripture? Abraham believed God, and it was counted unto him for righteousness.",
  "Romans 4:3"
 ],
 [
  "And I am sure that, when I come unto you, I shall come in the fulness of the blessing of the gospel of Christ.",
  "Romans 15:29"
 ],
 [
  "Destroy, O Lord, and divide their tongues: for I have seen violence and strife in the city.",
  "Psalms 55:9"
 ],
 [
  "The LORD shall increase you more and more, you and your children.",
  "Psalms 115:14"
 ],
 [
  "Blessed be the LORD : for he hath shewed me his marvellous kindness in a strong city.",
  "Psalms 31:21"
 ],
 [
  "For the LORD hath chosen Zion; he hath desired it for his habitation.",
  "Psalms 132:13"
 ],
 [
  "O my God, my soul is cast down within me: therefore will I remember thee from the land of Jordan, and of the Hermonites, from the hill Mizar.",
  "Psalms 42:6"
 ],
 [
  "As we have heard, so have we seen in the city of the LORD of hosts, in the city of our God: God will establish it for ever. Selah.",
  "Psalms 48:8"
 ],
 [
  "The wicked, through the pride of his countenance, will not seek after God: God is not in all his thoughts.",
  "Psalms 10:4"
 ],
 [
  "Bless ye the LORD , all ye his hosts; ye ministers of his, that do his pleasure.",
  "Psalms 103:21"
 ],
 [
  "They cried, but there was none to save them: even unto the LORD , but he answered them not.",
  "Psalms 18:41"
 ],
 [
  "But Jesus held his peace. And the high priest answered and said unto him, I adjure thee by the living God, that thou tell us whether thou be the Christ, the Son of God.",
  "Matthew 26:63"
 ],
 [
  "The LORD on high is mightier than the noise of many waters, yea, than the mighty waves of the sea.",
  "Psalms 93:4"
 ],
 [
  "Much every way: chiefly, because that unto them were committed the oracles of God.",
  "Romans 3:2"
 ],
 [
  "The righteous shall rejoice when he seeth the vengeance: he shall wash his feet in the blood of the wicked.",
  "Psalms 58:10"
 ],
 [
  "I remembered God, and was troubled: I complained, and my spirit was overwhelmed. Selah.",
  "Psalms 77:3"
 ],
 [
  "I have therefore whereof I may glory through Jesus Christ in those things which pertain to God.",
  "Romans 15:17"
 ],
 [
  "For thou hast girded me with strength unto the battle: thou hast subdued under me those that rose up against me.",
  "Psalms 18:39"
 ],
 [
  "A seed shall serve him; it shall be accounted to the Lord for a generation.",
  "Psalms 22:30"
 ],
 [
  "O come, let us sing unto the LORD : let us make a joyful noise to the rock of our salvation.",
  "Psalms 95:1"
 ],
 [
  "Why art thou cast down, O my soul? and why art thou disquieted within me? hope in God: for I shall yet praise him, who is the health of my countenance, and my God.",
  "Psalms 43:5"
 ],
 [
  "Thou wilt shew me the path of life: in thy presence is fulness of joy; at thy right hand there are pleasures for evermore.",
  "Psalms 16:11"
 ],
 [
  "Hide not thy face far from me; put not thy servant away in anger: thou hast been my help; leave me not, neither forsake me, O God of my salvation.",
  "Psalms 27:9"
 ],
 [
  "O ye simple, understand wisdom: and, ye fools, be ye of an understanding heart.",
  "Proverbs 8:5"
 ],
 [
  "The LORD shall bless thee out of Zion: and thou shalt see the good of Jerusalem all the days of thy life.",
  "Psalms 128:5"
 ],
 [
  "My lips shall utter praise, when thou hast taught me thy statutes.",
  "Psalms 119:171"
 ],
 [
  "Mary Magdalene came and told the disciples that she had seen the Lord, and that he had spoken these things unto her.",
  "John 20:18"
 ],
 [
  "Children, obey your parents in all things: for this is well pleasing unto the Lord.",
  "Colossians 3:20"
 ],
 [
  "Judge me, O LORD ; for I have walked in mine integrity: I have trusted also in the LORD ; therefore I shall not slide.",
  "Psalms 26:1"
 ],
 [
  "Wisdom is before him that hath understanding; but the eyes of a fool are in the ends of the earth.",
  "Proverbs 17:24"
 ],
 [
  "Salute Urbane, our helper in Christ, and Stachys my beloved.",
  "Romans 16:9"
 ],
 [
  "An horse is a vain thing for safety: neither shall he deliver any by his great strength.",
  "Psalms 33:17"
 ],
 [
  "So shall they be life unto thy soul, and grace to thy neck.",
  "Proverbs 3:22"
 ],
 [
  "But I know you, that ye have not the love of God in you.",
  "John 5:42"
 ],
 [
  "Then shalt thou understand the fear of the LORD , and find the knowledge of God.",
  "Proverbs 2:5"
 ],
 [
  "And not holding the Head, from which all the body by joints and bands having nourishment ministered, and knit together, increaseth with the increase of God.",
  "Colossians 2:19"
 ],
 [
  "And looking upon Jesus as he walked, he saith, Behold the Lamb of God!",
  "John 1:36"
 ],
 [
  "Blessed are they that dwell in thy house: they will be still praising thee. Selah.",
  "Psalms 84:4"
 ],
 [
  "Whose are the fathers, and of whom as concerning the flesh Christ came , who is over all, God blessed for ever. Amen.",
  "Romans 9:5"
 ],
 [
  "Bring my soul out of prison, that I may praise thy name: the righteous shall compass me about; for thou shalt deal bountifully with me.",
  "Psalms 142:7"
 ],
 [
  "He that justifieth the wicked, and he that condemneth the just, even they both are abomination to the LORD .",
  "Proverbs 17:15"
 ],
 [
  "Little children, let no man deceive you: he that doeth righteousness is righteous, even as he is righteous.",
  "1 John 3:7"
 ],
 [
  "As a dream when one awaketh; so , O Lord, when thou awakest, thou shalt despise their image.",
  "Psalms 73:20"
 ],
 [
  "Saying , Blessed are they whose iniquities are forgiven, and whose sins are covered.",
  "Romans 4:7"
 ],
 [
  "And we believe and are sure that thou art that Christ, the Son of the living God.",
  "John 6:69"
 ],
 [
  "I pray not that thou shouldest take them out of the world, but that thou shouldest keep them from the evil.",
  "John 17:15"
 ],
 [
  "I beseech you therefore, brethren, by the mercies of God, that ye present your bodies a living sacrifice, holy, acceptable unto God, which is your reasonable service.",
  "Romans 12:1"
 ],
 [
  "O how love I thy law! it is my meditation all the day.",
  "Psalms 119:97"
 ],
 [
  "Those things, which ye have both learned, and received, and heard, and seen in me, do: and the God of peace shall be with you.",
  "Philippians 4:9"
 ],
 [
  "If ye keep my commandments, ye shall abide in my love; even as I have kept my Father’s commandments, and abide in his love.",
  "John 15:10"
 ],
 [
  "All the ends of the world shall remember and turn unto the LORD : and all the kindreds of the nations shall worship before thee.",
  "Psalms 22:27"
 ],
 [
  "I will sing of mercy and judgment: unto thee, O LORD , will I sing.",
  "Psalms 101:1"
 ],
 [
  "For every house is builded by some man ; but he that built all things is God.",
  "Hebrews 3:4"
 ],
 [
  "And he that reapeth receiveth wages, and gathereth fruit unto life eternal: that both he that soweth and he that reapeth may rejoice together.",
  "John 4:36"
 ],
 [
  "Think not that I am come to send peace on earth: I came not to send peace, but a sword.",
  "Matthew 10:34"
 ],
 [
  "Praise him, ye heavens of heavens, and ye waters that be above the heavens.",
  "Psalms 148:4"
 ],
 [
  "For whom the LORD loveth he correcteth; even as a father the son in whom he delighteth.",
  "Proverbs 3:12"
 ],
 [
  "Folly is joy to him that is destitute of wisdom: but a man of understanding walketh uprightly.",
  "Proverbs 15:21"
 ],
 [
  "The disciple is not above his master, nor the servant above his lord.",
  "Matthew 10:24"
 ],
 [
  "O LORD , rebuke me not in thine anger, neither chasten me in thy hot displeasure.",
  "Psalms 6:1"
 ],
 [
  "My mercy will I keep for him for evermore, and my covenant shall stand fast with him.",
  "Psalms 89:28"
 ],
 [
  "Walk in wisdom toward them that are without, redeeming the time.",
  "Colossians 4:5"
 ],
 [
  "I have stuck unto thy testimonies: O LORD , put me not to shame.",
  "Psalms 119:31"
 ],
 [
  "But if ye have bitter envying and strife in your hearts, glory not, and lie not against the truth.",
  "James 3:14"
 ],
 [
  "O LORD our Lord, how excellent is thy name in all the earth! who hast set thy glory above the heavens.",
  "Psalms 8:1"
 ],
 [
  "Thou art near, O LORD ; and all thy commandments are truth.",
  "Psalms 119:151"
 ],
 [
  "Praise him with the timbrel and dance: praise him with stringed instruments and organs.",
  "Psalms 150:4"
 ],
 [
  "Oh that men would praise the LORD for his goodness, and for his wonderful works to the children of men!",
  "Psalms 107:31"
 ],
 [
  "Gracious is the LORD , and righteous; yea, our God is merciful.",
  "Psalms 116:5"
 ],
 [
  "LORD , I cry unto thee: make haste unto me; give ear unto my voice, when I cry unto thee.",
  "Psalms 141:1"
 ],
 [
  "O spare me, that I may recover strength, before I go hence, and be no more.",
  "Psalms 39:13"
 ],
 [
  "Until I find out a place for the LORD , an habitation for the mighty God of Jacob.",
  "Psalms 132:5"
 ],
 [
  "In his days shall the righteous flourish; and abundance of peace so long as the moon endureth.",
  "Psalms 72:7"
 ],
 [
  "Give not thy strength unto women, nor thy ways to that which destroyeth kings.",
  "Proverbs 31:3"
 ],
 [
  "She shall give to thine head an ornament of grace: a crown of glory shall she deliver to thee.",
  "Proverbs 4:9"
 ],
 [
  "For God is my King of old, working salvation in the midst of the earth.",
  "Psalms 74:12"
 ],
 [
  "Therefore hath the LORD recompensed me according to my righteousness, according to the cleanness of my hands in his eyesight.",
  "Psalms 18:24"
 ],
 [
  "If ye know that he is righteous, ye know that every one that doeth righteousness is born of him.",
  "1 John 2:29"
 ],
 [
  "That is, They which are the children of the flesh, these are not the children of God: but the children of the promise are counted for the seed.",
  "Romans 9:8"
 ],
 [
  "Wilt thou shew wonders to the dead? shall the dead arise and praise thee? Selah.",
  "Psalms 88:10"
 ],
 [
  "God is greatly to be feared in the assembly of the saints, and to be had in reverence of all them that are about him.",
  "Psalms 89:7"
 ],
 [
  "Therewith bless we God, even the Father; and therewith curse we men, which are made after the similitude of God.",
  "James 3:9"
 ],
 [
  "Finally, my brethren, rejoice in the Lord. To write the same things to you, to me indeed is not grievous, but for you it is safe.",
  "Philippians 3:1"
 ],
 [
  "He shall receive the blessing from the LORD , and righteousness from the God of his salvation.",
  "Psalms 24:5"
 ],
 [
  "The earth is the LORD’s , and the fulness thereof; the world, and they that dwell therein.",
  "Psalms 24:1"
 ],
 [
  "Let this be the reward of mine adversaries from the LORD , and of them that speak evil against my soul.",
  "Psalms 109:20"
 ],
 [
  "But judgment shall return unto righteousness: and all the upright in heart shall follow it.",
  "Psalms 94:15"
 ],
 [
  "It is better to trust in the LORD than to put confidence in princes.",
  "Psalms 118:9"
 ],
 [
  "Peter said unto him, Lord, why cannot I follow thee now? I will lay down my life for thy sake.",
  "John 13:37"
 ],
 [
  "My brethren, have not the faith of our Lord Jesus Christ, the Lord of glory, with respect of persons.",
  "James 2:1"
 ],
 [
  "But let him ask in faith, nothing wavering. For he that wavereth is like a wave of the sea driven with the wind and tossed.",
  "James 1:6"
 ],
 [
  "And again, Esaias saith, There shall be a root of Jesse, and he that shall rise to reign over the Gentiles; in him shall the Gentiles trust.",
  "Romans 15:12"
 ],
 [
  "For as the heaven is high above the earth, so great is his mercy toward them that fear him.",
  "Psalms 103:11"
 ],
 [
  "For he that in these things serveth Christ is acceptable to God, and approved of men.",
  "Romans 14:18"
 ],
 [
  "Even a fool, when he holdeth his peace, is counted wise: and he that shutteth his lips is esteemed a man of understanding.",
  "Proverbs 17:28"
 ],
 [
  "Redeem Israel, O God, out of all his troubles.",
  "Psalms 25:22"
 ],
 [
  "Hear, O LORD , and have mercy upon me: LORD , be thou my helper.",
  "Psalms 30:10"
 ],
 [
  "In the day when God shall judge the secrets of men by Jesus Christ according to my gospel.",
  "Romans 2:16"
 ],
 [
  "There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit.",
  "Romans 8:1"
 ],
 [
  "Destroy thou them, O God; let them fall by their own counsels; cast them out in the multitude of their transgressions; for they have rebelled against thee.",
  "Psalms 5:10"
 ],
 [
  "Nevertheless let every one of you in particular so love his wife even as himself; and the wife see that she reverence her husband.",
  "Ephesians 5:33"
 ],
 [
  "She saith unto him, Yea, Lord: I believe that thou art the Christ, the Son of God, which should come into the world.",
  "John 11:27"
 ],
 [
  "Sing praises to God, sing praises: sing praises unto our King, sing praises.",
  "Psalms 47:6"
 ],
 [
  "For the gifts and calling of God are without repentance.",
  "Romans 11:29"
 ],
 [
  "Depart from me, ye evildoers: for I will keep the commandments of my God.",
  "Psalms 119:115"
 ],
 [
  "The fool hath said in his heart, There is no God. Corrupt are they, and have done abominable iniquity: there is none that doeth good.",
  "Psalms 53:1"
 ],
 [
  "Blessed be he that cometh in the name of the LORD : we have blessed you out of the house of the LORD .",
  "Psalms 118:26"
 ],
 [
  "He that begetteth a fool doeth it to his sorrow: and the father of a fool hath no joy.",
  "Proverbs 17:21"
 ],
 [
  "Delight thyself also in the LORD ; and he shall give thee the desires of thine heart.",
  "Psalms 37:4"
 ],
 [
  "For the kingdom of God is not meat and drink; but righteousness, and peace, and joy in the Holy Ghost.",
  "Romans 14:17"
 ],
 [
  "So shalt thou find favour and good understanding in the sight of God and man.",
  "Proverbs 3:4"
 ],
 [
  "What then? shall we sin, because we are not under the law, but under grace? God forbid.",
  "Romans 6:15"
 ],
 [
  "The great God that formed all things both rewardeth the fool, and rewardeth transgressors.",
  "Proverbs 26:10"
 ],
 [
  "Husbands, love your wives, and be not bitter against them.",
  "Colossians 3:19"
 ],
 [
  "When Christ, who is our life, shall appear, then shall ye also appear with him in glory.",
  "Colossians 3:4"
 ],
 [
  "My little children, let us not love in word, neither in tongue; but in deed and in truth.",
  "1 John 3:18"
 ],
 [
  "But that the world may know that I love the Father; and as the Father gave me commandment, even so I do. Arise, let us go hence.",
  "John 14:31"
 ],
 [
  "For whosoever shall call upon the name of the Lord shall be saved.",
  "Romans 10:13"
 ],
 [
  "The LORD is my strength and song, and is become my salvation.",
  "Psalms 118:14"
 ],
 [
  "The righteousness of the perfect shall direct his way: but the wicked shall fall by his own wickedness.",
  "Proverbs 11:5"
 ],
 [
  "Watch and pray, that ye enter not into temptation: the spirit indeed is willing, but the flesh is weak.",
  "Matthew 26:41"
 ],
 [
  "For there is no difference between the Jew and the Greek: for the same Lord over all is rich unto all that call upon him.",
  "Romans 10:12"
 ],
 [
  "Deceit is in the heart of them that imagine evil: but to the counsellors of peace is joy.",
  "Proverbs 12:20"
 ],
 [
  "Lord, all my desire is before thee; and my groaning is not hid from thee.",
  "Psalms 38:9"
 ],
 [
  "Howbeit we know this man whence he is: but when Christ cometh, no man knoweth whence he is.",
  "John 7:27"
 ],
 [
  "Help us, O God of our salvation, for the glory of thy name: and deliver us, and purge away our sins, for thy name’s sake.",
  "Psalms 79:9"
 ],
 [
  "Take, my brethren, the prophets, who have spoken in the name of the Lord, for an example of suffering affliction, and of patience.",
  "James 5:10"
 ],
 [
  "O LORD God, to whom vengeance belongeth; O God, to whom vengeance belongeth, shew thyself.",
  "Psalms 94:1"
 ],
 [
  "If ye then be risen with Christ, seek those things which are above, where Christ sitteth on the right hand of God.",
  "Colossians 3:1"
 ],
 [
  "But God is the judge: he putteth down one, and setteth up another.",
  "Psalms 75:7"
 ],
 [
  "So then faith cometh by hearing, and hearing by the word of God.",
  "Romans 10:17"
 ],
 [
  "Praise the LORD ; for the LORD is good: sing praises unto his name; for it is pleasant.",
  "Psalms 135:3"
 ],
 [
  "So when his fellowservants saw what was done, they were very sorry, and came and told unto their lord all that was done.",
  "Matthew 18:31"
 ],
 [
  "For the arms of the wicked shall be broken: but the LORD upholdeth the righteous.",
  "Psalms 37:17"
 ],
 [
  "He will bless them that fear the LORD , both small and great.",
  "Psalms 115:13"
 ],
 [
  "Great is our Lord, and of great power: his understanding is infinite.",
  "Psalms 147:5"
 ],
 [
  "I acknowledged my sin unto thee, and mine iniquity have I not hid. I said, I will confess my transgressions unto the LORD ; and thou forgavest the iniquity of my sin. Selah.",
  "Psalms 32:5"
 ],
 [
  "I delight to do thy will, O my God: yea, thy law is within my heart.",
  "Psalms 40:8"
 ],
 [
  "This poor man cried, and the LORD heard him , and saved him out of all his troubles.",
  "Psalms 34:6"
 ],
 [
  "But be not ye called Rabbi: for one is your Master, even Christ; and all ye are brethren.",
  "Matthew 23:8"
 ],
 [
  "I can do all things through Christ which strengtheneth me.",
  "Philippians 4:13"
 ],
 [
  "Blessed be the LORD , because he hath heard the voice of my supplications.",
  "Psalms 28:6"
 ],
 [
  "Then those men, when they had seen the miracle that Jesus did, said, This is of a truth that prophet that should come into the world.",
  "John 6:14"
 ],
 [
  "But now ye rejoice in your boastings: all such rejoicing is evil.",
  "James 4:16"
 ],
 [
  "And, behold, there was a great earthquake: for the angel of the Lord descended from heaven, and came and rolled back the stone from the door, and sat upon it.",
  "Matthew 28:2"
 ],
 [
  "Many are the afflictions of the righteous: but the LORD delivereth him out of them all.",
  "Psalms 34:19"
 ],
 [
  "Kiss the Son, lest he be angry, and ye perish from the way, when his wrath is kindled but a little. Blessed are all they that put their trust in him.",
  "Psalms 2:12"
 ],
 [
  "Bless the LORD , O my soul: and all that is within me, bless his holy name.",
  "Psalms 103:1"
 ],
 [
  "But murmured in their tents, and hearkened not unto the voice of the LORD .",
  "Psalms 106:25"
 ],
 [
  "But if we walk in the light, as he is in the light, we have fellowship one with another, and the blood of Jesus Christ his Son cleanseth us from all sin.",
  "1 John 1:7"
 ],
 [
  "For we know him that hath said, Vengeance belongeth unto me, I will recompense, saith the Lord. And again, The Lord shall judge his people.",
  "Hebrews 10:30"
 ],
 [
  "The spirit of man is the candle of the LORD , searching all the inward parts of the belly.",
  "Proverbs 20:27"
 ],
 [
  "But God shall wound the head of his enemies, and the hairy scalp of such an one as goeth on still in his trespasses.",
  "Psalms 68:21"
 ],
 [
  "Depart from evil, and do good; seek peace, and pursue it.",
  "Psalms 34:14"
 ],
 [
  "For evildoers shall be cut off: but those that wait upon the LORD , they shall inherit the earth.",
  "Psalms 37:9"
 ],
 [
  "Whosoever is born of God doth not commit sin; for his seed remaineth in him: and he cannot sin, because he is born of God.",
  "1 John 3:9"
 ],
 [
  "Blessed be the LORD out of Zion, which dwelleth at Jerusalem. Praise ye the LORD .",
  "Psalms 135:21"
 ],
 [
  "Then touched he their eyes, saying, According to your faith be it unto you.",
  "Matthew 9:29"
 ],
 [
  "Through God we shall do valiantly: for he it is that shall tread down our enemies.",
  "Psalms 108:13"
 ],
 [
  "A man hath joy by the answer of his mouth: and a word spoken in due season, how good is it !",
  "Proverbs 15:23"
 ],
 [
  "My mouth shall speak of wisdom; and the meditation of my heart shall be of understanding.",
  "Psalms 49:3"
 ],
 [
  "In whose eyes a vile person is contemned; but he honoureth them that fear the LORD . He that sweareth to his own hurt, and changeth not.",
  "Psalms 15:4"
 ],
 [
  "Hear me when I call, O God of my righteousness: thou hast enlarged me when I was in distress; have mercy upon me, and hear my prayer.",
  "Psalms 4:1"
 ],
 [
  "I will declare the decree: the LORD hath said unto me, Thou art my Son; this day have I begotten thee.",
  "Psalms 2:7"
 ],
 [
  "The LORD reigneth, he is clothed with majesty; the LORD is clothed with strength, wherewith he hath girded himself: the world also is stablished, that it cannot be moved.",
  "Psalms 93:1"
 ],
 [
  "Because that, when they knew God, they glorified him not as God, neither were thankful; but became vain in their imaginations, and their foolish heart was darkened.",
  "Romans 1:21"
 ],
 [
  "But I rejoiced in the Lord greatly, that now at the last your care of me hath flourished again; wherein ye were also careful, but ye lacked opportunity.",
  "Philippians 4:10"
 ],
 [
  "For as the body without the spirit is dead, so faith without works is dead also.",
  "James 2:26"
 ],
 [
  "If any man will do his will, he shall know of the doctrine, whether it be of God, or whether I speak of myself.",
  "John 7:17"
 ],
 [
  "Stir up thyself, and awake to my judgment, even unto my cause, my God and my Lord.",
  "Psalms 35:23"
 ],
 [
  "The fool hath said in his heart, There is no God. They are corrupt, they have done abominable works, there is none that doeth good.",
  "Psalms 14:1"
 ],
 [
  "Praise ye the LORD : for it is good to sing praises unto our God; for it is pleasant; and praise is comely.",
  "Psalms 147:1"
 ],
 [
  "An instructor of the foolish, a teacher of babes, which hast the form of knowledge and of the truth in the law.",
  "Romans 2:20"
 ],
 [
  "Ye call me Master and Lord: and ye say well; for so I am.",
  "John 13:13"
 ],
 [
  "I beseech Euodias, and beseech Syntyche, that they be of the same mind in the Lord.",
  "Philippians 4:2"
 ],
 [
  "For the ways of man are before the eyes of the LORD , and he pondereth all his goings.",
  "Proverbs 5:21"
 ],
 [
  "I say then, Have they stumbled that they should fall? God forbid: but rather through their fall salvation is come unto the Gentiles, for to provoke them to jealousy.",
  "Romans 11:11"
 ],
 [
  "God hath spoken once; twice have I heard this; that power belongeth unto God.",
  "Psalms 62:11"
 ],
 [
  "Truly my soul waiteth upon God: from him cometh my salvation.",
  "Psalms 62:1"
 ],
 [
  "But we are sure that the judgment of God is according to truth against them which commit such things.",
  "Romans 2:2"
 ],
 [
  "And gave them for the potter’s field, as the Lord appointed me.",
  "Matthew 27:10"
 ],
 [
  "The voice of the LORD breaketh the cedars; yea, the LORD breaketh the cedars of Lebanon.",
  "Psalms 29:5"
 ],
 [
  "Behold, bless ye the LORD , all ye servants of the LORD , which by night stand in the house of the LORD .",
  "Psalms 134:1"
 ],
 [
  "Let them be ashamed and brought to confusion together that rejoice at mine hurt: let them be clothed with shame and dishonour that magnify themselves against me.",
  "Psalms 35:26"
 ],
 [
  "Rejoice with them that do rejoice, and weep with them that weep.",
  "Romans 12:15"
 ],
 [
  "Let the word of Christ dwell in you richly in all wisdom; teaching and admonishing one another in psalms and hymns and spiritual songs, singing with grace in your hearts to the Lord.",
  "Colossians 3:16"
 ],
 [
  "Salute Apelles approved in Christ. Salute them which are of Aristobulus’ household .",
  "Romans 16:10"
 ],
 [
  "But God shall shoot at them with an arrow; suddenly shall they be wounded.",
  "Psalms 64:7"
 ],
 [
  "There remaineth therefore a rest to the people of God.",
  "Hebrews 4:9"
 ],
 [
  "But if thy brother be grieved with thy meat, now walkest thou not charitably. Destroy not him with thy meat, for whom Christ died.",
  "Romans 14:15"
 ],
 [
  "And when he had so said, he shewed unto them his hands and his side. Then were the disciples glad, when they saw the Lord.",
  "John 20:20"
 ],
 [
  "Behold, O God our shield, and look upon the face of thine anointed.",
  "Psalms 84:9"
 ],
 [
  "I am for peace: but when I speak, they are for war.",
  "Psalms 120:7"
 ],
 [
  "Therefore say I unto you, The kingdom of God shall be taken from you, and given to a nation bringing forth the fruits thereof.",
  "Matthew 21:43"
 ],
 [
  "For thou, O God, hast proved us: thou hast tried us, as silver is tried.",
  "Psalms 66:10"
 ],
 [
  "Without father, without mother, without descent, having neither beginning of days, nor end of life; but made like unto the Son of God; abideth a priest continually.",
  "Hebrews 7:3"
 ],
 [
  "Why art thou cast down, O my soul? and why art thou disquieted within me? hope thou in God: for I shall yet praise him, who is the health of my countenance, and my God.",
  "Psalms 42:11"
 ],
 [
  "To bind his princes at his pleasure; and teach his senators wisdom.",
  "Psalms 105:22"
 ],
 [
  "When the LORD shall build up Zion, he shall appear in his glory.",
  "Psalms 102:16"
 ],
 [
  "Thou art my God, and I will praise thee: thou art my God, I will exalt thee.",
  "Psalms 118:28"
 ],
 [
  "And the heavens shall praise thy wonders, O LORD : thy faithfulness also in the congregation of the saints.",
  "Psalms 89:5"
 ],
 [
  "Seeing it is one God, which shall justify the circumcision by faith, and uncircumcision through faith.",
  "Romans 3:30"
 ],
 [
  "But the salvation of the righteous is of the LORD : he is their strength in the time of trouble.",
  "Psalms 37:39"
 ],
 [
  "The LORD will not leave him in his hand, nor condemn him when he is judged.",
  "Psalms 37:33"
 ],
 [
  "Be thou exalted, O God, above the heavens; let thy glory be above all the earth.",
  "Psalms 57:5"
 ],
 [
  "By faith Isaac blessed Jacob and Esau concerning things to come.",
  "Hebrews 11:20"
 ],
 [
  "He shall send from heaven, and save me from the reproach of him that would swallow me up. Selah. God shall send forth his mercy and his truth.",
  "Psalms 57:3"
 ],
 [
  "Salute Herodion my kinsman. Greet them that be of the household of Narcissus, which are in the Lord.",
  "Romans 16:11"
 ],
 [
  "He that speaketh truth sheweth forth righteousness: but a false witness deceit.",
  "Proverbs 12:17"
 ],
 [
  "What shall we say then? Is the law sin? God forbid. Nay, I had not known sin, but by the law: for I had not known lust, except the law had said, Thou shalt not covet.",
  "Romans 7:7"
 ],
 [
  "Therefore as by the offence of one judgment came upon all men to condemnation; even so by the righteousness of one the free gift came upon all men unto justification of life.",
  "Romans 5:18"
 ],
 [
  "Thy throne, O God, is for ever and ever: the sceptre of thy kingdom is a right sceptre.",
  "Psalms 45:6"
 ],
 [
  "By faith the harlot Rahab perished not with them that believed not, when she had received the spies with peace.",
  "Hebrews 11:31"
 ],
 [
  "The same came to Jesus by night, and said unto him, Rabbi, we know that thou art a teacher come from God: for no man can do these miracles that thou doest, except God be with him.",
  "John 3:2"
 ],
 [
  "Turn again our captivity, O LORD , as the streams in the south.",
  "Psalms 126:4"
 ],
 [
  "And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ’s sake hath forgiven you.",
  "Ephesians 4:32"
 ],
 [
  "The LORD bringeth the counsel of the heathen to nought: he maketh the devices of the people of none effect.",
  "Psalms 33:10"
 ],
 [
  "And the father of circumcision to them who are not of the circumcision only, but who also walk in the steps of that faith of our father Abraham, which he had being yet uncircumcised.",
  "Romans 4:12"
 ],
 [
  "The LORD hath made known his salvation: his righteousness hath he openly shewed in the sight of the heathen.",
  "Psalms 98:2"
 ],
 [
  "Shew me thy ways, O LORD ; teach me thy paths.",
  "Psalms 25:4"
 ],
 [
  "The seed also of his servants shall inherit it: and they that love his name shall dwell therein.",
  "Psalms 69:36"
 ],
 [
  "God is gone up with a shout, the LORD with the sound of a trumpet.",
  "Psalms 47:5"
 ],
 [
  "For thou, O God, hast heard my vows: thou hast given me the heritage of those that fear thy name.",
  "Psalms 61:5"
 ],
 [
  "A new commandment I give unto you, That ye love one another; as I have loved you, that ye also love one another.",
  "John 13:34"
 ],
 [
  "The wicked shall be turned into hell, and all the nations that forget God.",
  "Psalms 9:17"
 ],
 [
  "Humble yourselves in the sight of the Lord, and he shall lift you up.",
  "James 4:10"
 ],
 [
  "I say then, Hath God cast away his people? God forbid. For I also am an Israelite, of the seed of Abraham, of the tribe of Benjamin.",
  "Romans 11:1"
 ],
 [
  "The LORD upholdeth all that fall, and raiseth up all those that be bowed down.",
  "Psalms 145:14"
 ],
 [
  "When Jesus heard that , he said, This sickness is not unto death, but for the glory of God, that the Son of God might be glorified thereby.",
  "John 11:4"
 ],
 [
  "Ye adulterers and adulteresses, know ye not that the friendship of the world is enmity with God? whosoever therefore will be a friend of the world is the enemy of God.",
  "James 4:4"
 ],
 [
  "Blessed is the man that heareth me, watching daily at my gates, waiting at the posts of my doors.",
  "Proverbs 8:34"
 ],
 [
  "Good and upright is the LORD : therefore will he teach sinners in the way.",
  "Psalms 25:8"
 ],
 [
  "My soul shall make her boast in the LORD : the humble shall hear thereof , and be glad.",
  "Psalms 34:2"
 ],
 [
  "Thy father and thy mother shall be glad, and she that bare thee shall rejoice.",
  "Proverbs 23:25"
 ],
 [
  "The law of his God is in his heart; none of his steps shall slide.",
  "Psalms 37:31"
 ],
 [
  "And think not to say within yourselves, We have Abraham to our father: for I say unto you, that God is able of these stones to raise up children unto Abraham.",
  "Matthew 3:9"
 ],
 [
  "Even an heritage unto Israel his servant: for his mercy endureth for ever.",
  "Psalms 136:22"
 ],
 [
  "All nations compassed me about: but in the name of the LORD will I destroy them.",
  "Psalms 118:10"
 ],
 [
  "Because he hath set his love upon me, therefore will I deliver him: I will set him on high, because he hath known my name.",
  "Psalms 91:14"
 ],
 [
  "Let Israel now say, that his mercy endureth for ever.",
  "Psalms 118:2"
 ],
 [
  "And that the Gentiles might glorify God for his mercy; as it is written, For this cause I will confess to thee among the Gentiles, and sing unto thy name.",
  "Romans 15:9"
 ],
 [
  "For he will finish the work, and cut it short in righteousness: because a short work will the Lord make upon the earth.",
  "Romans 9:28"
 ],
 [
  "For there are no bands in their death: but their strength is firm.",
  "Psalms 73:4"
 ],
 [
  "In whom ye also are builded together for an habitation of God through the Spirit.",
  "Ephesians 2:22"
 ],
 [
  "I have longed for thy salvation, O LORD ; and thy law is my delight.",
  "Psalms 119:174"
 ],
 [
  "Deal with thy servant according unto thy mercy, and teach me thy statutes.",
  "Psalms 119:124"
 ],
 [
  "I love them that love me; and those that seek me early shall find me.",
  "Proverbs 8:17"
 ],
 [
  "Not unto us, O LORD , not unto us, but unto thy name give glory, for thy mercy, and for thy truth’s sake.",
  "Psalms 115:1"
 ],
 [
  "The Jews answered him, saying, For a good work we stone thee not; but for blasphemy; and because that thou, being a man, makest thyself God.",
  "John 10:33"
 ],
 [
  "My mouth shall shew forth thy righteousness and thy salvation all the day; for I know not the numbers thereof .",
  "Psalms 71:15"
 ],
 [
  "The LORD hath heard my supplication; the LORD will receive my prayer.",
  "Psalms 6:9"
 ],
 [
  "The LORD shall preserve thy going out and thy coming in from this time forth, and even for evermore.",
  "Psalms 121:8"
 ],
 [
  "For the wicked boasteth of his heart’s desire, and blesseth the covetous, whom the LORD abhorreth.",
  "Psalms 10:3"
 ],
 [
  "For the name of God is blasphemed among the Gentiles through you, as it is written.",
  "Romans 2:24"
 ],
 [
  "But ye are not in the flesh, but in the Spirit, if so be that the Spirit of God dwell in you. Now if any man have not the Spirit of Christ, he is none of his.",
  "Romans 8:9"
 ],
 [
  "And not only so , but we also joy in God through our Lord Jesus Christ, by whom we have now received the atonement.",
  "Romans 5:11"
 ],
 [
  "Blessed are the peacemakers: for they shall be called the children of God.",
  "Matthew 5:9"
 ],
 [
  "And they departed quickly from the sepulchre with fear and great joy; and did run to bring his disciples word.",
  "Matthew 28:8"
 ],
 [
  "So when even was come, the lord of the vineyard saith unto his steward, Call the labourers, and give them their hire, beginning from the last unto the first.",
  "Matthew 20:8"
 ],
 [
  "Many seek the ruler’s favour; but every man’s judgment cometh from the LORD .",
  "Proverbs 29:26"
 ],
 [
  "Therefore we conclude that a man is justified by faith without the deeds of the law.",
  "Romans 3:28"
 ],
 [
  "Like as a father pitieth his children, so the LORD pitieth them that fear him.",
  "Psalms 103:13"
 ],
 [
  "To the saints and faithful brethren in Christ which are at Colosse: Grace be unto you, and peace, from God our Father and the Lord Jesus Christ.",
  "Colossians 1:2"
 ],
 [
  "By this shall all men know that ye are my disciples, if ye have love one to another.",
  "John 13:35"
 ],
 [
  "Let all the earth fear the LORD : let all the inhabitants of the world stand in awe of him.",
  "Psalms 33:8"
 ],
 [
  "O clap your hands, all ye people; shout unto God with the voice of triumph.",
  "Psalms 47:1"
 ],
 [
  "For I am not ashamed of the gospel of Christ: for it is the power of God unto salvation to every one that believeth; to the Jew first, and also to the Greek.",
  "Romans 1:16"
 ],
 [
  "The young lions do lack, and suffer hunger: but they that seek the LORD shall not want any good thing .",
  "Psalms 34:10"
 ],
 [
  "The LORD is far from the wicked: but he heareth the prayer of the righteous.",
  "Proverbs 15:29"
 ],
 [
  "For thou art the glory of their strength: and in thy favour our horn shall be exalted.",
  "Psalms 89:17"
 ],
 [
  "Those that be planted in the house of the LORD shall flourish in the courts of our God.",
  "Psalms 92:13"
 ],
 [
  "I had fainted , unless I had believed to see the goodness of the LORD in the land of the living.",
  "Psalms 27:13"
 ],
 [
  "And they also, if they abide not still in unbelief, shall be graffed in: for God is able to graff them in again.",
  "Romans 11:23"
 ],
 [
  "O give thanks unto the LORD , for he is good: for his mercy endureth for ever.",
  "Psalms 107:1"
 ],
 [
  "For he shall have judgment without mercy, that hath shewed no mercy; and mercy rejoiceth against judgment.",
  "James 2:13"
 ],
 [
  "And he hath put a new song in my mouth, even praise unto our God: many shall see it , and fear, and shall trust in the LORD .",
  "Psalms 40:3"
 ],
 [
  "Sing aloud unto God our strength: make a joyful noise unto the God of Jacob.",
  "Psalms 81:1"
 ],
 [
  "Thou believest that there is one God; thou doest well: the devils also believe, and tremble.",
  "James 2:19"
 ],
 [
  "Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth.",
  "Psalms 46:10"
 ],
 [
  "For therein is the righteousness of God revealed from faith to faith: as it is written, The just shall live by faith.",
  "Romans 1:17"
 ],
 [
  "Making request, if by any means now at length I might have a prosperous journey by the will of God to come unto you.",
  "Romans 1:10"
 ],
 [
  "Ye yourselves bear me witness, that I said, I am not the Christ, but that I am sent before him.",
  "John 3:28"
 ],
 [
  "Above all, taking the shield of faith, wherewith ye shall be able to quench all the fiery darts of the wicked.",
  "Ephesians 6:16"
 ],
 [
  "Who also declared unto us your love in the Spirit.",
  "Colossians 1:8"
 ],
 [
  "Before the LORD : for he cometh, for he cometh to judge the earth: he shall judge the world with righteousness, and the people with his truth.",
  "Psalms 96:13"
 ],
 [
  "O sing unto the LORD a new song: sing unto the LORD , all the earth.",
  "Psalms 96:1"
 ],
 [
  "O house of Aaron, trust in the LORD : he is their help and their shield.",
  "Psalms 115:10"
 ],
 [
  "Deliver me from bloodguiltiness, O God, thou God of my salvation: and my tongue shall sing aloud of thy righteousness.",
  "Psalms 51:14"
 ],
 [
  "Some trust in chariots, and some in horses: but we will remember the name of the LORD our God.",
  "Psalms 20:7"
 ],
 [
  "Why boastest thou thyself in mischief, O mighty man? the goodness of God endureth continually.",
  "Psalms 52:1"
 ],
 [
  "But it is good for me to draw near to God: I have put my trust in the Lord GOD , that I may declare all thy works.",
  "Psalms 73:28"
 ],
 [
  "For my life is spent with grief, and my years with sighing: my strength faileth because of mine iniquity, and my bones are consumed.",
  "Psalms 31:10"
 ],
 [
  "Now know I that the LORD saveth his anointed; he will hear him from his holy heaven with the saving strength of his right hand.",
  "Psalms 20:6"
 ],
 [
  "I am weary of my crying: my throat is dried: mine eyes fail while I wait for my God.",
  "Psalms 69:3"
 ],
 [
  "But if we hope for that we see not, then do we with patience wait for it .",
  "Romans 8:25"
 ],
 [
  "To him who alone doeth great wonders: for his mercy endureth for ever.",
  "Psalms 136:4"
 ],
 [
  "Unto thee, O God, do we give thanks, unto thee do we give thanks: for that thy name is near thy wondrous works declare.",
  "Psalms 75:1"
 ],
 [
  "Let every thing that hath breath praise the LORD . Praise ye the LORD .",
  "Psalms 150:6"
 ],
 [
  "I will bless the LORD , who hath given me counsel: my reins also instruct me in the night seasons.",
  "Psalms 16:7"
 ],
 [
  "For the LORD God is a sun and shield: the LORD will give grace and glory: no good thing will he withhold from them that walk uprightly.",
  "Psalms 84:11"
 ],
 [
  "Let them be before the LORD continually, that he may cut off the memory of them from the earth.",
  "Psalms 109:15"
 ],
 [
  "He hath said in his heart, God hath forgotten: he hideth his face; he will never see it .",
  "Psalms 10:11"
 ],
 [
  "Preserve me, O God: for in thee do I put my trust.",
  "Psalms 16:1"
 ],
 [
  "God forbid: yea, let God be true, but every man a liar; as it is written, That thou mightest be justified in thy sayings, and mightest overcome when thou art judged.",
  "Romans 3:4"
 ],
 [
  "Be glad in the LORD , and rejoice, ye righteous: and shout for joy, all ye that are upright in heart.",
  "Psalms 32:11"
 ],
 [
  "One God and Father of all, who is above all, and through all, and in you all.",
  "Ephesians 4:6"
 ],
 [
  "He that covereth a transgression seeketh love; but he that repeateth a matter separateth very friends.",
  "Proverbs 17:9"
 ],
 [
  "But why dost thou judge thy brother? or why dost thou set at nought thy brother? for we shall all stand before the judgment seat of Christ.",
  "Romans 14:10"
 ],
 [
  "I will praise the LORD according to his righteousness: and will sing praise to the name of the LORD most high.",
  "Psalms 7:17"
 ],
 [
  "Is any among you afflicted? let him pray. Is any merry? let him sing psalms.",
  "James 5:13"
 ],
 [
  "Jesus saith unto them, Have ye understood all these things? They say unto him, Yea, Lord.",
  "Matthew 13:51"
 ],
 [
  "For all seek their own, not the things which are Jesus Christ’s.",
  "Philippians 2:21"
 ],
 [
  "Pure religion and undefiled before God and the Father is this, To visit the fatherless and widows in their affliction, and to keep himself unspotted from the world.",
  "James 1:27"
 ],
 [
  "But his delight is in the law of the LORD ; and in his law doth he meditate day and night.",
  "Psalms 1:2"
 ],
 [
  "For thou, LORD , art high above all the earth: thou art exalted far above all gods.",
  "Psalms 97:9"
 ],
 [
  "When I cry unto thee , then shall mine enemies turn back: this I know; for God is for me.",
  "Psalms 56:9"
 ],
 [
  "Beloved, believe not every spirit, but try the spirits whether they are of God: because many false prophets are gone out into the world.",
  "1 John 4:1"
 ],
 [
  "But be not thou far from me, O LORD : O my strength, haste thee to help me.",
  "Psalms 22:19"
 ],
 [
  "My soul waiteth for the Lord more than they that watch for the morning: I say, more than they that watch for the morning.",
  "Psalms 130:6"
 ],
 [
  "For the law made nothing perfect, but the bringing in of a better hope did ; by the which we draw nigh unto God.",
  "Hebrews 7:19"
 ],
 [
  "O LORD , rebuke me not in thy wrath: neither chasten me in thy hot displeasure.",
  "Psalms 38:1"
 ],
 [
  "When pride cometh, then cometh shame: but with the lowly is wisdom.",
  "Proverbs 11:2"
 ],
 [
  "We will not hide them from their children, shewing to the generation to come the praises of the LORD , and his strength, and his wonderful works that he hath done.",
  "Psalms 78:4"
 ],
 [
  "Blessed be the LORD God of Israel from everlasting, and to everlasting. Amen, and Amen.",
  "Psalms 41:13"
 ],
 [
  "God reigneth over the heathen: God sitteth upon the throne of his holiness.",
  "Psalms 47:8"
 ],
 [
  "Thy congregation hath dwelt therein: thou, O God, hast prepared of thy goodness for the poor.",
  "Psalms 68:10"
 ],
 [
  "Ye see then how that by works a man is justified, and not by faith only.",
  "James 2:24"
 ],
 [
  "Happy is that people, that is in such a case: yea , happy is that people, whose God is the LORD .",
  "Psalms 144:15"
 ],
 [
  "In God have I put my trust: I will not be afraid what man can do unto me.",
  "Psalms 56:11"
 ],
 [
  "I will declare thy name unto my brethren: in the midst of the congregation will I praise thee.",
  "Psalms 22:22"
 ],
 [
  "Praise ye him, all his angels: praise ye him, all his hosts.",
  "Psalms 148:2"
 ],
 [
  "O God, thou hast taught me from my youth: and hitherto have I declared thy wondrous works.",
  "Psalms 71:17"
 ],
 [
  "Then they that were in the ship came and worshipped him, saying, Of a truth thou art the Son of God.",
  "Matthew 14:33"
 ],
 [
  "In thee, O LORD , do I put my trust: let me never be put to confusion.",
  "Psalms 71:1"
 ],
 [
  "Simon Peter saith unto him, Lord, not my feet only, but also my hands and my head.",
  "John 13:9"
 ],
 [
  "For God hath concluded them all in unbelief, that he might have mercy upon all.",
  "Romans 11:32"
 ],
 [
  "He that is of a proud heart stirreth up strife: but he that putteth his trust in the LORD shall be made fat.",
  "Proverbs 28:25"
 ],
 [
  "Behold, that thus shall the man be blessed that feareth the LORD .",
  "Psalms 128:4"
 ],
 [
  "But whoso keepeth his word, in him verily is the love of God perfected: hereby know we that we are in him.",
  "1 John 2:5"
 ],
 [
  "The voice of the LORD shaketh the wilderness; the LORD shaketh the wilderness of Kadesh.",
  "Psalms 29:8"
 ],
 [
  "A false balance is abomination to the LORD : but a just weight is his delight.",
  "Proverbs 11:1"
 ],
 [
  "That they might observe his statutes, and keep his laws. Praise ye the LORD .",
  "Psalms 105:45"
 ],
 [
  "He shall not be afraid of evil tidings: his heart is fixed, trusting in the LORD .",
  "Psalms 112:7"
 ],
 [
  "Sing praises to the LORD , which dwelleth in Zion: declare among the people his doings.",
  "Psalms 9:11"
 ],
 [
  "Ascribe ye strength unto God: his excellency is over Israel, and his strength is in the clouds.",
  "Psalms 68:34"
 ],
 [
  "And again, I will put my trust in him. And again, Behold I and the children which God hath given me.",
  "Hebrews 2:13"
 ],
 [
  "The LORD is known by the judgment which he executeth: the wicked is snared in the work of his own hands. Higgaion. Selah.",
  "Psalms 9:16"
 ],
 [
  "He smote also all the firstborn in their land, the chief of all their strength.",
  "Psalms 105:36"
 ],
 [
  "For the law was given by Moses, but grace and truth came by Jesus Christ.",
  "John 1:17"
 ],
 [
  "O give thanks unto the LORD ; for he is good: because his mercy endureth for ever.",
  "Psalms 118:1"
 ],
 [
  "The way of the LORD is strength to the upright: but destruction shall be to the workers of iniquity.",
  "Proverbs 10:29"
 ],
 [
  "For the Father himself loveth you, because ye have loved me, and have believed that I came out from God.",
  "John 16:27"
 ],
 [
  "Ye are of God, little children, and have overcome them: because greater is he that is in you, than he that is in the world.",
  "1 John 4:4"
 ],
 [
  "As the dew of Hermon, and as the dew that descended upon the mountains of Zion: for there the LORD commanded the blessing, even life for evermore.",
  "Psalms 133:3"
 ],
 [
  "I cried unto thee, O LORD : I said, Thou art my refuge and my portion in the land of the living.",
  "Psalms 142:5"
 ],
 [
  "Thy righteousness is an everlasting righteousness, and thy law is the truth.",
  "Psalms 119:142"
 ],
 [
  "Cause me to hear thy lovingkindness in the morning; for in thee do I trust: cause me to know the way wherein I should walk; for I lift up my soul unto thee.",
  "Psalms 143:8"
 ],
 [
  "Though while he lived he blessed his soul: and men will praise thee, when thou doest well to thyself.",
  "Psalms 49:18"
 ],
 [
  "But these are written, that ye might believe that Jesus is the Christ, the Son of God; and that believing ye might have life through his name.",
  "John 20:31"
 ],
 [
  "Make me to hear joy and gladness; that the bones which thou hast broken may rejoice.",
  "Psalms 51:8"
 ],
 [
  "Come and see the works of God: he is terrible in his doing toward the children of men.",
  "Psalms 66:5"
 ],
 [
  "I will sing of the mercies of the LORD for ever: with my mouth will I make known thy faithfulness to all generations.",
  "Psalms 89:1"
 ],
 [
  "The Lord gave the word: great was the company of those that published it .",
  "Psalms 68:11"
 ],
 [
  "Submit yourselves therefore to God. Resist the devil, and he will flee from you.",
  "James 4:7"
 ],
 [
  "Wealth and riches shall be in his house: and his righteousness endureth for ever.",
  "Psalms 112:3"
 ],
 [
  "Forsake me not, O LORD : O my God, be not far from me.",
  "Psalms 38:21"
 ],
 [
  "The LORD by wisdom hath founded the earth; by understanding hath he established the heavens.",
  "Proverbs 3:19"
 ],
 [
  "Then were there brought unto him little children, that he should put his hands on them, and pray: and the disciples rebuked them.",
  "Matthew 19:13"
 ],
 [
  "The voice of the LORD maketh the hinds to calve, and discovereth the forests: and in his temple doth every one speak of his glory.",
  "Psalms 29:9"
 ],
 [
  "The mighty God, even the LORD , hath spoken, and called the earth from the rising of the sun unto the going down thereof.",
  "Psalms 50:1"
 ],
 [
  "Love not sleep, lest thou come to poverty; open thine eyes, and thou shalt be satisfied with bread.",
  "Proverbs 20:13"
 ],
 [
  "Because the carnal mind is enmity against God: for it is not subject to the law of God, neither indeed can be.",
  "Romans 8:7"
 ],
 [
  "Which things have indeed a shew of wisdom in will worship, and humility, and neglecting of the body; not in any honour to the satisfying of the flesh.",
  "Colossians 2:23"
 ],
 [
  "I have preached righteousness in the great congregation: lo, I have not refrained my lips, O LORD , thou knowest.",
  "Psalms 40:9"
 ],
 [
  "The LORD is King for ever and ever: the heathen are perished out of his land.",
  "Psalms 10:16"
 ],
 [
  "So will I sing praise unto thy name for ever, that I may daily perform my vows.",
  "Psalms 61:8"
 ],
 [
  "I have peace offerings with me; this day have I payed my vows.",
  "Proverbs 7:14"
 ],
 [
  "Bow thy heavens, O LORD , and come down: touch the mountains, and they shall smoke.",
  "Psalms 144:5"
 ],
 [
  "Yea, thou shalt see thy children’s children, and peace upon Israel.",
  "Psalms 128:6"
 ],
 [
  "Surely thou wilt slay the wicked, O God: depart from me therefore, ye bloody men.",
  "Psalms 139:19"
 ],
 [
  "For he hath strengthened the bars of thy gates; he hath blessed thy children within thee.",
  "Psalms 147:13"
 ],
 [
  "Strength and honour are her clothing; and she shall rejoice in time to come.",
  "Proverbs 31:25"
 ],
 [
  "Whatsoever the LORD pleased, that did he in heaven, and in earth, in the seas, and all deep places.",
  "Psalms 135:6"
 ],
 [
  "The LORD sitteth upon the flood; yea, the LORD sitteth King for ever.",
  "Psalms 29:10"
 ],
 [
  "Now when these things were thus ordained, the priests went always into the first tabernacle, accomplishing the service of God .",
  "Hebrews 9:6"
 ],
 [
  "Who is a wise man and endued with knowledge among you? let him shew out of a good conversation his works with meekness of wisdom.",
  "James 3:13"
 ],
 [
  "The rich and poor meet together: the LORD is the maker of them all.",
  "Proverbs 22:2"
 ],
 [
  "This is a great mystery: but I speak concerning Christ and the church.",
  "Ephesians 5:32"
 ],
 [
  "Arise, O LORD , into thy rest; thou, and the ark of thy strength.",
  "Psalms 132:8"
 ],
 [
  "Turn us again, O LORD God of hosts, cause thy face to shine; and we shall be saved.",
  "Psalms 80:19"
 ],
 [
  "And they shall not teach every man his neighbour, and every man his brother, saying, Know the Lord: for all shall know me, from the least to the greatest.",
  "Hebrews 8:11"
 ],
 [
  "Wherefore doth the wicked contemn God? he hath said in his heart, Thou wilt not require it .",
  "Psalms 10:13"
 ],
 [
  "O let the nations be glad and sing for joy: for thou shalt judge the people righteously, and govern the nations upon earth. Selah.",
  "Psalms 67:4"
 ],
 [
  "In the fear of the LORD is strong confidence: and his children shall have a place of refuge.",
  "Proverbs 14:26"
 ],
 [
  "For wisdom is better than rubies; and all the things that may be desired are not to be compared to it.",
  "Proverbs 8:11"
 ],
 [
  "The humble shall see this, and be glad: and your heart shall live that seek God.",
  "Psalms 69:32"
 ],
 [
  "I will praise thee , O LORD , with my whole heart; I will shew forth all thy marvellous works.",
  "Psalms 9:1"
 ],
 [
  "Let them praise his name in the dance: let them sing praises unto him with the timbrel and harp.",
  "Psalms 149:3"
 ],
 [
  "All the kings of the earth shall praise thee, O LORD , when they hear the words of thy mouth.",
  "Psalms 138:4"
 ],
 [
  "Blessed are they which do hunger and thirst after righteousness: for they shall be filled.",
  "Matthew 5:6"
 ],
 [
  "Bless the LORD , O house of Levi: ye that fear the LORD , bless the LORD .",
  "Psalms 135:20"
 ],
 [
  "For if God spared not the natural branches, take heed lest he also spare not thee.",
  "Romans 11:21"
 ],
 [
  "Righteous lips are the delight of kings; and they love him that speaketh right.",
  "Proverbs 16:13"
 ],
 [
  "And they remembered that God was their rock, and the high God their redeemer.",
  "Psalms 78:35"
 ],
 [
  "He that believeth on the Son hath everlasting life: and he that believeth not the Son shall not see life; but the wrath of God abideth on him.",
  "John 3:36"
 ],
 [
  "LORD , by thy favour thou hast made my mountain to stand strong: thou didst hide thy face, and I was troubled.",
  "Psalms 30:7"
 ],
 [
  "Ye are blessed of the LORD which made heaven and earth.",
  "Psalms 115:15"
 ],
 [
  "Great is the LORD , and greatly to be praised; and his greatness is unsearchable.",
  "Psalms 145:3"
 ],
 [
  "And when he had gathered all the chief priests and scribes of the people together, he demanded of them where Christ should be born.",
  "Matthew 2:4"
 ],
 [
  "He said, I am the voice of one crying in the wilderness, Make straight the way of the Lord, as said the prophet Esaias.",
  "John 1:23"
 ],
 [
  "God is our refuge and strength, a very present help in trouble.",
  "Psalms 46:1"
 ],
 [
  "It is the glory of God to conceal a thing: but the honour of kings is to search out a matter.",
  "Proverbs 25:2"
 ],
 [
  "But the king shall rejoice in God; every one that sweareth by him shall glory: but the mouth of them that speak lies shall be stopped.",
  "Psalms 63:11"
 ],
 [
  "But I trust in the Lord that I also myself shall come shortly.",
  "Philippians 2:24"
 ],
 [
  "To shew that the LORD is upright: he is my rock, and there is no unrighteousness in him.",
  "Psalms 92:15"
 ],
 [
  "Whereof I was made a minister, according to the gift of the grace of God given unto me by the effectual working of his power.",
  "Ephesians 3:7"
 ],
 [
  "And again, when he bringeth in the firstbegotten into the world, he saith, And let all the angels of God worship him.",
  "Hebrews 1:6"
 ],
 [
  "Save now, I beseech thee, O LORD : O LORD , I beseech thee, send now prosperity.",
  "Psalms 118:25"
 ],
 [
  "The horse is prepared against the day of battle: but safety is of the LORD .",
  "Proverbs 21:31"
 ],
 [
  "But I have trusted in thy mercy; my heart shall rejoice in thy salvation.",
  "Psalms 13:5"
 ],
 [
  "And Simon Peter answered and said, Thou art the Christ, the Son of the living God.",
  "Matthew 16:16"
 ],
 [
  "The pastures are clothed with flocks; the valleys also are covered over with corn; they shout for joy, they also sing.",
  "Psalms 65:13"
 ],
 [
  "But Israel, which followed after the law of righteousness, hath not attained to the law of righteousness.",
  "Romans 9:31"
 ],
 [
  "Seest thou a man that is hasty in his words? there is more hope of a fool than of him.",
  "Proverbs 29:20"
 ],
 [
  "The LORD is my strength and my shield; my heart trusted in him, and I am helped: therefore my heart greatly rejoiceth; and with my song will I praise him.",
  "Psalms 28:7"
 ],
 [
  "Then came the Jews round about him, and said unto him, How long dost thou make us to doubt? If thou be the Christ, tell us plainly.",
  "John 10:24"
 ],
 [
  "And now come I to thee; and these things I speak in the world, that they might have my joy fulfilled in themselves.",
  "John 17:13"
 ],
 [
  "Return, O LORD , deliver my soul: oh save me for thy mercies’ sake.",
  "Psalms 6:4"
 ],
 [
  "Let them praise the name of the LORD : for he commanded, and they were created.",
  "Psalms 148:5"
 ],
 [
  "He that is our God is the God of salvation; and unto GOD the Lord belong the issues from death.",
  "Psalms 68:20"
 ],
 [
  "Whoso loveth wisdom rejoiceth his father: but he that keepeth company with harlots spendeth his substance.",
  "Proverbs 29:3"
 ],
 [
  "The lip of truth shall be established for ever: but a lying tongue is but for a moment.",
  "Proverbs 12:19"
 ],
 [
  "O LORD , how great are thy works! and thy thoughts are very deep.",
  "Psalms 92:5"
 ],
 [
  "And he shall bring upon them their own iniquity, and shall cut them off in their own wickedness; yea , the LORD our God shall cut them off.",
  "Psalms 94:23"
 ],
 [
  "Blessed are they that keep judgment, and he that doeth righteousness at all times.",
  "Psalms 106:3"
 ],
 [
  "He that believeth on him is not condemned: but he that believeth not is condemned already, because he hath not believed in the name of the only begotten Son of God.",
  "John 3:18"
 ],
 [
  "And not for that nation only, but that also he should gather together in one the children of God that were scattered abroad.",
  "John 11:52"
 ],
 [
  "Then the channels of waters were seen, and the foundations of the world were discovered at thy rebuke, O LORD , at the blast of the breath of thy nostrils.",
  "Psalms 18:15"
 ],
 [
  "Through faith also Sara herself received strength to conceive seed, and was delivered of a child when she was past age, because she judged him faithful who had promised.",
  "Hebrews 11:11"
 ],
 [
  "Brethren, my heart’s desire and prayer to God for Israel is, that they might be saved.",
  "Romans 10:1"
 ],
 [
  "I will praise thee with uprightness of heart, when I shall have learned thy righteous judgments.",
  "Psalms 119:7"
 ],
 [
  "O God, be not far from me: O my God, make haste for my help.",
  "Psalms 71:12"
 ],
 [
  "The LORD is great in Zion; and he is high above all the people.",
  "Psalms 99:2"
 ],
 [
  "They have seen thy goings, O God; even the goings of my God, my King, in the sanctuary.",
  "Psalms 68:24"
 ],
 [
  "But God will redeem my soul from the power of the grave: for he shall receive me. Selah.",
  "Psalms 49:15"
 ],
 [
  "Then said Jesus to them again, Peace be unto you: as my Father hath sent me, even so send I you.",
  "John 20:21"
 ],
 [
  "For the earnest expectation of the creature waiteth for the manifestation of the sons of God.",
  "Romans 8:19"
 ],
 [
  "Now also when I am old and grayheaded, O God, forsake me not; until I have shewed thy strength unto this generation, and thy power to every one that is to come.",
  "Psalms 71:18"
 ],
 [
  "Many sorrows shall be to the wicked: but he that trusteth in the LORD , mercy shall compass him about.",
  "Psalms 32:10"
 ],
 [
  "But mine eyes are unto thee, O GOD the Lord: in thee is my trust; leave not my soul destitute.",
  "Psalms 141:8"
 ],
 [
  "Save us, O LORD our God, and gather us from among the heathen, to give thanks unto thy holy name, and to triumph in thy praise.",
  "Psalms 106:47"
 ],
 [
  "For ye have need of patience, that, after ye have done the will of God, ye might receive the promise.",
  "Hebrews 10:36"
 ],
 [
  "They that trust in the LORD shall be as mount Zion, which cannot be removed, but abideth for ever.",
  "Psalms 125:1"
 ],
 [
  "Turn us, O God of our salvation, and cause thine anger toward us to cease.",
  "Psalms 85:4"
 ],
 [
  "Shew me a token for good; that they which hate me may see it , and be ashamed: because thou, LORD , hast holpen me, and comforted me.",
  "Psalms 86:17"
 ],
 [
  "Which are a shadow of things to come; but the body is of Christ.",
  "Colossians 2:17"
 ],
 [
  "How much better is it to get wisdom than gold! and to get understanding rather to be chosen than silver!",
  "Proverbs 16:16"
 ],
 [
  "Blessed is the man unto whom the LORD imputeth not iniquity, and in whose spirit there is no guile.",
  "Psalms 32:2"
 ],
 [
  "Every one that is proud in heart is an abomination to the LORD : though hand join in hand, he shall not be unpunished.",
  "Proverbs 16:5"
 ],
 [
  "Jesus answered and said unto them, This is the work of God, that ye believe on him whom he hath sent.",
  "John 6:29"
 ],
 [
  "Let them curse, but bless thou: when they arise, let them be ashamed; but let thy servant rejoice.",
  "Psalms 109:28"
 ],
 [
  "Seek the LORD , and his strength: seek his face evermore.",
  "Psalms 105:4"
 ],
 [
  "I sought the LORD , and he heard me, and delivered me from all my fears.",
  "Psalms 34:4"
 ],
 [
  "The curse of the LORD is in the house of the wicked: but he blesseth the habitation of the just.",
  "Proverbs 3:33"
 ],
 [
  "In God I will praise his word, in God I have put my trust; I will not fear what flesh can do unto me.",
  "Psalms 56:4"
 ],
 [
  "That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved.",
  "Romans 10:9"
 ],
 [
  "The fear of the LORD prolongeth days: but the years of the wicked shall be shortened.",
  "Proverbs 10:27"
 ],
 [
  "All the ways of a man are clean in his own eyes; but the LORD weigheth the spirits.",
  "Proverbs 16:2"
 ],
 [
  "I will praise thee with my whole heart: before the gods will I sing praise unto thee.",
  "Psalms 138:1"
 ],
 [
  "I will praise thee, O Lord, among the people: I will sing unto thee among the nations.",
  "Psalms 57:9"
 ],
 [
  "Blessed is the man whose strength is in thee; in whose heart are the ways of them .",
  "Psalms 84:5"
 ],
 [
  "Let the heaven and earth praise him, the seas, and every thing that moveth therein.",
  "Psalms 69:34"
 ],
 [
  "The mouth of the righteous speaketh wisdom, and his tongue talketh of judgment.",
  "Psalms 37:30"
 ],
 [
  "And without all contradiction the less is blessed of the better.",
  "Hebrews 7:7"
 ],
 [
  "The LORD also will be a refuge for the oppressed, a refuge in times of trouble.",
  "Psalms 9:9"
 ],
 [
  "Which were born, not of blood, nor of the will of the flesh, nor of the will of man, but of God.",
  "John 1:13"
 ],
 [
  "So shall the king greatly desire thy beauty: for he is thy Lord; and worship thou him.",
  "Psalms 45:11"
 ],
 [
  "The voice of the LORD divideth the flames of fire.",
  "Psalms 29:7"
 ],
 [
  "Give unto the LORD , O ye kindreds of the people, give unto the LORD glory and strength.",
  "Psalms 96:7"
 ],
 [
  "Save me, O God; for the waters are come in unto my soul.",
  "Psalms 69:1"
 ],
 [
  "Then shall the earth yield her increase; and God, even our own God, shall bless us.",
  "Psalms 67:6"
 ],
 [
  "Thou shalt keep them, O LORD , thou shalt preserve them from this generation for ever.",
  "Psalms 12:7"
 ],
 [
  "In the day when I cried thou answeredst me, and strengthenedst me with strength in my soul.",
  "Psalms 138:3"
 ],
 [
  "For it is evident that our Lord sprang out of Juda; of which tribe Moses spake nothing concerning priesthood.",
  "Hebrews 7:14"
 ],
 [
  "In the courts of the LORD’s house, in the midst of thee, O Jerusalem. Praise ye the LORD .",
  "Psalms 116:19"
 ],
 [
  "Seven times a day do I praise thee because of thy righteous judgments.",
  "Psalms 119:164"
 ],
 [
  "Blessed be the LORD for evermore. Amen, and Amen.",
  "Psalms 89:52"
 ],
 [
  "Thou art my portion, O LORD : I have said that I would keep thy words.",
  "Psalms 119:57"
 ],
 [
  "Be thou exalted, LORD , in thine own strength: so will we sing and praise thy power.",
  "Psalms 21:13"
 ],
 [
  "The king’s strength also loveth judgment; thou dost establish equity, thou executest judgment and righteousness in Jacob.",
  "Psalms 99:4"
 ],
 [
  "It is an abomination to kings to commit wickedness: for the throne is established by righteousness.",
  "Proverbs 16:12"
 ],
 [
  "He weakened my strength in the way; he shortened my days.",
  "Psalms 102:23"
 ],
 [
  "I will hear what God the LORD will speak: for he will speak peace unto his people, and to his saints: but let them not turn again to folly.",
  "Psalms 85:8"
 ],
 [
  "The sacrifice of the wicked is an abomination to the LORD : but the prayer of the upright is his delight.",
  "Proverbs 15:8"
 ],
 [
  "There is a river, the streams whereof shall make glad the city of God, the holy place of the tabernacles of the most High.",
  "Psalms 46:4"
 ],
 [
  "Ye sent unto John, and he bare witness unto the truth.",
  "John 5:33"
 ],
 [
  "The voice of the LORD is upon the waters: the God of glory thundereth: the LORD is upon many waters.",
  "Psalms 29:3"
 ],
 [
  "I will extol thee, my God, O king; and I will bless thy name for ever and ever.",
  "Psalms 145:1"
 ],
 [
  "The LORD will strengthen him upon the bed of languishing: thou wilt make all his bed in his sickness.",
  "Psalms 41:3"
 ],
 [
  "The fear of the LORD is the beginning of wisdom: a good understanding have all they that do his commandments: his praise endureth for ever.",
  "Psalms 111:10"
 ],
 [
  "If I do not remember thee, let my tongue cleave to the roof of my mouth; if I prefer not Jerusalem above my chief joy.",
  "Psalms 137:6"
 ],
 [
  "We have heard with our ears, O God, our fathers have told us, what work thou didst in their days, in the times of old.",
  "Psalms 44:1"
 ],
 [
  "Fill their faces with shame; that they may seek thy name, O LORD .",
  "Psalms 83:16"
 ],
 [
  "So ought men to love their wives as their own bodies. He that loveth his wife loveth himself.",
  "Ephesians 5:28"
 ],
 [
  "Happy is the man that findeth wisdom, and the man that getteth understanding.",
  "Proverbs 3:13"
 ],
 [
  "Let your speech be alway with grace, seasoned with salt, that ye may know how ye ought to answer every man.",
  "Colossians 4:6"
 ],
 [
  "Deliver me, O LORD , from mine enemies: I flee unto thee to hide me.",
  "Psalms 143:9"
 ],
 [
  "Not that any man hath seen the Father, save he which is of God, he hath seen the Father.",
  "John 6:46"
 ],
 [
  "Then charged he his disciples that they should tell no man that he was Jesus the Christ.",
  "Matthew 16:20"
 ],
 [
  "The mouth of strange women is a deep pit: he that is abhorred of the LORD shall fall therein.",
  "Proverbs 22:14"
 ],
 [
  "Hope deferred maketh the heart sick: but when the desire cometh, it is a tree of life.",
  "Proverbs 13:12"
 ],
 [
  "The secret of the LORD is with them that fear him; and he will shew them his covenant.",
  "Psalms 25:14"
 ],
 [
  "Arise, O LORD ; save me, O my God: for thou hast smitten all mine enemies upon the cheek bone; thou hast broken the teeth of the ungodly.",
  "Psalms 3:7"
 ],
 [
  "Blessed is that servant, whom his lord when he cometh shall find so doing.",
  "Matthew 24:46"
 ],
 [
  "O continue thy lovingkindness unto them that know thee; and thy righteousness to the upright in heart.",
  "Psalms 36:10"
 ],
 [
  "By faith Jacob, when he was a dying, blessed both the sons of Joseph; and worshipped, leaning upon the top of his staff.",
  "Hebrews 11:21"
 ],
 [
  "If we say that we have no sin, we deceive ourselves, and the truth is not in us.",
  "1 John 1:8"
 ],
 [
  "That is, that I may be comforted together with you by the mutual faith both of you and me.",
  "Romans 1:12"
 ],
 [
  "Praise him for his mighty acts: praise him according to his excellent greatness.",
  "Psalms 150:2"
 ],
 [
  "And blessed be his glorious name for ever: and let the whole earth be filled with his glory; Amen, and Amen.",
  "Psalms 72:19"
 ],
 [
  "The mouth of the just bringeth forth wisdom: but the froward tongue shall be cut out.",
  "Proverbs 10:31"
 ],
 [
  "Praise the LORD with harp: sing unto him with the psaltery and an instrument of ten strings.",
  "Psalms 33:2"
 ],
 [
  "But thou, O LORD , shalt laugh at them; thou shalt have all the heathen in derision.",
  "Psalms 59:8"
 ],
 [
  "Then said his disciples, Lord, if he sleep, he shall do well.",
  "John 11:12"
 ],
 [
  "My heart is fixed, O God, my heart is fixed: I will sing and give praise.",
  "Psalms 57:7"
 ],
 [
  "Come, ye children, hearken unto me: I will teach you the fear of the LORD .",
  "Psalms 34:11"
 ],
 [
  "Keep not thou silence, O God: hold not thy peace, and be not still, O God.",
  "Psalms 83:1"
 ],
 [
  "Behold, thou desirest truth in the inward parts: and in the hidden part thou shalt make me to know wisdom.",
  "Psalms 51:6"
 ],
 [
  "O let not the oppressed return ashamed: let the poor and needy praise thy name.",
  "Psalms 74:21"
 ],
 [
  "We know that we have passed from death unto life, because we love the brethren. He that loveth not his brother abideth in death.",
  "1 John 3:14"
 ],
 [
  "Behold, what manner of love the Father hath bestowed upon us, that we should be called the sons of God: therefore the world knoweth us not, because it knew him not.",
  "1 John 3:1"
 ],
 [
  "The just man walketh in his integrity: his children are blessed after him.",
  "Proverbs 20:7"
 ],
 [
  "The LORD trieth the righteous: but the wicked and him that loveth violence his soul hateth.",
  "Psalms 11:5"
 ],
 [
  "The works of the LORD are great, sought out of all them that have pleasure therein.",
  "Psalms 111:2"
 ],
 [
  "He hath made his wonderful works to be remembered: the LORD is gracious and full of compassion.",
  "Psalms 111:4"
 ],
 [
  "For when ye were the servants of sin, ye were free from righteousness.",
  "Romans 6:20"
 ],
 [
  "Thy vows are upon me, O God: I will render praises unto thee.",
  "Psalms 56:12"
 ],
 [
  "But thou, O LORD , shalt endure for ever; and thy remembrance unto all generations.",
  "Psalms 102:12"
 ],
 [
  "O God, the heathen are come into thine inheritance; thy holy temple have they defiled; they have laid Jerusalem on heaps.",
  "Psalms 79:1"
 ],
 [
  "Ye that fear the LORD , praise him; all ye the seed of Jacob, glorify him; and fear him, all ye the seed of Israel.",
  "Psalms 22:23"
 ],
 [
  "And my soul shall be joyful in the LORD : it shall rejoice in his salvation.",
  "Psalms 35:9"
 ],
 [
  "So we thy people and sheep of thy pasture will give thee thanks for ever: we will shew forth thy praise to all generations.",
  "Psalms 79:13"
 ],
 [
  "Come, behold the works of the LORD , what desolations he hath made in the earth.",
  "Psalms 46:8"
 ],
 [
  "And, behold, a woman of Canaan came out of the same coasts, and cried unto him, saying, Have mercy on me, O Lord, thou Son of David; my daughter is grievously vexed with a devil.",
  "Matthew 15:22"
 ],
 [
  "Which is the earnest of our inheritance until the redemption of the purchased possession, unto the praise of his glory.",
  "Ephesians 1:14"
 ],
 [
  "In whom are hid all the treasures of wisdom and knowledge.",
  "Colossians 2:3"
 ],
 [
  "Blessed are the poor in spirit: for theirs is the kingdom of heaven.",
  "Matthew 5:3"
 ],
 [
  "Wherefore receive ye one another, as Christ also received us to the glory of God.",
  "Romans 15:7"
 ],
 [
  "And came and preached peace to you which were afar off, and to them that were nigh.",
  "Ephesians 2:17"
 ],
 [
  "And might not be as their fathers, a stubborn and rebellious generation; a generation that set not their heart aright, and whose spirit was not stedfast with God.",
  "Psalms 78:8"
 ],
 [
  "O GOD the Lord, the strength of my salvation, thou hast covered my head in the day of battle.",
  "Psalms 140:7"
 ],
 [
  "The fear of man bringeth a snare: but whoso putteth his trust in the LORD shall be safe.",
  "Proverbs 29:25"
 ],
 [
  "And it shall come to pass, that in the place where it was said unto them, Ye are not my people; there shall they be called the children of the living God.",
  "Romans 9:26"
 ],
 [
  "My mouth shall speak the praise of the LORD : and let all flesh bless his holy name for ever and ever.",
  "Psalms 145:21"
 ],
 [
  "If God be glorified in him, God shall also glorify him in himself, and shall straightway glorify him.",
  "John 13:32"
 ],
 [
  "For thy lovingkindness is before mine eyes: and I have walked in thy truth.",
  "Psalms 26:3"
 ],
 [
  "He hath not dealt so with any nation: and as for his judgments, they have not known them. Praise ye the LORD .",
  "Psalms 147:20"
 ],
 [
  "This spake he, signifying by what death he should glorify God. And when he had spoken this, he saith unto him, Follow me.",
  "John 21:19"
 ],
 [
  "Have the workers of iniquity no knowledge? who eat up my people as they eat bread: they have not called upon God.",
  "Psalms 53:4"
 ],
 [
  "It is God that avengeth me, and subdueth the people under me.",
  "Psalms 18:47"
 ],
 [
  "Let Israel rejoice in him that made him: let the children of Zion be joyful in their King.",
  "Psalms 149:2"
 ],
 [
  "But the wisdom that is from above is first pure, then peaceable, gentle, and easy to be intreated, full of mercy and good fruits, without partiality, and without hypocrisy.",
  "James 3:17"
 ],
 [
  "Hear my prayer, O LORD , give ear to my supplications: in thy faithfulness answer me, and in thy righteousness.",
  "Psalms 143:1"
 ],
 [
  "Thy mercy, O LORD , is in the heavens; and thy faithfulness reacheth unto the clouds.",
  "Psalms 36:5"
 ],
 [
  "They compassed me about like bees; they are quenched as the fire of thorns: for in the name of the LORD I will destroy them.",
  "Psalms 118:12"
 ],
 [
  "In his hand are the deep places of the earth: the strength of the hills is his also.",
  "Psalms 95:4"
 ],
 [
  "O LORD God of hosts, hear my prayer: give ear, O God of Jacob. Selah.",
  "Psalms 84:8"
 ],
 [
  "O my God, I cry in the daytime, but thou hearest not; and in the night season, and am not silent.",
  "Psalms 22:2"
 ],
 [
  "For the LORD is good; his mercy is everlasting; and his truth endureth to all generations.",
  "Psalms 100:5"
 ],
 [
  "Help, LORD ; for the godly man ceaseth; for the faithful fail from among the children of men.",
  "Psalms 12:1"
 ],
 [
  "I know that the LORD will maintain the cause of the afflicted, and the right of the poor.",
  "Psalms 140:12"
 ],
 [
  "Give ear to my prayer, O God; and hide not thyself from my supplication.",
  "Psalms 55:1"
 ],
 [
  "Grant not, O LORD , the desires of the wicked: further not his wicked device; lest they exalt themselves. Selah.",
  "Psalms 140:8"
 ],
 [
  "But I am like a green olive tree in the house of God: I trust in the mercy of God for ever and ever.",
  "Psalms 52:8"
 ],
 [
  "Therefore I love thy commandments above gold; yea, above fine gold.",
  "Psalms 119:127"
 ],
 [
  "Precious in the sight of the LORD is the death of his saints.",
  "Psalms 116:15"
 ],
 [
  "For it is written, As I live, saith the Lord, every knee shall bow to me, and every tongue shall confess to God.",
  "Romans 14:11"
 ],
 [
  "Let, I pray thee, thy merciful kindness be for my comfort, according to thy word unto thy servant.",
  "Psalms 119:76"
 ],
 [
  "The rod and reproof give wisdom: but a child left to himself bringeth his mother to shame.",
  "Proverbs 29:15"
 ],
 [
  "One generation shall praise thy works to another, and shall declare thy mighty acts.",
  "Psalms 145:4"
 ],
 [
  "Judge me, O God, and plead my cause against an ungodly nation: O deliver me from the deceitful and unjust man.",
  "Psalms 43:1"
 ],
 [
  "For, lo, they lie in wait for my soul: the mighty are gathered against me; not for my transgression, nor for my sin, O LORD .",
  "Psalms 59:3"
 ],
 [
  "As smoke is driven away, so drive them away: as wax melteth before the fire, so let the wicked perish at the presence of God.",
  "Psalms 68:2"
 ],
 [
  "Arise, O God, judge the earth: for thou shalt inherit all nations.",
  "Psalms 82:8"
 ],
 [
  "But unto the Son he saith , Thy throne, O God, is for ever and ever: a sceptre of righteousness is the sceptre of thy kingdom.",
  "Hebrews 1:8"
 ],
 [
  "They stand fast for ever and ever, and are done in truth and uprightness.",
  "Psalms 111:8"
 ],
 [
  "That they may know that this is thy hand; that thou, LORD , hast done it.",
  "Psalms 109:27"
 ],
 [
  "Praise ye the LORD . Praise ye the name of the LORD ; praise him , O ye servants of the LORD .",
  "Psalms 135:1"
 ],
 [
  "The voice of rejoicing and salvation is in the tabernacles of the righteous: the right hand of the LORD doeth valiantly.",
  "Psalms 118:15"
 ],
 [
  "When he slew them, then they sought him: and they returned and enquired early after God.",
  "Psalms 78:34"
 ],
 [
  "Give unto the LORD , O ye mighty, give unto the LORD glory and strength.",
  "Psalms 29:1"
 ],
 [
  "For thou, LORD , hast made me glad through thy work: I will triumph in the works of thy hands.",
  "Psalms 92:4"
 ],
 [
  "But I will hope continually, and will yet praise thee more and more.",
  "Psalms 71:14"
 ],
 [
  "As the fining pot for silver, and the furnace for gold; so is a man to his praise.",
  "Proverbs 27:21"
 ],
 [
  "For Christ is the end of the law for righteousness to every one that believeth.",
  "Romans 10:4"
 ],
 [
  "For thou art my hope, O Lord GOD : thou art my trust from my youth.",
  "Psalms 71:5"
 ],
 [
  "And said, Where have ye laid him? They said unto him, Lord, come and see.",
  "John 11:34"
 ],
 [
  "And this is the record, that God hath given to us eternal life, and this life is in his Son.",
  "1 John 5:11"
 ],
 [
  "Of his own will begat he us with the word of truth, that we should be a kind of firstfruits of his creatures.",
  "James 1:18"
 ],
 [
  "And render unto our neighbours sevenfold into their bosom their reproach, wherewith they have reproached thee, O Lord.",
  "Psalms 79:12"
 ],
 [
  "Therefore doth my Father love me, because I lay down my life, that I might take it again.",
  "John 10:17"
 ],
 [
  "They go from strength to strength, every one of them in Zion appeareth before God.",
  "Psalms 84:7"
 ],
 [
  "Ye have heard how I said unto you, I go away, and come again unto you. If ye loved me, ye would rejoice, because I said, I go unto the Father: for my Father is greater than I.",
  "John 14:28"
 ],
 [
  "The hope of the righteous shall be gladness: but the expectation of the wicked shall perish.",
  "Proverbs 10:28"
 ],
 [
  "As the hart panteth after the water brooks, so panteth my soul after thee, O God.",
  "Psalms 42:1"
 ],
 [
  "Philip saith unto him, Lord, shew us the Father, and it sufficeth us.",
  "John 14:8"
 ],
 [
  "For a testament is of force after men are dead: otherwise it is of no strength at all while the testator liveth.",
  "Hebrews 9:17"
 ],
 [
  "There was a man sent from God, whose name was John.",
  "John 1:6"
 ],
 [
  "To the end that my glory may sing praise to thee, and not be silent. O LORD my God, I will give thanks unto thee for ever.",
  "Psalms 30:12"
 ],
 [
  "Therefore was the wrath of the LORD kindled against his people, insomuch that he abhorred his own inheritance.",
  "Psalms 106:40"
 ],
 [
  "And this is life eternal, that they might know thee the only true God, and Jesus Christ, whom thou hast sent.",
  "John 17:3"
 ],
 [
  "For a day in thy courts is better than a thousand. I had rather be a doorkeeper in the house of my God, than to dwell in the tents of wickedness.",
  "Psalms 84:10"
 ],
 [
  "These things have I spoken unto you, that my joy might remain in you, and that your joy might be full.",
  "John 15:11"
 ],
 [
  "The words of a man’s mouth are as deep waters, and the wellspring of wisdom as a flowing brook.",
  "Proverbs 18:4"
 ],
 [
  "He shall abide before God for ever: O prepare mercy and truth, which may preserve him.",
  "Psalms 61:7"
 ],
 [
  "And whatsoever ye do in word or deed, do all in the name of the Lord Jesus, giving thanks to God and the Father by him.",
  "Colossians 3:17"
 ],
 [
  "And walk in love, as Christ also hath loved us, and hath given himself for us an offering and a sacrifice to God for a sweetsmelling savour.",
  "Ephesians 5:2"
 ],
 [
  "Add iniquity unto their iniquity: and let them not come into thy righteousness.",
  "Psalms 69:27"
 ],
 [
  "Rejoice the soul of thy servant: for unto thee, O Lord, do I lift up my soul.",
  "Psalms 86:4"
 ],
 [
  "That ye may with one mind and one mouth glorify God, even the Father of our Lord Jesus Christ.",
  "Romans 15:6"
 ],
 [
  "The chariots of God are twenty thousand, even thousands of angels: the Lord is among them, as in Sinai, in the holy place .",
  "Psalms 68:17"
 ],
 [
  "Then they cry unto the LORD in their trouble, and he saveth them out of their distresses.",
  "Psalms 107:19"
 ],
 [
  "Seest thou a man wise in his own conceit? there is more hope of a fool than of him.",
  "Proverbs 26:12"
 ],
 [
  "Whosoever believeth that Jesus is the Christ is born of God: and every one that loveth him that begat loveth him also that is begotten of him.",
  "1 John 5:1"
 ],
 [
  "Our soul waiteth for the LORD : he is our help and our shield.",
  "Psalms 33:20"
 ],
 [
  "Let not your heart be troubled: ye believe in God, believe also in me.",
  "John 14:1"
 ],
 [
  "These see the works of the LORD , and his wonders in the deep.",
  "Psalms 107:24"
 ],
 [
  "Make a joyful noise unto the LORD , all the earth: make a loud noise, and rejoice, and sing praise.",
  "Psalms 98:4"
 ],
 [
  "For to this end Christ both died, and rose, and revived, that he might be Lord both of the dead and living.",
  "Romans 14:9"
 ],
 [
  "He hath delivered my soul in peace from the battle that was against me: for there were many with me.",
  "Psalms 55:18"
 ],
 [
  "For to me to live is Christ, and to die is gain.",
  "Philippians 1:21"
 ],
 [
  "But the wicked shall perish, and the enemies of the LORD shall be as the fat of lambs: they shall consume; into smoke shall they consume away.",
  "Psalms 37:20"
 ],
 [
  "For the king trusteth in the LORD , and through the mercy of the most High he shall not be moved.",
  "Psalms 21:7"
 ],
 [
  "The heaven, even the heavens, are the LORD’s : but the earth hath he given to the children of men.",
  "Psalms 115:16"
 ],
 [
  "In Judah is God known: his name is great in Israel.",
  "Psalms 76:1"
 ],
 [
  "The fear of the LORD is the beginning of wisdom: and the knowledge of the holy is understanding.",
  "Proverbs 9:10"
 ],
 [
  "O my God, make them like a wheel; as the stubble before the wind.",
  "Psalms 83:13"
 ],
 [
  "And therefore it was imputed to him for righteousness.",
  "Romans 4:22"
 ],
 [
  "But when he saw the wind boisterous, he was afraid; and beginning to sink, he cried, saying, Lord, save me.",
  "Matthew 14:30"
 ],
 [
  "I know, O LORD , that thy judgments are right, and that thou in faithfulness hast afflicted me.",
  "Psalms 119:75"
 ],
 [
  "Depart from me, all ye workers of iniquity; for the LORD hath heard the voice of my weeping.",
  "Psalms 6:8"
 ],
 [
  "For the word of the LORD is right; and all his works are done in truth.",
  "Psalms 33:4"
 ],
 [
  "Hath God forgotten to be gracious? hath he in anger shut up his tender mercies? Selah.",
  "Psalms 77:9"
 ],
 [
  "I cried unto God with my voice, even unto God with my voice; and he gave ear unto me.",
  "Psalms 77:1"
 ],
 [
  "Buy the truth, and sell it not; also wisdom, and instruction, and understanding.",
  "Proverbs 23:23"
 ],
 [
  "All thy works shall praise thee, O LORD ; and thy saints shall bless thee.",
  "Psalms 145:10"
 ],
 [
  "For whatsoever is born of God overcometh the world: and this is the victory that overcometh the world, even our faith.",
  "1 John 5:4"
 ],
 [
  "I hate and abhor lying: but thy law do I love.",
  "Psalms 119:163"
 ],
 [
  "For my brethren and companions’ sakes, I will now say, Peace be within thee.",
  "Psalms 122:8"
 ],
 [
  "Blessed are they that keep his testimonies, and that seek him with the whole heart.",
  "Psalms 119:2"
 ],
 [
  "Now are we sure that thou knowest all things, and needest not that any man should ask thee: by this we believe that thou camest forth from God.",
  "John 16:30"
 ],
 [
  "But go ye and learn what that meaneth, I will have mercy, and not sacrifice: for I am not come to call the righteous, but sinners to repentance.",
  "Matthew 9:13"
 ],
 [
  "Thy testimonies are very sure: holiness becometh thine house, O LORD , for ever.",
  "Psalms 93:5"
 ],
 [
  "Blessed are the merciful: for they shall obtain mercy.",
  "Matthew 5:7"
 ],
 [
  "For this was a statute for Israel, and a law of the God of Jacob.",
  "Psalms 81:4"
 ],
 [
  "The LORD looked down from heaven upon the children of men, to see if there were any that did understand, and seek God.",
  "Psalms 14:2"
 ],
 [
  "Hear me, O LORD ; for thy lovingkindness is good: turn unto me according to the multitude of thy tender mercies.",
  "Psalms 69:16"
 ],
 [
  "Princes shall come out of Egypt; Ethiopia shall soon stretch out her hands unto God.",
  "Psalms 68:31"
 ],
 [
  "I will worship toward thy holy temple, and praise thy name for thy lovingkindness and for thy truth: for thou hast magnified thy word above all thy name.",
  "Psalms 138:2"
 ],
 [
  "And we have known and believed the love that God hath to us. God is love; and he that dwelleth in love dwelleth in God, and God in him.",
  "1 John 4:16"
 ],
 [
  "To him that stretched out the earth above the waters: for his mercy endureth for ever.",
  "Psalms 136:6"
 ],
 [
  "Remember, O LORD , thy tender mercies and thy lovingkindnesses; for they have been ever of old.",
  "Psalms 25:6"
 ],
 [
  "For the righteous LORD loveth righteousness; his countenance doth behold the upright.",
  "Psalms 11:7"
 ],
 [
  "Give the king thy judgments, O God, and thy righteousness unto the king’s son.",
  "Psalms 72:1"
 ],
 [
  "And hath redeemed us from our enemies: for his mercy endureth for ever.",
  "Psalms 136:24"
 ],
 [
  "Lord, hear my voice: let thine ears be attentive to the voice of my supplications.",
  "Psalms 130:2"
 ],
 [
  "I was dumb with silence, I held my peace, even from good; and my sorrow was stirred.",
  "Psalms 39:2"
 ],
 [
  "Then Jesus answered and said unto her, O woman, great is thy faith: be it unto thee even as thou wilt. And her daughter was made whole from that very hour.",
  "Matthew 15:28"
 ],
 [
  "Blessed are they which are persecuted for righteousness’ sake: for theirs is the kingdom of heaven.",
  "Matthew 5:10"
 ],
 [
  "But Jesus turned him about, and when he saw her, he said, Daughter, be of good comfort; thy faith hath made thee whole. And the woman was made whole from that hour.",
  "Matthew 9:22"
 ],
 [
  "He that is void of wisdom despiseth his neighbour: but a man of understanding holdeth his peace.",
  "Proverbs 11:12"
 ],
 [
  "There were they in great fear, where no fear was: for God hath scattered the bones of him that encampeth against thee: thou hast put them to shame, because God hath despised them.",
  "Psalms 53:5"
 ],
 [
  "Let us draw near with a true heart in full assurance of faith, having our hearts sprinkled from an evil conscience, and our bodies washed with pure water.",
  "Hebrews 10:22"
 ],
 [
  "For the law of the Spirit of life in Christ Jesus hath made me free from the law of sin and death.",
  "Romans 8:2"
 ],
 [
  "The face of the LORD is against them that do evil, to cut off the remembrance of them from the earth.",
  "Psalms 34:16"
 ],
 [
  "Give her of the fruit of her hands; and let her own works praise her in the gates.",
  "Proverbs 31:31"
 ],
 [
  "Let another man praise thee, and not thine own mouth; a stranger, and not thine own lips.",
  "Proverbs 27:2"
 ],
 [
  "The glory of the LORD shall endure for ever: the LORD shall rejoice in his works.",
  "Psalms 104:31"
 ],
 [
  "This shall be written for the generation to come: and the people which shall be created shall praise the LORD .",
  "Psalms 102:18"
 ],
 [
  "Dearly beloved, avenge not yourselves, but rather give place unto wrath: for it is written, Vengeance is mine; I will repay, saith the Lord.",
  "Romans 12:19"
 ],
 [
  "He trusted on the LORD that he would deliver him: let him deliver him, seeing he delighted in him.",
  "Psalms 22:8"
 ],
 [
  "Therefore, when he was gone out, Jesus said, Now is the Son of man glorified, and God is glorified in him.",
  "John 13:31"
 ],
 [
  "What then? notwithstanding, every way, whether in pretence, or in truth, Christ is preached; and I therein do rejoice, yea, and will rejoice.",
  "Philippians 1:18"
 ],
 [
  "The next day John seeth Jesus coming unto him, and saith, Behold the Lamb of God, which taketh away the sin of the world.",
  "John 1:29"
 ],
 [
  "Thou shalt destroy them that speak leasing: the LORD will abhor the bloody and deceitful man.",
  "Psalms 5:6"
 ],
 [
  "Give ear to my words, O LORD , consider my meditation.",
  "Psalms 5:1"
 ],
 [
  "Lift up your hands in the sanctuary, and bless the LORD .",
  "Psalms 134:2"
 ],
 [
  "For in that he died, he died unto sin once: but in that he liveth, he liveth unto God.",
  "Romans 6:10"
 ],
 [
  "To execute upon them the judgment written: this honour have all his saints. Praise ye the LORD .",
  "Psalms 149:9"
 ],
 [
  "Our God shall come, and shall not keep silence: a fire shall devour before him, and it shall be very tempestuous round about him.",
  "Psalms 50:3"
 ],
 [
  "For in the resurrection they neither marry, nor are given in marriage, but are as the angels of God in heaven.",
  "Matthew 22:30"
 ],
 [
  "Wait on the LORD : be of good courage, and he shall strengthen thine heart: wait, I say, on the LORD .",
  "Psalms 27:14"
 ],
 [
  "And saying, Lord, my servant lieth at home sick of the palsy, grievously tormented.",
  "Matthew 8:6"
 ],
 [
  "Favour is deceitful, and beauty is vain: but a woman that feareth the LORD , she shall be praised.",
  "Proverbs 31:30"
 ],
 [
  "And in thy majesty ride prosperously because of truth and meekness and righteousness; and thy right hand shall teach thee terrible things.",
  "Psalms 45:4"
 ],
 [
  "Let Israel hope in the LORD from henceforth and for ever.",
  "Psalms 131:3"
 ],
 [
  "Who is this King of glory? The LORD strong and mighty, the LORD mighty in battle.",
  "Psalms 24:8"
 ],
 [
  "The LORD knoweth the days of the upright: and their inheritance shall be for ever.",
  "Psalms 37:18"
 ],
 [
  "But as for me, I will come into thy house in the multitude of thy mercy: and in thy fear will I worship toward thy holy temple.",
  "Psalms 5:7"
 ],
 [
  "Make haste , O God, to deliver me; make haste to help me, O LORD .",
  "Psalms 70:1"
 ],
 [
  "By this we know that we love the children of God, when we love God, and keep his commandments.",
  "1 John 5:2"
 ],
 [
  "Ye do the deeds of your father. Then said they to him, We be not born of fornication; we have one Father, even God.",
  "John 8:41"
 ],
 [
  "Behold, I have longed after thy precepts: quicken me in thy righteousness.",
  "Psalms 119:40"
 ],
 [
  "Fulfil ye my joy, that ye be likeminded, having the same love, being of one accord, of one mind.",
  "Philippians 2:2"
 ],
 [
  "So that a man shall say, Verily there is a reward for the righteous: verily he is a God that judgeth in the earth.",
  "Psalms 58:11"
 ],
 [
  "Ye that fear the LORD , trust in the LORD : he is their help and their shield.",
  "Psalms 115:11"
 ],
 [
  "For sin shall not have dominion over you: for ye are not under the law, but under grace.",
  "Romans 6:14"
 ],
 [
  "The LORD will preserve him, and keep him alive; and he shall be blessed upon the earth: and thou wilt not deliver him unto the will of his enemies.",
  "Psalms 41:2"
 ],
 [
  "Let thy fountain be blessed: and rejoice with the wife of thy youth.",
  "Proverbs 5:18"
 ],
 [
  "And because I tell you the truth, ye believe me not.",
  "John 8:45"
 ],
 [
  "The LORD possessed me in the beginning of his way, before his works of old.",
  "Proverbs 8:22"
 ],
 [
  "Great are thy tender mercies, O LORD : quicken me according to thy judgments.",
  "Psalms 119:156"
 ],
 [
  "And she said, Truth, Lord: yet the dogs eat of the crumbs which fall from their masters’ table.",
  "Matthew 15:27"
 ],
 [
  "And they that know thy name will put their trust in thee: for thou, LORD , hast not forsaken them that seek thee.",
  "Psalms 9:10"
 ],
 [
  "But he that doeth truth cometh to the light, that his deeds may be made manifest, that they are wrought in God.",
  "John 3:21"
 ],
 [
  "Thy righteousness also, O God, is very high, who hast done great things: O God, who is like unto thee!",
  "Psalms 71:19"
 ],
 [
  "Take heed, brethren, lest there be in any of you an evil heart of unbelief, in departing from the living God.",
  "Hebrews 3:12"
 ],
 [
  "The floods have lifted up, O LORD , the floods have lifted up their voice; the floods lift up their waves.",
  "Psalms 93:3"
 ],
 [
  "Salute Andronicus and Junia, my kinsmen, and my fellowprisoners, who are of note among the apostles, who also were in Christ before me.",
  "Romans 16:7"
 ],
 [
  "Seeing then that we have a great high priest, that is passed into the heavens, Jesus the Son of God, let us hold fast our profession.",
  "Hebrews 4:14"
 ],
 [
  "With trumpets and sound of cornet make a joyful noise before the LORD , the King.",
  "Psalms 98:6"
 ],
 [
  "Now faith is the substance of things hoped for, the evidence of things not seen.",
  "Hebrews 11:1"
 ],
 [
  "The fear of the LORD is clean, enduring for ever: the judgments of the LORD are true and righteous altogether.",
  "Psalms 19:9"
 ],
 [
  "The LORD shall reign for ever, even thy God, O Zion, unto all generations. Praise ye the LORD .",
  "Psalms 146:10"
 ],
 [
  "Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost.",
  "Romans 15:13"
 ],
 [
  "O send out thy light and thy truth: let them lead me; let them bring me unto thy holy hill, and to thy tabernacles.",
  "Psalms 43:3"
 ],
 [
  "Yea, and if I be offered upon the sacrifice and service of your faith, I joy, and rejoice with you all.",
  "Philippians 2:17"
 ],
 [
  "Be merciful unto me, O God: for man would swallow me up; he fighting daily oppresseth me.",
  "Psalms 56:1"
 ],
 [
  "So that we may boldly say, The Lord is my helper, and I will not fear what man shall do unto me.",
  "Hebrews 13:6"
 ],
 [
  "Forsake her not, and she shall preserve thee: love her, and she shall keep thee.",
  "Proverbs 4:6"
 ],
 [
  "And as Esaias said before, Except the Lord of Sabaoth had left us a seed, we had been as Sodoma, and been made like unto Gomorrha.",
  "Romans 9:29"
 ],
 [
  "Then the lord of that servant was moved with compassion, and loosed him, and forgave him the debt.",
  "Matthew 18:27"
 ],
 [
  "Wisdom is the principal thing; therefore get wisdom: and with all thy getting get understanding.",
  "Proverbs 4:7"
 ],
 [
  "Now when the centurion, and they that were with him, watching Jesus, saw the earthquake, and those things that were done, they feared greatly, saying, Truly this was the Son of God.",
  "Matthew 27:54"
 ],
 [
  "It is written in the prophets, And they shall be all taught of God. Every man therefore that hath heard, and hath learned of the Father, cometh unto me.",
  "John 6:45"
 ],
 [
  "What shall we say then? That the Gentiles, which followed not after righteousness, have attained to righteousness, even the righteousness which is of faith.",
  "Romans 9:30"
 ],
 [
  "His lord said unto him, Well done, good and faithful servant; thou hast been faithful over a few things, I will make thee ruler over many things: enter thou into the joy of thy lord.",
  "Matthew 25:23"
 ],
 [
  "Lest mine enemy say, I have prevailed against him; and those that trouble me rejoice when I am moved.",
  "Psalms 13:4"
 ],
 [
  "And Thomas answered and said unto him, My Lord and my God.",
  "John 20:28"
 ],
 [
  "Because that he remembered not to shew mercy, but persecuted the poor and needy man, that he might even slay the broken in heart.",
  "Psalms 109:16"
 ],
 [
  "They also that dwell in the uttermost parts are afraid at thy tokens: thou makest the outgoings of the morning and evening to rejoice.",
  "Psalms 65:8"
 ],
 [
  "Out of the mouth of babes and sucklings hast thou ordained strength because of thine enemies, that thou mightest still the enemy and the avenger.",
  "Psalms 8:2"
 ],
 [
  "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.",
  "John 14:27"
 ],
 [
  "God is the LORD , which hath shewed us light: bind the sacrifice with cords, even unto the horns of the altar.",
  "Psalms 118:27"
 ],
 [
  "The fining pot is for silver, and the furnace for gold: but the LORD trieth the hearts.",
  "Proverbs 17:3"
 ],
 [
  "Lord, thou hast been our dwelling place in all generations.",
  "Psalms 90:1"
 ],
 [
  "And when he had sent the multitudes away, he went up into a mountain apart to pray: and when the evening was come, he was there alone.",
  "Matthew 14:23"
 ],
 [
  "Beautiful for situation, the joy of the whole earth, is mount Zion, on the sides of the north, the city of the great King.",
  "Psalms 48:2"
 ],
 [
  "For the LORD knoweth the way of the righteous: but the way of the ungodly shall perish.",
  "Psalms 1:6"
 ],
 [
  "Jesus Christ the same yesterday, and to day, and for ever.",
  "Hebrews 13:8"
 ],
 [
  "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
  "Matthew 6:33"
 ],
 [
  "To him that by wisdom made the heavens: for his mercy endureth for ever.",
  "Psalms 136:5"
 ],
 [
  "And being warned of God in a dream that they should not return to Herod, they departed into their own country another way.",
  "Matthew 2:12"
 ],
 [
  "And of thy mercy cut off mine enemies, and destroy all them that afflict my soul: for I am thy servant.",
  "Psalms 143:12"
 ],
 [
  "For, lo, thine enemies, O LORD , for, lo, thine enemies shall perish; all the workers of iniquity shall be scattered.",
  "Psalms 92:9"
 ],
 [
  "Righteousness exalteth a nation: but sin is a reproach to any people.",
  "Proverbs 14:34"
 ],
 [
  "And the God of peace shall bruise Satan under your feet shortly. The grace of our Lord Jesus Christ be with you. Amen.",
  "Romans 16:20"
 ],
 [
  "Yea, they shall sing in the ways of the LORD : for great is the glory of the LORD .",
  "Psalms 138:5"
 ],
 [
  "But without faith it is impossible to please him : for he that cometh to God must believe that he is, and that he is a rewarder of them that diligently seek him.",
  "Hebrews 11:6"
 ],
 [
  "Give unto the LORD the glory due unto his name: bring an offering, and come into his courts.",
  "Psalms 96:8"
 ],
 [
  "Through mighty signs and wonders, by the power of the Spirit of God; so that from Jerusalem, and round about unto Illyricum, I have fully preached the gospel of Christ.",
  "Romans 15:19"
 ],
 [
  "LORD , what is man, that thou takest knowledge of him! or the son of man, that thou makest account of him!",
  "Psalms 144:3"
 ],
 [
  "Whoso offereth praise glorifieth me: and to him that ordereth his conversation aright will I shew the salvation of God.",
  "Psalms 50:23"
 ],
 [
  "For even Christ pleased not himself; but, as it is written, The reproaches of them that reproached thee fell on me.",
  "Romans 15:3"
 ],
 [
  "Verily, verily, I say unto you, The hour is coming, and now is, when the dead shall hear the voice of the Son of God: and they that hear shall live.",
  "John 5:25"
 ],
 [
  "Shall they escape by iniquity? in thine anger cast down the people, O God.",
  "Psalms 56:7"
 ],
 [
  "Come, let us take our fill of love until the morning: let us solace ourselves with loves.",
  "Proverbs 7:18"
 ],
 [
  "So Christ was once offered to bear the sins of many; and unto them that look for him shall he appear the second time without sin unto salvation.",
  "Hebrews 9:28"
 ],
 [
  "Hear my voice according unto thy lovingkindness: O LORD , quicken me according to thy judgment.",
  "Psalms 119:149"
 ],
 [
  "So then they that are in the flesh cannot please God.",
  "Romans 8:8"
 ],
 [
  "Have mercy upon me, O LORD ; for I am weak: O LORD , heal me; for my bones are vexed.",
  "Psalms 6:2"
 ],
 [
  "For I bear them record that they have a zeal of God, but not according to knowledge.",
  "Romans 10:2"
 ],
 [
  "Who knowing the judgment of God, that they which commit such things are worthy of death, not only do the same, but have pleasure in them that do them.",
  "Romans 1:32"
 ],
 [
  "For he saith to Moses, I will have mercy on whom I will have mercy, and I will have compassion on whom I will have compassion.",
  "Romans 9:15"
 ],
 [
  "Deliver my soul, O LORD , from lying lips, and from a deceitful tongue.",
  "Psalms 120:2"
 ],
 [
  "O turn unto me, and have mercy upon me; give thy strength unto thy servant, and save the son of thine handmaid.",
  "Psalms 86:16"
 ],
 [
  "Our help is in the name of the LORD , who made heaven and earth.",
  "Psalms 124:8"
 ],
 [
  "Let her be as the loving hind and pleasant roe; let her breasts satisfy thee at all times; and be thou ravished always with her love.",
  "Proverbs 5:19"
 ],
 [
  "The hills melted like wax at the presence of the LORD , at the presence of the Lord of the whole earth.",
  "Psalms 97:5"
 ],
 [
  "But now they desire a better country , that is, an heavenly: wherefore God is not ashamed to be called their God: for he hath prepared for them a city.",
  "Hebrews 11:16"
 ],
 [
  "Praise him with the sound of the trumpet: praise him with the psaltery and harp.",
  "Psalms 150:3"
 ],
 [
  "Now no chastening for the present seemeth to be joyous, but grievous: nevertheless afterward it yieldeth the peaceable fruit of righteousness unto them which are exercised thereby.",
  "Hebrews 12:11"
 ],
 [
  "Come and hear, all ye that fear God, and I will declare what he hath done for my soul.",
  "Psalms 66:16"
 ],
 [
  "The LORD is thy keeper: the LORD is thy shade upon thy right hand.",
  "Psalms 121:5"
 ],
 [
  "The LORD is gracious, and full of compassion; slow to anger, and of great mercy.",
  "Psalms 145:8"
 ],
 [
  "For thy mercy is great unto the heavens, and thy truth unto the clouds.",
  "Psalms 57:10"
 ],
 [
  "They drop upon the pastures of the wilderness: and the little hills rejoice on every side.",
  "Psalms 65:12"
 ],
 [
  "Salvation belongeth unto the LORD : thy blessing is upon thy people. Selah.",
  "Psalms 3:8"
 ],
 [
  "The wicked worketh a deceitful work: but to him that soweth righteousness shall be a sure reward.",
  "Proverbs 11:18"
 ],
 [
  "For thou shalt heap coals of fire upon his head, and the LORD shall reward thee.",
  "Proverbs 25:22"
 ],
 [
  "Who giveth food to all flesh: for his mercy endureth for ever.",
  "Psalms 136:25"
 ],
 [
  "The north and the south thou hast created them: Tabor and Hermon shall rejoice in thy name.",
  "Psalms 89:12"
 ],
 [
  "Wherefore should the heathen say, Where is their God? let him be known among the heathen in our sight by the revenging of the blood of thy servants which is shed.",
  "Psalms 79:10"
 ],
 [
  "Praise ye the LORD . Blessed is the man that feareth the LORD , that delighteth greatly in his commandments.",
  "Psalms 112:1"
 ],
 [
  "Neither do they which go by say, The blessing of the LORD be upon you: we bless you in the name of the LORD .",
  "Psalms 129:8"
 ],
 [
  "Then they cried unto the LORD in their trouble, and he saved them out of their distresses.",
  "Psalms 107:13"
 ],
 [
  "For God commanded, saying, Honour thy father and mother: and, He that curseth father or mother, let him die the death.",
  "Matthew 15:4"
 ],
 [
  "Let the words of my mouth, and the meditation of my heart, be acceptable in thy sight, O LORD , my strength, and my redeemer.",
  "Psalms 19:14"
 ],
 [
  "Likewise reckon ye also yourselves to be dead indeed unto sin, but alive unto God through Jesus Christ our Lord.",
  "Romans 6:11"
 ],
 [
  "The LORD is righteous: he hath cut asunder the cords of the wicked.",
  "Psalms 129:4"
 ],
 [
  "And to know the love of Christ, which passeth knowledge, that ye might be filled with all the fulness of God.",
  "Ephesians 3:19"
 ],
 [
  "And the multitude rebuked them, because they should hold their peace: but they cried the more, saying, Have mercy on us, O Lord, thou Son of David.",
  "Matthew 20:31"
 ],
 [
  "Remember not the sins of my youth, nor my transgressions: according to thy mercy remember thou me for thy goodness’ sake, O LORD .",
  "Psalms 25:7"
 ],
 [
  "How excellent is thy lovingkindness, O God! therefore the children of men put their trust under the shadow of thy wings.",
  "Psalms 36:7"
 ],
 [
  "Jesus answered and said unto him, If a man love me, he will keep my words: and my Father will love him, and we will come unto him, and make our abode with him.",
  "John 14:23"
 ],
 [
  "By faith Joseph, when he died, made mention of the departing of the children of Israel; and gave commandment concerning his bones.",
  "Hebrews 11:22"
 ],
 [
  "Accounting that God was able to raise him up, even from the dead; from whence also he received him in a figure.",
  "Hebrews 11:19"
 ],
 [
  "Blessed are ye, when men shall revile you, and persecute you , and shall say all manner of evil against you falsely, for my sake.",
  "Matthew 5:11"
 ],
 [
  "Look upon mine affliction and my pain; and forgive all my sins.",
  "Psalms 25:18"
 ],
 [
  "For he that is entered into his rest, he also hath ceased from his own works, as God did from his.",
  "Hebrews 4:10"
 ],
 [
  "But if ye had known what this meaneth, I will have mercy, and not sacrifice, ye would not have condemned the guiltless.",
  "Matthew 12:7"
 ],
 [
  "I will praise the name of God with a song, and will magnify him with thanksgiving.",
  "Psalms 69:30"
 ],
 [
  "Thou hast set up the right hand of his adversaries; thou hast made all his enemies to rejoice.",
  "Psalms 89:42"
 ],
 [
  "Peace be to the brethren, and love with faith, from God the Father and the Lord Jesus Christ.",
  "Ephesians 6:23"
 ],
 [
  "Sing unto the LORD with the harp; with the harp, and the voice of a psalm.",
  "Psalms 98:5"
 ],
 [
  "Let them shout for joy, and be glad, that favour my righteous cause: yea, let them say continually, Let the LORD be magnified, which hath pleasure in the prosperity of his servant.",
  "Psalms 35:27"
 ],
 [
  "He is ever merciful, and lendeth; and his seed is blessed.",
  "Psalms 37:26"
 ],
 [
  "The centurion answered and said, Lord, I am not worthy that thou shouldest come under my roof: but speak the word only, and my servant shall be healed.",
  "Matthew 8:8"
 ],
 [
  "For if, when we were enemies, we were reconciled to God by the death of his Son, much more, being reconciled, we shall be saved by his life.",
  "Romans 5:10"
 ],
 [
  "Then was our mouth filled with laughter, and our tongue with singing: then said they among the heathen, The LORD hath done great things for them.",
  "Psalms 126:2"
 ],
 [
  "Because of the house of the LORD our God I will seek thy good.",
  "Psalms 122:9"
 ],
 [
  "Get wisdom, get understanding: forget it not; neither decline from the words of my mouth.",
  "Proverbs 4:5"
 ],
 [
  "I shall not die, but live, and declare the works of the LORD .",
  "Psalms 118:17"
 ],
 [
  "Let them praise thy great and terrible name; for it is holy.",
  "Psalms 99:3"
 ],
 [
  "Return, O LORD , how long? and let it repent thee concerning thy servants.",
  "Psalms 90:13"
 ],
 [
  "And the multitudes that went before, and that followed, cried, saying, Hosanna to the Son of David: Blessed is he that cometh in the name of the Lord; Hosanna in the highest.",
  "Matthew 21:9"
 ],
 [
  "God having provided some better thing for us, that they without us should not be made perfect.",
  "Hebrews 11:40"
 ],
 [
  "Clouds and darkness are round about him: righteousness and judgment are the habitation of his throne.",
  "Psalms 97:2"
 ],
 [
  "And if by grace, then is it no more of works: otherwise grace is no more grace. But if it be of works, then is it no more grace: otherwise work is no more work.",
  "Romans 11:6"
 ],
 [
  "Not as though I had already attained, either were already perfect: but I follow after, if that I may apprehend that for which also I am apprehended of Christ Jesus.",
  "Philippians 3:12"
 ],
 [
  "That ye be not slothful, but followers of them who through faith and patience inherit the promises.",
  "Hebrews 6:12"
 ],
 [
  "I love the LORD , because he hath heard my voice and my supplications.",
  "Psalms 116:1"
 ],
 [
  "I have not written unto you because ye know not the truth, but because ye know it, and that no lie is of the truth.",
  "1 John 2:21"
 ],
 [
  "Which forsaketh the guide of her youth, and forgetteth the covenant of her God.",
  "Proverbs 2:17"
 ],
 [
  "Blessed is he that considereth the poor: the LORD will deliver him in time of trouble.",
  "Psalms 41:1"
 ],
 [
  "These things have I written unto you that believe on the name of the Son of God; that ye may know that ye have eternal life, and that ye may believe on the name of the Son of God.",
  "1 John 5:13"
 ],
 [
  "The heart of her husband doth safely trust in her, so that he shall have no need of spoil.",
  "Proverbs 31:11"
 ],
 [
  "A just weight and balance are the LORD’s : all the weights of the bag are his work.",
  "Proverbs 16:11"
 ],
 [
  "Say not thou, I will recompense evil; but wait on the LORD , and he shall save thee.",
  "Proverbs 20:22"
 ],
 [
  "Therefore we are buried with him by baptism into death: that like as Christ was raised up from the dead by the glory of the Father, even so we also should walk in newness of life.",
  "Romans 6:4"
 ],
 [
  "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.",
  "Romans 8:28"
 ],
 [
  "And when he was come into the house, the blind men came to him: and Jesus saith unto them, Believe ye that I am able to do this? They said unto him, Yea, Lord.",
  "Matthew 9:28"
 ],
 [
  "God setteth the solitary in families: he bringeth out those which are bound with chains: but the rebellious dwell in a dry land .",
  "Psalms 68:6"
 ],
 [
  "Behold, God is mine helper: the Lord is with them that uphold my soul.",
  "Psalms 54:4"
 ],
 [
  "His seed shall be mighty upon earth: the generation of the upright shall be blessed.",
  "Psalms 112:2"
 ],
 [
  "The LORD redeemeth the soul of his servants: and none of them that trust in him shall be desolate.",
  "Psalms 34:22"
 ],
 [
  "The moon and stars to rule by night: for his mercy endureth for ever.",
  "Psalms 136:9"
 ],
 [
  "For indeed he was sick nigh unto death: but God had mercy on him; and not on him only, but on me also, lest I should have sorrow upon sorrow.",
  "Philippians 2:27"
 ],
 [
  "And when Jesus departed thence, two blind men followed him, crying, and saying, Thou Son of David, have mercy on us.",
  "Matthew 9:27"
 ],
 [
  "O give thanks unto the LORD ; call upon his name: make known his deeds among the people.",
  "Psalms 105:1"
 ],
 [
  "Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.",
  "John 14:6"
 ],
 [
  "Have all the workers of iniquity no knowledge? who eat up my people as they eat bread, and call not upon the LORD .",
  "Psalms 14:4"
 ],
 [
  "They shall come, and shall declare his righteousness unto a people that shall be born, that he hath done this .",
  "Psalms 22:31"
 ],
 [
  "The hoary head is a crown of glory, if it be found in the way of righteousness.",
  "Proverbs 16:31"
 ],
 [
  "And ye shall know the truth, and the truth shall make you free.",
  "John 8:32"
 ],
 [
  "He that walketh in his uprightness feareth the LORD : but he that is perverse in his ways despiseth him.",
  "Proverbs 14:2"
 ],
 [
  "Thou hast thrust sore at me that I might fall: but the LORD helped me.",
  "Psalms 118:13"
 ],
 [
  "He hath dispersed, he hath given to the poor; his righteousness endureth for ever; his horn shall be exalted with honour.",
  "Psalms 112:9"
 ],
 [
  "Then they cry unto the LORD in their trouble, and he bringeth them out of their distresses.",
  "Psalms 107:28"
 ],
 [
  "The LORD liveth; and blessed be my rock; and let the God of my salvation be exalted.",
  "Psalms 18:46"
 ],
 [
  "Thou visitest the earth, and waterest it: thou greatly enrichest it with the river of God, which is full of water: thou preparest them corn, when thou hast so provided for it.",
  "Psalms 65:9"
 ],
 [
  "For whoso findeth me findeth life, and shall obtain favour of the LORD .",
  "Proverbs 8:35"
 ],
 [
  "Lord, how long wilt thou look on? rescue my soul from their destructions, my darling from the lions.",
  "Psalms 35:17"
 ],
 [
  "For this God is our God for ever and ever: he will be our guide even unto death.",
  "Psalms 48:14"
 ],
 [
  "I will call upon the LORD , who is worthy to be praised: so shall I be saved from mine enemies.",
  "Psalms 18:3"
 ],
 [
  "When righteous men do rejoice, there is great glory: but when the wicked rise, a man is hidden.",
  "Proverbs 28:12"
 ],
 [
  "Blessed be the name of the LORD from this time forth and for evermore.",
  "Psalms 113:2"
 ],
 [
  "But I have all, and abound: I am full, having received of Epaphroditus the things which were sent from you, an odour of a sweet smell, a sacrifice acceptable, wellpleasing to God.",
  "Philippians 4:18"
 ],
 [
  "Because the creature itself also shall be delivered from the bondage of corruption into the glorious liberty of the children of God.",
  "Romans 8:21"
 ],
 [
  "Simon Peter said unto him, Lord, whither goest thou? Jesus answered him, Whither I go, thou canst not follow me now; but thou shalt follow me afterwards.",
  "John 13:36"
 ],
 [
  "Shall not God search this out? for he knoweth the secrets of the heart.",
  "Psalms 44:21"
 ],
 [
  "The way of the wicked is an abomination unto the LORD : but he loveth him that followeth after righteousness.",
  "Proverbs 15:9"
 ],
 [
  "And said unto the woman, Now we believe, not because of thy saying: for we have heard him ourselves, and know that this is indeed the Christ, the Saviour of the world.",
  "John 4:42"
 ],
 [
  "So also Christ glorified not himself to be made an high priest; but he that said unto him, Thou art my Son, to day have I begotten thee.",
  "Hebrews 5:5"
 ],
 [
  "Bless the LORD , all his works in all places of his dominion: bless the LORD , O my soul.",
  "Psalms 103:22"
 ],
 [
  "For we are his workmanship, created in Christ Jesus unto good works, which God hath before ordained that we should walk in them.",
  "Ephesians 2:10"
 ],
 [
  "Let them praise the name of the LORD : for his name alone is excellent; his glory is above the earth and heaven.",
  "Psalms 148:13"
 ],
 [
  "Be not wise in thine own eyes: fear the LORD , and depart from evil.",
  "Proverbs 3:7"
 ],
 [
  "And of his fulness have all we received, and grace for grace.",
  "John 1:16"
 ],
 [
  "In God will I praise his word: in the LORD will I praise his word.",
  "Psalms 56:10"
 ],
 [
  "Rejoice in the LORD , O ye righteous: for praise is comely for the upright.",
  "Psalms 33:1"
 ],
 [
  "Praise ye the LORD . O give thanks unto the LORD ; for he is good: for his mercy endureth for ever.",
  "Psalms 106:1"
 ],
 [
  "Wherewith thine enemies have reproached, O LORD ; wherewith they have reproached the footsteps of thine anointed.",
  "Psalms 89:51"
 ],
 [
  "So then every one of us shall give account of himself to God.",
  "Romans 14:12"
 ],
 [
  "But unto every one of us is given grace according to the measure of the gift of Christ.",
  "Ephesians 4:7"
 ],
 [
  "Who is this King of glory? The LORD of hosts, he is the King of glory. Selah.",
  "Psalms 24:10"
 ],
 [
  "Thou art my hiding place and my shield: I hope in thy word.",
  "Psalms 119:114"
 ],
 [
  "Be afflicted, and mourn, and weep: let your laughter be turned to mourning, and your joy to heaviness.",
  "James 4:9"
 ],
 [
  "As for such as turn aside unto their crooked ways, the LORD shall lead them forth with the workers of iniquity: but peace shall be upon Israel.",
  "Psalms 125:5"
 ],
 [
  "Out of the depths have I cried unto thee, O LORD .",
  "Psalms 130:1"
 ],
 [
  "Accept, I beseech thee, the freewill offerings of my mouth, O LORD , and teach me thy judgments.",
  "Psalms 119:108"
 ],
 [
  "But thou, O LORD , art a shield for me; my glory, and the lifter up of mine head.",
  "Psalms 3:3"
 ],
 [
  "My voice shalt thou hear in the morning, O LORD ; in the morning will I direct my prayer unto thee, and will look up.",
  "Psalms 5:3"
 ],
 [
  "Wherefore putting away lying, speak every man truth with his neighbour: for we are members one of another.",
  "Ephesians 4:25"
 ],
 [
  "And again, Praise the Lord, all ye Gentiles; and laud him, all ye people.",
  "Romans 15:11"
 ],
 [
  "But he that sinneth against me wrongeth his own soul: all they that hate me love death.",
  "Proverbs 8:36"
 ],
 [
  "LORD , thou hast been favourable unto thy land: thou hast brought back the captivity of Jacob.",
  "Psalms 85:1"
 ],
 [
  "The LORD reigneth; let the earth rejoice; let the multitude of isles be glad thereof .",
  "Psalms 97:1"
 ],
 [
  "Better is a little with righteousness than great revenues without right.",
  "Proverbs 16:8"
 ],
 [
  "This is the day which the LORD hath made; we will rejoice and be glad in it.",
  "Psalms 118:24"
 ],
 [
  "Withhold not thou thy tender mercies from me, O LORD : let thy lovingkindness and thy truth continually preserve me.",
  "Psalms 40:11"
 ],
 [
  "O praise the LORD , all ye nations: praise him, all ye people.",
  "Psalms 117:1"
 ],
 [
  "I will praise thee, O Lord my God, with all my heart: and I will glorify thy name for evermore.",
  "Psalms 86:12"
 ],
 [
  "Better is a dinner of herbs where love is, than a stalled ox and hatred therewith.",
  "Proverbs 15:17"
 ],
 [
  "My tongue shall speak of thy word: for all thy commandments are righteousness.",
  "Psalms 119:172"
 ],
 [
  "Trust in him at all times; ye people, pour out your heart before him: God is a refuge for us. Selah.",
  "Psalms 62:8"
 ],
 [
  "Righteousness shall go before him; and shall set us in the way of his steps.",
  "Psalms 85:13"
 ],
 [
  "Now we know that what things soever the law saith, it saith to them who are under the law: that every mouth may be stopped, and all the world may become guilty before God.",
  "Romans 3:19"
 ],
 [
  "The LORD is their strength, and he is the saving strength of his anointed.",
  "Psalms 28:8"
 ],
 [
  "While I live will I praise the LORD : I will sing praises unto my God while I have any being.",
  "Psalms 146:2"
 ],
 [
  "Not every one that saith unto me, Lord, Lord, shall enter into the kingdom of heaven; but he that doeth the will of my Father which is in heaven.",
  "Matthew 7:21"
 ],
 [
  "He that getteth wisdom loveth his own soul: he that keepeth understanding shall find good.",
  "Proverbs 19:8"
 ],
 [
  "For his anger endureth but a moment; in his favour is life: weeping may endure for a night, but joy cometh in the morning.",
  "Psalms 30:5"
 ],
 [
  "For they shall be an ornament of grace unto thy head, and chains about thy neck.",
  "Proverbs 1:9"
 ],
 [
  "I will walk before the LORD in the land of the living.",
  "Psalms 116:9"
 ],
 [
  "They say unto him, Lord, that our eyes may be opened.",
  "Matthew 20:33"
 ],
 [
  "Blessed is he whose transgression is forgiven, whose sin is covered.",
  "Psalms 32:1"
 ],
 [
  "I waited patiently for the LORD ; and he inclined unto me, and heard my cry.",
  "Psalms 40:1"
 ],
 [
  "Praise ye him, sun and moon: praise him, all ye stars of light.",
  "Psalms 148:3"
 ],
 [
  "God judgeth the righteous, and God is angry with the wicked every day.",
  "Psalms 7:11"
 ],
 [
  "She openeth her mouth with wisdom; and in her tongue is the law of kindness.",
  "Proverbs 31:26"
 ],
 [
  "As the Father hath loved me, so have I loved you: continue ye in my love.",
  "John 15:9"
 ],
 [
  "What shall we say then? Is there unrighteousness with God? God forbid.",
  "Romans 9:14"
 ],
 [
  "The LORD lifteth up the meek: he casteth the wicked down to the ground.",
  "Psalms 147:6"
 ],
 [
  "The fear of the LORD tendeth to life: and he that hath it shall abide satisfied; he shall not be visited with evil.",
  "Proverbs 19:23"
 ],
 [
  "Praise ye the LORD . Praise God in his sanctuary: praise him in the firmament of his power.",
  "Psalms 150:1"
 ],
 [
  "And he shall judge the world in righteousness, he shall minister judgment to the people in uprightness.",
  "Psalms 9:8"
 ],
 [
  "By faith Enoch was translated that he should not see death; and was not found, because God had translated him: for before his translation he had this testimony, that he pleased God.",
  "Hebrews 11:5"
 ],
 [
  "Rejoice in the Lord alway: and again I say, Rejoice.",
  "Philippians 4:4"
 ],
 [
  "He that oppresseth the poor reproacheth his Maker: but he that honoureth him hath mercy on the poor.",
  "Proverbs 14:31"
 ],
 [
  "Glory ye in his holy name: let the heart of them rejoice that seek the LORD .",
  "Psalms 105:3"
 ],
 [
  "For the promise, that he should be the heir of the world, was not to Abraham, or to his seed, through the law, but through the righteousness of faith.",
  "Romans 4:13"
 ],
 [
  "Thou, O God, didst send a plentiful rain, whereby thou didst confirm thine inheritance, when it was weary.",
  "Psalms 68:9"
 ],
 [
  "I will say of the LORD , He is my refuge and my fortress: my God; in him will I trust.",
  "Psalms 91:2"
 ],
 [
  "Break their teeth, O God, in their mouth: break out the great teeth of the young lions, O LORD .",
  "Psalms 58:6"
 ],
 [
  "I will sing a new song unto thee, O God: upon a psaltery and an instrument of ten strings will I sing praises unto thee.",
  "Psalms 144:9"
 ],
 [
  "O my God, I trust in thee: let me not be ashamed, let not mine enemies triumph over me.",
  "Psalms 25:2"
 ],
 [
  "Truth shall spring out of the earth; and righteousness shall look down from heaven.",
  "Psalms 85:11"
 ],
 [
  "But the meek shall inherit the earth; and shall delight themselves in the abundance of peace.",
  "Psalms 37:11"
 ],
 [
  "Let my cry come near before thee, O LORD : give me understanding according to thy word.",
  "Psalms 119:169"
 ],
 [
  "I will praise thee: for thou hast heard me, and art become my salvation.",
  "Psalms 118:21"
 ],
 [
  "A scorner seeketh wisdom, and findeth it not: but knowledge is easy unto him that understandeth.",
  "Proverbs 14:6"
 ],
 [
  "A wise man is strong; yea, a man of knowledge increaseth strength.",
  "Proverbs 24:5"
 ],
 [
  "For the wrath of man worketh not the righteousness of God.",
  "James 1:20"
 ],
 [
  "Know ye that the LORD he is God: it is he that hath made us, and not we ourselves; we are his people, and the sheep of his pasture.",
  "Psalms 100:3"
 ],
 [
  "Rejoice in the LORD , ye righteous; and give thanks at the remembrance of his holiness.",
  "Psalms 97:12"
 ],
 [
  "Sing unto the LORD , bless his name; shew forth his salvation from day to day.",
  "Psalms 96:2"
 ],
 [
  "And the second is like unto it, Thou shalt love thy neighbour as thyself.",
  "Matthew 22:39"
 ],
 [
  "The foolishness of man perverteth his way: and his heart fretteth against the LORD .",
  "Proverbs 19:3"
 ],
 [
  "But if I cast out devils by the Spirit of God, then the kingdom of God is come unto you.",
  "Matthew 12:28"
 ],
 [
  "Exalt the LORD our God, and worship at his holy hill; for the LORD our God is holy.",
  "Psalms 99:9"
 ],
 [
  "God shall likewise destroy thee for ever, he shall take thee away, and pluck thee out of thy dwelling place, and root thee out of the land of the living. Selah.",
  "Psalms 52:5"
 ],
 [
  "He hath put forth his hands against such as be at peace with him: he hath broken his covenant.",
  "Psalms 55:20"
 ],
 [
  "Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name.",
  "Psalms 100:4"
 ],
 [
  "Thou lovest evil more than good; and lying rather than to speak righteousness. Selah.",
  "Psalms 52:3"
 ],
 [
  "Even so faith, if it hath not works, is dead, being alone.",
  "James 2:17"
 ],
 [
  "Lord, have mercy on my son: for he is lunatick, and sore vexed: for ofttimes he falleth into the fire, and oft into the water.",
  "Matthew 17:15"
 ],
 [
  "He saith to him again the second time, Simon, son of Jonas, lovest thou me? He saith unto him, Yea, Lord; thou knowest that I love thee. He saith unto him, Feed my sheep.",
  "John 21:16"
 ],
 [
  "For strangers are risen up against me, and oppressors seek after my soul: they have not set God before them. Selah.",
  "Psalms 54:3"
 ],
 [
  "This thou hast seen, O LORD : keep not silence: O Lord, be not far from me.",
  "Psalms 35:22"
 ],
 [
  "Yea, my reins shall rejoice, when thy lips speak right things.",
  "Proverbs 23:16"
 ],
 [
  "Why leap ye, ye high hills? this is the hill which God desireth to dwell in; yea, the LORD will dwell in it for ever.",
  "Psalms 68:16"
 ],
 [
  "The heart knoweth his own bitterness; and a stranger doth not intermeddle with his joy.",
  "Proverbs 14:10"
 ],
 [
  "Now the birth of Jesus Christ was on this wise: When as his mother Mary was espoused to Joseph, before they came together, she was found with child of the Holy Ghost.",
  "Matthew 1:18"
 ],
 [
  "The angel of the LORD encampeth round about them that fear him, and delivereth them.",
  "Psalms 34:7"
 ],
 [
  "Therefore my heart is glad, and my glory rejoiceth: my flesh also shall rest in hope.",
  "Psalms 16:9"
 ],
 [
  "Make a joyful noise unto the LORD , all ye lands.",
  "Psalms 100:1"
 ],
 [
  "Out of Zion, the perfection of beauty, God hath shined.",
  "Psalms 50:2"
 ],
 [
  "But now being made free from sin, and become servants to God, ye have your fruit unto holiness, and the end everlasting life.",
  "Romans 6:22"
 ],
 [
  "Because they regard not the works of the LORD , nor the operation of his hands, he shall destroy them, and not build them up.",
  "Psalms 28:5"
 ],
 [
  "The LORD that made heaven and earth bless thee out of Zion.",
  "Psalms 134:3"
 ],
 [
  "Afterward came also the other virgins, saying, Lord, Lord, open to us.",
  "Matthew 25:11"
 ],
 [
  "The book of the generation of Jesus Christ, the son of David, the son of Abraham.",
  "Matthew 1:1"
 ],
 [
  "And his disciples came to him , and awoke him, saying, Lord, save us: we perish.",
  "Matthew 8:25"
 ],
 [
  "First, I thank my God through Jesus Christ for you all, that your faith is spoken of throughout the whole world.",
  "Romans 1:8"
 ],
 [
  "Thou art fairer than the children of men: grace is poured into thy lips: therefore God hath blessed thee for ever.",
  "Psalms 45:2"
 ],
 [
  "LORD , my heart is not haughty, nor mine eyes lofty: neither do I exercise myself in great matters, or in things too high for me.",
  "Psalms 131:1"
 ],
 [
  "Then believed they his words; they sang his praise.",
  "Psalms 106:12"
 ],
 [
  "Unto him be glory in the church by Christ Jesus throughout all ages, world without end. Amen.",
  "Ephesians 3:21"
 ],
 [
  "Then if any man shall say unto you, Lo, here is Christ, or there; believe it not.",
  "Matthew 24:23"
 ],
 [
  "Do not think that I will accuse you to the Father: there is one that accuseth you, even Moses, in whom ye trust.",
  "John 5:45"
 ],
 [
  "But I am poor and sorrowful: let thy salvation, O God, set me up on high.",
  "Psalms 69:29"
 ],
 [
  "Hear me speedily, O LORD : my spirit faileth: hide not thy face from me, lest I be like unto them that go down into the pit.",
  "Psalms 143:7"
 ],
 [
  "Counsel is mine, and sound wisdom: I am understanding; I have strength.",
  "Proverbs 8:14"
 ],
 [
  "Beloved, let us love one another: for love is of God; and every one that loveth is born of God, and knoweth God.",
  "1 John 4:7"
 ],
 [
  "But what things were gain to me, those I counted loss for Christ.",
  "Philippians 3:7"
 ],
 [
  "The haters of the LORD should have submitted themselves unto him: but their time should have endured for ever.",
  "Psalms 81:15"
 ],
 [
  "Her ways are ways of pleasantness, and all her paths are peace.",
  "Proverbs 3:17"
 ],
 [
  "And another of his disciples said unto him, Lord, suffer me first to go and bury my father.",
  "Matthew 8:21"
 ],
 [
  "How precious also are thy thoughts unto me, O God! how great is the sum of them!",
  "Psalms 139:17"
 ],
 [
  "For he spake in a certain place of the seventh day on this wise, And God did rest the seventh day from all his works.",
  "Hebrews 4:4"
 ],
 [
  "Yea, the sparrow hath found an house, and the swallow a nest for herself, where she may lay her young, even thine altars, O LORD of hosts, my King, and my God.",
  "Psalms 84:3"
 ],
 [
  "Mercy and truth preserve the king: and his throne is upholden by mercy.",
  "Proverbs 20:28"
 ],
 [
  "What man is he that feareth the LORD ? him shall he teach in the way that he shall choose.",
  "Psalms 25:12"
 ],
 [
  "Blessed be the LORD God, the God of Israel, who only doeth wondrous things.",
  "Psalms 72:18"
 ],
 [
  "For this is he that was spoken of by the prophet Esaias, saying, The voice of one crying in the wilderness, Prepare ye the way of the Lord, make his paths straight.",
  "Matthew 3:3"
 ],
 [
  "Thou art the God that doest wonders: thou hast declared thy strength among the people.",
  "Psalms 77:14"
 ],
 [
  "Moses and Aaron among his priests, and Samuel among them that call upon his name; they called upon the LORD , and he answered them.",
  "Psalms 99:6"
 ],
 [
  "O LORD , truly I am thy servant; I am thy servant, and the son of thine handmaid: thou hast loosed my bonds.",
  "Psalms 116:16"
 ],
 [
  "Holding forth the word of life; that I may rejoice in the day of Christ, that I have not run in vain, neither laboured in vain.",
  "Philippians 2:16"
 ],
 [
  "Grace be to you, and peace, from God our Father, and from the Lord Jesus Christ.",
  "Ephesians 1:2"
 ],
 [
  "And they tempted God in their heart by asking meat for their lust.",
  "Psalms 78:18"
 ],
 [
  "Then said he, Lo, I come to do thy will, O God. He taketh away the first, that he may establish the second.",
  "Hebrews 10:9"
 ],
 [
  "When a man’s ways please the LORD , he maketh even his enemies to be at peace with him.",
  "Proverbs 16:7"
 ],
 [
  "I will pay my vows unto the LORD now in the presence of all his people.",
  "Psalms 116:14"
 ],
 [
  "Being filled with the fruits of righteousness, which are by Jesus Christ, unto the glory and praise of God.",
  "Philippians 1:11"
 ],
 [
  "Yea, they turned back and tempted God, and limited the Holy One of Israel.",
  "Psalms 78:41"
 ],
 [
  "Before the LORD ; for he cometh to judge the earth: with righteousness shall he judge the world, and the people with equity.",
  "Psalms 98:9"
 ],
 [
  "Ointment and perfume rejoice the heart: so doth the sweetness of a man’s friend by hearty counsel.",
  "Proverbs 27:9"
 ],
 [
  "The wrath of God came upon them, and slew the fattest of them, and smote down the chosen men of Israel.",
  "Psalms 78:31"
 ],
 [
  "The servant therefore fell down, and worshipped him, saying, Lord, have patience with me, and I will pay thee all.",
  "Matthew 18:26"
 ],
 [
  "Blessed is the man that endureth temptation: for when he is tried, he shall receive the crown of life, which the Lord hath promised to them that love him.",
  "James 1:12"
 ],
 [
  "O Israel, trust thou in the LORD : he is their help and their shield.",
  "Psalms 115:9"
 ],
 [
  "Wait on the LORD , and keep his way, and he shall exalt thee to inherit the land: when the wicked are cut off, thou shalt see it .",
  "Psalms 37:34"
 ],
 [
  "My soul, wait thou only upon God; for my expectation is from him.",
  "Psalms 62:5"
 ],
 [
  "I will remember the works of the LORD : surely I will remember thy wonders of old.",
  "Psalms 77:11"
 ],
 [
  "Many there be which say of my soul, There is no help for him in God. Selah.",
  "Psalms 3:2"
 ],
 [
  "Lest the LORD see it , and it displease him, and he turn away his wrath from him.",
  "Proverbs 24:18"
 ],
 [
  "Jesus said, Take ye away the stone. Martha, the sister of him that was dead, saith unto him, Lord, by this time he stinketh: for he hath been dead four days.",
  "John 11:39"
 ],
 [
  "I have set the LORD always before me: because he is at my right hand, I shall not be moved.",
  "Psalms 16:8"
 ],
 [
  "Who said, Let us take to ourselves the houses of God in possession.",
  "Psalms 83:12"
 ],
 [
  "Lead me, O LORD , in thy righteousness because of mine enemies; make thy way straight before my face.",
  "Psalms 5:8"
 ],
 [
  "O come, let us worship and bow down: let us kneel before the LORD our maker.",
  "Psalms 95:6"
 ],
 [
  "I will both lay me down in peace, and sleep: for thou, LORD , only makest me dwell in safety.",
  "Psalms 4:8"
 ],
 [
  "Sing unto the LORD , O ye saints of his, and give thanks at the remembrance of his holiness.",
  "Psalms 30:4"
 ],
 [
  "The woman saith unto him, I know that Messias cometh, which is called Christ: when he is come, he will tell us all things.",
  "John 4:25"
 ],
 [
  "There shall no strange god be in thee; neither shalt thou worship any strange god.",
  "Psalms 81:9"
 ],
 [
  "And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  "Philippians 4:7"
 ],
 [
  "Unless the LORD had been my help, my soul had almost dwelt in silence.",
  "Psalms 94:17"
 ],
 [
  "Lead me in thy truth, and teach me: for thou art the God of my salvation; on thee do I wait all the day.",
  "Psalms 25:5"
 ],
 [
  "No man hath seen God at any time. If we love one another, God dwelleth in us, and his love is perfected in us.",
  "1 John 4:12"
 ],
 [
  "Beloved, now are we the sons of God, and it doth not yet appear what we shall be: but we know that, when he shall appear, we shall be like him; for we shall see him as he is.",
  "1 John 3:2"
 ],
 [
  "Praise him upon the loud cymbals: praise him upon the high sounding cymbals.",
  "Psalms 150:5"
 ],
 [
  "The LORD will give strength unto his people; the LORD will bless his people with peace.",
  "Psalms 29:11"
 ],
 [
  "For if Abraham were justified by works, he hath whereof to glory; but not before God.",
  "Romans 4:2"
 ],
 [
  "Whoso is wise, and will observe these things , even they shall understand the lovingkindness of the LORD .",
  "Psalms 107:43"
 ],
 [
  "Truly God is good to Israel, even to such as are of a clean heart.",
  "Psalms 73:1"
 ],
 [
  "Who is a liar but he that denieth that Jesus is the Christ? He is antichrist, that denieth the Father and the Son.",
  "1 John 2:22"
 ],
 [
  "And this commandment have we from him, That he who loveth God love his brother also.",
  "1 John 4:21"
 ],
 [
  "Rejoice, and be exceeding glad: for great is your reward in heaven: for so persecuted they the prophets which were before you.",
  "Matthew 5:12"
 ],
 [
  "Let there be none to extend mercy unto him: neither let there be any to favour his fatherless children.",
  "Psalms 109:12"
 ],
 [
  "O God, thou knowest my foolishness; and my sins are not hid from thee.",
  "Psalms 69:5"
 ],
 [
  "Let them now that fear the LORD say, that his mercy endureth for ever.",
  "Psalms 118:4"
 ],
 [
  "Cast thy burden upon the LORD , and he shall sustain thee: he shall never suffer the righteous to be moved.",
  "Psalms 55:22"
 ]
];
