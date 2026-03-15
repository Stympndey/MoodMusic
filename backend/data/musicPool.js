
const musicPool = {
  Happy: {
    en: [
      'Happy – Pharrell Williams', 'Can\'t Stop the Feeling – Justin Timberlake', 'Good as Hell – Lizzo',
      'Walking on Sunshine – Katrina & The Waves', 'Don\'t Stop Me Now – Queen', 'Uptown Funk – Bruno Mars',
      'Sugar – Maroon 5', 'Best Day of My Life – American Authors', 'Shake It Off – Taylor Swift',
      'Dynamite – BTS', 'I Gotta Feeling – Black Eyed Peas', 'September – Earth, Wind & Fire',
      'Levitating – Dua Lipa', 'Counting Stars – OneRepublic', 'On Top Of The World – Imagine Dragons',
      'Sun Is Shining – Axwell Λ Ingrosso', 'Shut Up and Dance – Walk The Moon', 'Cake By The Ocean – DNCE',
      'Friday – Riton x Nightcrawlers', 'Beautiful Day – U2', 'Walking On A Dream – Empire of the Sun',
      'Tongue Tied – Grouplove', 'Feel So Close – Calvin Harris', 'The Nights – Avicii',
      'Titanium – David Guetta', 'Summer – Calvin Harris', 'Hey Ya! – Outkast',
      'Girls Just Want To Have Fun – Cyndi Lauper', 'Wake Me Up Before You Go-Go – Wham!',
      'Better When I\'m Dancin\' – Meghan Trainor', 'High Hopes – Panic! At The Disco',
      'Shut Up And Dance – Walk The Moon', 'I Got You – Bebe Rexha', 'Me Too – Meghan Trainor',
      'HandClap – Fitz and The Tantrums', 'About Damn Time – Lizzo', 'Butter – BTS',
      'Perm – Bruno Mars', 'Treasue – Bruno Mars', 'Magic – B.o.B', 'Pocketful of Sunshine – Natasha Bedingfield',
      'Price Tag – Jessie J', 'Good Feeling – Flo Rida', 'Stronger – Kelly Clarkson',
      'Brave – Sara Bareilles', 'Roar – Katy Perry', 'Firework – Katy Perry'
    ],
    hi: [
      'Kesariya – Arijit Singh', 'Ghungroo – Arijit Singh', 'Kala Chashma – Neha Kakkar',
      'Kar Gayi Chull – Badshah', 'London Thumakda – Labh Janjua', 'Abhi Toh Party Shuru Hui Hai – Badshah',
      'Gallan Goodiyaan – Yashita Sharma', 'First Class – Arijit Singh', 'Zingaat – Ajay-Atul',
      'Aankh Marey – Mika Singh', 'Dil Chauri – Yo Yo Honey Singh', 'Bom Diggy Diggy – Zack Knight',
      'Balam Pichkari – Vishal Dadlani', 'Badtameez Dil – Benny Dayal', 'Dilliwaali Girlfriend – Arijit Singh',
      'Sweetamji – Benny Dayal', 'Slow Motion – Vishal-Shekhar', 'Gali Gali – Neha Kakkar',
      'O Saki Saki – Neha Kakkar', 'Dilbar – Neha Kakkar', 'Makhna – Yo Yo Honey Singh',
      'Garmi – Neha Kakkar', 'Coka – Tony Kakkar', 'Dheeme Dheeme – Tony Kakkar',
      'Shaitan Ka Saala – Sohail Sen', 'Bala Bala – Sohail Sen', 'Husnn Hai Suhaana – Chandana Dixit',
      'Mirchi Lagi Toh – Kumar Sanu', 'Chalti Hai Kya 9 Se 12 – Dev Negi', 'Tan Tana Tan – Anu Malik',
      'Illegal Weapon 2.0 – Jasmine Sandlas', 'Muqabla – Yash Narvekar', 'Garmi – Badshah',
      'O Saki Saki – Tulsi Kumar', 'Dilbar – Neha Kakkar', 'Pallo Latke – Jyotica Tangri',
      'Laila Main Laila – Pawni Pandey', 'Tamma Tamma Again – Bappi Lahiri', 'Swag Se Swagat – Vishal Dadlani',
      'Nashe Si Chadh Gayi – Arijit Singh', 'Udi Udi Jaye – Sukhwinder Singh', 'Radio – Amit Mishra'
    ]
  },
  Sad: {
    en: [
      'Someone Like You – Adele', 'The Night We Met – Lord Huron', 'Whiskey Lullaby – Brad Paisley',
      'Fix You – Coldplay', 'Stay With Me – Sam Smith', 'Drivers License – Olivia Rodrigo',
      'Say Something – A Great Big World', 'Everybody Hurts – R.E.M.', 'Hallelujah – Jeff Buckley',
      'Skinny Love – Birdy', 'Lost Cause – Billie Eilish', 'All I Want – Kodaline',
      'Wait – M83', 'Medicine – Daughter', 'Slow Dancing in a Burning Room – John Mayer',
      'Supermarket Flowers – Ed Sheeran', 'Dancing On My Own – Calum Scott', 'Liability – Lorde',
      'Fourth of July – Sufjan Stevens', 'Mystery of Love – Sufjan Stevens', 'Visions of Gideon – Sufjan Stevens',
      'Creep – Radiohead', 'Street Spirit (Fade Out) – Radiohead', 'Fake Plastic Trees – Radiohead',
      'True Love Waits – Radiohead', 'Black – Pearl Jam', 'Hurt – Johnny Cash',
      'Sound of Silence – Simon & Garfunkel', 'Tears In Heaven – Eric Clapton',
      'When The Party Is Over – Billie Eilish', 'Idontwannabeyouanymore – Billie Eilish', 'Lovely – Billie Eilish',
      'Ghost – Justin Bieber', 'The One That Got Away – Katy Perry', 'Stone Cold – Demi Lovato',
      'Another Love – Tom Odell', 'Photograph – Ed Sheeran', 'Happier – Ed Sheeran',
      'Dive – Ed Sheeran', 'Everything I Wanted – Billie Eilish', 'Too Good At Goodbyes – Sam Smith',
      'Glimpse of Us – Joji', 'Die For You – Joji', 'Slow Dancing In The Dark – Joji'
    ],
    hi: [
      'Tum Hi Ho – Arijit Singh', 'Channa Mereya – Arijit Singh', 'Agar Tum Saath Ho – Alka Yagnik',
      'Kabira – Tochi Raina', 'Bekhayali – Sachet Tandon', 'Duaa – Nandini Srikar',
      'Ae Dil Hai Mushkil – Arijit Singh', 'Hamari Adhuri Kahani – Arijit Singh', 'Pachtaoge – Arijit Singh',
      'O Re Piya – Rahat Fateh Ali Khan', 'Jag Ghoomeya (Unplugged) – Neha Bhasin', 'Tujhe Kitna Chahne Lage – Arijit Singh',
      'Dil De Diya Hai – Anand Raj Anand', 'Sach Keh Raha Hai – KK', 'Beete Lamhe – KK',
      'Tadap Tadap – KK', 'Alvida – KK', 'Zindagi Do Pal Ki – KK', 'Main Jahaan Rahoon – Rahat Fateh Ali Khan',
      'Jiyein Kyun – Papon', 'Kyon – Papon', 'Kaun Tujhe – Palak Muchhal', 'Bolna – Arijit Singh',
      'Phir Bhi Tumko Chaahunga – Arijit Singh', 'Thodi Jagah – Arijit Singh', 'Khairiyat – Arijit Singh',
      'Kal Ho Naa Ho – Sonu Nigam', 'Abhi Mujh Mein Kahin – Sonu Nigam', 'Tanhayee – Sonu Nigam',
      'Dooriyan – Mohit Chauhan', 'Tujhe Bhula Diya – Mohit Chauhan', 'Phir Le Aya Dil – Arijit Singh',
      'Humdard – Arijit Singh', 'Muskurane – Arijit Singh', 'Sanam Re – Arijit Singh',
      'Bol Do Na Zara – Armaan Malik', 'Kaun Tujhe – Amaal Mallik', 'Lo Maan Liya – Arijit Singh',
      'Dil De Diya Hai – Anand Raj Anand', 'Mera Yaar – Rahat Fateh Ali Khan'
    ]
  },
  Relaxed: {
    en: [
      'Weightless – Marconi Union', 'Clair de Lune – Claude Debussy', 'Sunflower – Post Malone',
      'Better Together – Jack Johnson', 'Lying Down – Celine Dion', 'Put Your Records On – Corinne Bailey Rae',
      'Dreams – Fleetwood Mac', 'Ocean Eyes – Billie Eilish', 'Beyond – Leon Bridges',
      'Rivers and Roads – The Head and the Heart', 'Holocene – Bon Iver', 'Skinny Love – Bon Iver',
      'For Emma – Bon Iver', 'Roslyn – Bon Iver', 're:stacks – Bon Iver', 'I Forget Where We Were – Ben Howard',
      'Old Pine – Ben Howard', 'Keep Your Head Up – Ben Howard', 'Simple Song – The Shins',
      'New Slang – The Shins', 'Banana Pancakes – Jack Johnson', 'Upside Down – Jack Johnson',
      'I\'m Yours – Jason Mraz', 'Lucky – Jason Mraz', 'Gravity – John Mayer', 'Slow Dancing – John Mayer',
      'Daughters – John Mayer', 'Waiting On The World To Change – John Mayer',
      'Peach – Kevin Abstract', 'Sunday Morning – Maroon 5', 'She Will Be Loved – Maroon 5',
      'Strawberry Swing – Coldplay', 'Yellow – Coldplay', 'Pink + White – Frank Ocean',
      'Self Control – Frank Ocean', 'Ivy – Frank Ocean', 'Nights – Frank Ocean',
      'Chanel – Frank Ocean', 'Biking – Frank Ocean', 'White Ferrari – Frank Ocean'
    ],
    hi: [
      'Raataan Lambiyan – Jubin Nautiyal', 'Apna Bana Le – Arijit Singh', 'Moh Moh Ke Dhaage – Papon',
      'Iktara – Kavita Seth', 'Kho Gaye Hum Kahan – Jasleen Royal', 'Tera Ban Jaunga – Akhil Sachdeva',
      'Kun Faya Kun – A.R. Rahman', 'Saibo – Shreya Ghoshal', 'Namo Namo – Amit Trivedi',
      'Qaafirana – Arijit Singh', 'Aayat – Arijit Singh', 'Laal Ishq – Arijit Singh',
      'Mast Magan – Arijit Singh', 'Kabira – Arijit Singh', 'Subhanallah – Sreerama Chandra',
      'Ye Dooriyan – Mohit Chauhan', 'Phir Se Ud Chala – Mohit Chauhan', 'Nadaan Parindey – Mohit Chauhan',
      'Tum Ho – Mohit Chauhan', 'Aur Ho – Mohit Chauhan', 'Sheher Mein – Mohit Chauhan',
      'Jo Bhi Main – Mohit Chauhan', 'Hawayein – Arijit Singh', 'Safar – Arijit Singh',
      'Beech Beech Mein – Arijit Singh', 'Radha – Shahid Mallya', 'Te Te Tera – various',
      'Matargashti – Mohit Chauhan', 'Nazm Nazm – Arko', 'Roke Na Ruke Naina – Arijit Singh',
      'Humsafar – Akhil Sachdeva', 'Zaalima – Arijit Singh', 'Enna Sona – Arijit Singh',
      'Tera Yaar Hoon Main – Arijit Singh', 'Jag Ghoomeya – Rahat Fateh Ali Khan'
    ]
  },
  Energetic: {
    en: [
      'Levels – Avicii', 'Wake Me Up – Avicii', 'Stronger – Kanye West',
      'Titanium – David Guetta', 'Lose Yourself – Eminem', 'Eye of the Tiger – Survivor',
      'Can\'t Hold Us – Macklemore', 'Blinding Lights – The Weeknd', 'Believer – Imagine Dragons',
      'Thunder – Imagine Dragons', 'Natural – Imagine Dragons', 'Whatever It Takes – Imagine Dragons',
      'Radioactive – Imagine Dragons', 'Bones – Imagine Dragons', 'Sharks – Imagine Dragons',
      'Enemy – Imagine Dragons', 'Demons – Imagine Dragons', 'On Top Of The World – Imagine Dragons',
      'Power – Kanye West', 'Heartless – Kanye West', 'Gold Digger – Kanye West',
      'Love Lockdown – Kanye West', 'Amazing – Kanye West', 'Runaway – Kanye West',
      'Monster – Kanye West', 'Dark Fantasy – Kanye West', 'Ni**as In Paris – Jay-Z',
      'The Business – Tiesto', 'Don\'t You Worry Child – Swedish House Mafia', 'One – Swedish House Mafia',
      'Save The World – Swedish House Mafia', 'Greyhound – Swedish House Mafia', 'Miami 2 Ibiza – Swedish House Mafia',
      'Animals – Martin Garrix', 'Tremor – Martin Garrix', 'Virus – Martin Garrix',
      'Gold Skies – Martin Garrix', 'Turn Up The Speakers – Martin Garrix', 'Forbidden Voices – Martin Garrix'
    ],
    hi: [
      'Malang – Ved Sharma', 'Zingaat – Ajay-Atul', 'Bhaag D.K. Bose – Ram Sampath',
      'Sadda Haq – Mohit Chauhan', 'Zinda – Siddharth Mahadevan', 'Ainvayi Ainvayi – Salim-Sulaiman',
      'Mauja Hi Mauja – Mika Singh', 'Jai Ho – A.R. Rahman', 'Divine – Kaam Bhaari',
      'Apna Time Aayega – Ranveer Singh', 'Sher Aya Sher – Divine', 'Mere Gully Mein – Divine',
      'Kaam Bhaari – Kaam Bhaari', 'Asli Hip Hop – Ranveer Singh', 'Gully Boy – Various Artists',
      'Bhaag Milkha Bhaag – various', 'Zinda – Shankar-Ehsaan-Loy', 'Maston Ka Jhund – Shankar-Ehsaan-Loy',
      'Havan Kund – Shankar-Ehsaan-Loy', 'Mera Yaar – Shankar-Ehsaan-Loy', 'Slow Motion Angreza – Shankar-Ehsaan-Loy',
      'Jee Karda – Divya Kumar', 'Aila Re Ailla – Daler Mehndi', 'Malhari – Vishal Dadlani',
      'Khalibali – Shivam Pathak', 'Gajanana – Sukhwinder Singh', 'Dhating Naach – Nakash Aziz',
      'Zingaat – Ajay-Atul', 'Pallo Latke – Jyotica Tangri', 'Sweety Tera Drama – Pawni Pandey',
      'Tamma Tamma Again – Bappi Lahiri', 'Swag Se Swagat – Vishal Dadlani', 'Nashe Si Chadh Gayi – Arijit Singh'
    ]
  },
  Angry: {
    en: [
      'Break Stuff – Limp Bizkit', 'Bodies – Drowning Pool', 'In the End – Linkin Park',
      'Killing In The Name – Rage Against The Machine', 'Down With The Sickness – Disturbed',
      'Psychosocial – Slipknot', 'The Animal – Disturbed', 'Papercut – Linkin Park',
      'Numb – Linkin Park', 'Crawling – Linkin Park', 'One Step Closer – Linkin Park',
      'Faint – Linkin Park', 'Bleed It Out – Linkin Park', 'Given Up – Linkin Park',
      'Points of Authority – Linkin Park', 'Lying from You – Linkin Park', 'Somewhere I Belong – Linkin Park',
      'Breaking the Habit – Linkin Park', 'What I\'ve Done – Linkin Park', 'New Divide – Linkin Park',
      'Burn It Down – Linkin Park', 'Castle of Glass – Linkin Park', 'Powerless – Linkin Park',
      'Smells Like Teen Spirit – Nirvana', 'Lithium – Nirvana', 'Come As You Are – Nirvana',
      'Heart-Shaped Box – Nirvana', 'In Bloom – Nirvana', 'Negative Creep – Nirvana',
      'All Apologies – Nirvana', 'Rape Me – Nirvana', 'Dumb – Nirvana', 'Pennyroyal Tea – Nirvana',
      'Animal – Pearl Jam', 'Even Flow – Pearl Jam', 'Alive – Pearl Jam', 'Jeremy – Pearl Jam',
      'Go – Pearl Jam', 'State of Love and Trust – Pearl Jam'
    ],
    hi: [
      'Bhaag D.K. Bose – Ram Sampath', 'Aarambh Hai Prachand – Piyush Mishra', 'Sher Aya Sher – Divine',
      'Satrangi Re – Sonu Nigam', 'Dil Se Re – A.R. Rahman', 'Chaiyya Chaiyya – Sukhwinder Singh',
      'Jiya Jale – Lata Mangeshkar', 'Ae Ajnabi – Udit Narayan', 'Dil Se – A.R. Rahman',
      'Taal Se Taal – Alka Yagnik', 'Ramta Jogi – Sukhwinder Singh', 'Ni Main Samajh Gayi – Richa Sharma',
      'Kahin Aag Lage – Asha Bhosle', 'Ishq Bina – Sujatha', 'Satrangi Re – A.R. Rahman',
      'Aarambh Hai Prachand – Piyush Mishra', 'Parinda – various', 'Zinda – various',
      'Bezubaan – various', 'Bhaag Milkha Bhaag – various', 'Khoon Chala – various'
    ]
  },
  Romantic: {
    en: [
      'All of Me – John Legend', 'Perfect – Ed Sheeran', 'Just the Way YouAre – Bruno Mars',
      'At Last – Etta James', 'Thinking Out Loud – Ed Sheeran', 'Lover – Taylor Swift',
      'Say You Won\'t Let Go – James Arthur', 'A Thousand Years – Christina Perri',
      'Everything – Michael Bublé', 'Beyond – Leon Bridges', 'Coming Home – Leon Bridges',
      'River – Leon Bridges', 'Better – Leon Bridges', 'Smooth Sailin\' – Leon Bridges',
      'Brown Skin Girl – Blue Ivy', 'I Like Me Better – Lauv', 'Paris in the Rain – Lauv',
      'The Bones – Maren Morris', '10,000 Hours – Dan + Shay', 'Speechless – Dan + Shay',
      'Unchained Melody – Righteous Brothers', 'Can\'t Help Falling in Love – Elvis Presley',
      'La Vie En Rose – Edith Piaf', 'Your Song – Elton John', 'Make You Feel My Love – Adele',
      'First Day of My Life – Bright Eyes', 'Bloom – The Paper Kites', 'Falling Like The Stars – James Arthur',
      'Beautiful In White – Shane Filan', 'God Gave Me You – Blake Shelton', 'Die A Happy Man – Thomas Rhett'
    ],
    hi: [
      'Tum Hi Ho – Arijit Singh', 'Kesariya – Arijit Singh', 'Pasoori – Ali Sethi',
      'Pee Loon – Mohit Chauhan', 'Raabta – Arijit Singh', 'Tum Se Hi – Mohit Chauhan',
      'Subhanallah – Sreerama Chandra', 'Ban Ja Rani – Guru Randhawa',
      'Dil Diyan Gallan – Atif Aslam', 'Tera Hone Laga Hoon – Atif Aslam', 'Tu Jaane Na – Atif Aslam',
      'Pehli Nazar Mein – Atif Aslam', 'Jeene Laga Hoon – Atif Aslam', 'Beintehaan – Atif Aslam',
      'Kuch Is Tarah – Atif Aslam', 'Doorie – Atif Aslam', 'Hum Kis Gali – Atif Aslam',
      'Tere Sang Yaara – Atif Aslam', 'Main Rang Sharbaton Ka – Atif Aslam', 'Dekhte Dekhte – Atif Aslam',
      'O Mere Dil Ke Chain – Kishore Kumar', 'Pal Pal Dil Ke Paas – Kishore Kumar', 'Humein Tumse Pyar Kitna – Kishore Kumar',
      'Roop Tera Mastana – Kishore Kumar', 'Chura Liya Hai Tumne – Asha Bhosle', 'Lag Jaa Gale – Lata Mangeshkar',
      'Abhi Na Jao Chhod Kar – Mohammed Rafi', 'Ishq Sufiyana – Kamal Khan', 'Tum Se Hi – Mohit Chauhan'
    ]
  },
  Lonely: {
    en: [
      'Boulevard of Broken Dreams – Green Day', 'The Sound of Silence – Simon & Garfunkel',
      'Creep – Radiohead', 'Behind Blue Eyes – The Who', 'Mad World – Gary Jules',
      'Solitary Man – Neil Diamond', 'Yesterday – The Beatles', 'Alone Again (Naturally) – Gilbert O\'Sullivan',
      'Numb – Linkin Park', 'How to Disappear Completely – Radiohead', 'Lonely – Akon',
      'Dancing On My Own – Robyn', 'Liability – Lorde', 'The Lonely – Christina Perri'
    ],
    hi: [
      'Tanhayee – Sonu Nigam', 'Main Jahaan Rahoon – Rahat Fateh Ali Khan', 'Main Kya Karoon – Papon',
      'Zindagi Do Pal Ki – KK', 'Jiyein Kyun – Papon', 'Kyon – Papon', 'Beete Lamhe – KK',
      'Alvida – KK', 'Sach Keh Raha Hai – KK', 'Dil De Diya Hai – various'
    ]
  },
  Party: {
    en: [
      'I Gotta Feeling – Black Eyed Peas', 'Yeah! – Usher', 'Turn Down for What – DJ Snake',
      'Uptown Funk – Bruno Mars', 'Party Rock Anthem – LMFAO', 'Toxic – Britney Spears',
      'Don\'t Stop the Music – Rihanna', 'Timber – Pitbull', 'Get Lucky – Daft Punk',
      'Dynamite – Taio Cruz', 'Starships – Nicki Minaj', 'Wild Ones – Flo Rida',
      'Whistle – Flo Rida', 'Titanium – David Guetta'
    ],
    hi: [
      'Abhi Toh Party Shuru Hui Hai – Badshah', 'Saturday Saturday – Badshah', 'Kala Chashma – Neha Kakkar',
      'Kar Gayi Chull – Badshah', 'London Thumakda – Labh Janjua', 'Gallan Goodiyaan – Yashita Sharma',
      'Aankh Marey – Mika Singh', 'Dil Chauri – Yo Yo Honey Singh', 'Bom Diggy Diggy – Zack Knight',
      'Balam Pichkari – Vishal Dadlani', 'Badtameez Dil – Benny Dayal'
    ]
  }
};

module.exports = musicPool;
