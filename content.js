// Spoken language and phonics are separate strands.
window.retryPrompt = 'Have another go. You can listen again.';
window.course = [
 {id:'greetings', title:'Meet the Heroes', topic:'Greetings', scene:'Academy Gate', tint:'#684dda', verb:'Deliver a greeting', mechanic:'Deliver message cards to heroes based on the social situation.', words:['hello','goodbye','good morning','my name is','thank you','see you'], pool:['hello','goodbye','good morning','thank you','see you'], tasks:[
 ['Hello. Give AIM a hello card.','hello','AIM arrives at the academy.'],
 ['Give MIRA a goodbye card.','goodbye','MIRA is leaving the academy.'],
 ['Say good morning to DAN.','good morning','The sun is rising over the academy.'],
 ['BOLT gives you a map. Say thank you.','thank you','BOLT hands you the map.'],
 ['You will meet AIM again tomorrow. Say see you.','see you','AIM waves at the end of the day.'],
 ['Greet your new teammate at the door.','hello','The academy gates open for your new teammate.']],
 model:'Hello! My name is AIM.', phonics:['s','a'], decode:[], home:'Sambut ahli keluarga dengan “Hello”. Minta anak ucap “Goodbye” ketika beredar.', transfer:'A new friend comes to your home. Greet them.'},
 {id:'robot', title:'Build a Robot', topic:'My Body', scene:'BOLT Robotics Lab', tint:'#25b8c8', verb:'Install a part', mechanic:'Select or drag body parts into the assembly bay.', words:['head','hand','leg','arm','foot','shoulder'], pool:['head','hand','leg','arm','foot','shoulder'], tasks:[
 ['Attach the head.','head','BOLT needs a part to look around.'],
 ['Attach the hand.','hand','BOLT needs to pick up a tool.'],
 ['Attach the leg.','leg','BOLT needs a part to walk.'],
 ['Attach the arm.','arm','BOLT needs to reach up.'],
 ['Attach the foot.','foot','BOLT needs a part to stand on.'],
 ['Attach the shoulder.','shoulder','BOLT needs a joint between its body and arm.']],
 model:'This is my hand. I can wave.', phonics:['t'], decode:['at','sat'], home:'Minta anak tunjuk bahagian badan sendiri dengan arahan “Touch your head” dan “Show me your hand”.', transfer:'Point to the same body part on a toy and name it.'},
 {id:'training', title:'Superhero Training', topic:'Actions', scene:'Sky Training Deck', tint:'#e17d57', verb:'Do the action', mechanic:'Control a hero and perform actions to advance along the course.', words:['walk','jump','stop','clap','turn','run'], pool:['walk','jump','stop','clap','turn','run'], tasks:[
 ['Walk towards the gate.','walk','The gate is ahead.'],
 ['Jump over the beam.','jump','A low beam blocks the path.'],
 ['Stop at the line.','stop','Wait for the gate to open.'],
 ['Clap your hands.','clap','Your teammate has finished training.'],
 ['Turn to face the other way.','turn','A teammate is behind you.'],
 ['Run to the finish.','run','The finish line is clear.']],
 model:'I can jump. Can you jump?', phonics:['p'], decode:['pat','tap','sap'], home:'Beri arahan “Jump”, “Walk” atau “Stop” secara rawak. Tukar peranan supaya anak pula beri arahan.', transfer:'Give someone a new action instruction to follow.'},
 {id:'rainbow', title:'Rainbow Rescue', topic:'Colours', scene:'Rainbow Observatory', tint:'#d963a8', verb:'Restore a light', mechanic:'Move coloured crystals into a lantern to light the bridge.', words:['red','blue','yellow','green','pink','purple'], pool:['red','blue','yellow','green','pink','purple'], tasks:[
 ['Put the red crystal in the lantern.','red','A lantern on the bridge has gone out.'],
 ['Put the blue crystal in the lantern.','blue','The next section is dark.'],
 ['Put the yellow crystal in the lantern.','yellow','Light the way to the tower.'],
 ['Put the green crystal in the lantern.','green','Light the arch near the tower.'],
 ['Put the pink crystal in the lantern.','pink','Light the tower steps.'],
 ['Put the purple crystal in the lantern.','purple','Light the final lantern.']],
 model:'I can see a blue light.', phonics:['i'], decode:['sit','tip','pit'], home:'Minta anak cari satu benda biru dan satu benda merah berdekatan. Galakkan ayat “I can see a blue …”.', transfer:'Describe the colour of a real object you choose.'},
 {id:'treasure', title:'Treasure Hunt', topic:'Numbers', scene:'Treasure Cavern', tint:'#e5aa4b', verb:'Count into the chest', mechanic:'Gather individual gems, then close the chest when the quantity matches.', words:['one','two','three','four','five','six'], pool:['one','two','three','four','five','six'], tasks:[
 ['Put two gems in the chest.','two','The first chest needs a small delivery.'],
 ['Put one gem in the chest.','one','A second chest opens.'],
 ['Put three gems in the chest.','three','A chest glows beside the wall.'],
 ['Put four gems in the chest.','four','Deliver gems to the deep cavern.'],
 ['Put five gems in the chest.','five','Fill another chest for BOLT.'],
 ['Put six gems in the chest.','six','Stock the final treasure chest.']],
 model:'I have two gems. Let’s count them.', phonics:['n'], decode:['pin','pan','tin','ant'], home:'Guna pembilang sebenar. Minta “Give me two spoons”, kemudian tukar jumlah dan objek.', transfer:'Ask for a different number of a real object. Count aloud.'}
];
window.course.push(
 {id:'shapes',title:'Shape Kingdom',topic:'Shapes',scene:'Castle Workshop',tint:'#60bd8f',verb:'Build the castle',mechanic:'Fit shape blocks into the castle. Tap a block or drag it to the blueprint.',words:['circle','square','triangle','rectangle','oval','diamond'],pool:['circle','square','triangle','rectangle','oval','diamond'],tasks:[
 ['Put the square in the wall.','square','Start building the castle wall.'],
 ['Put the triangle on the roof.','triangle','The roof needs its top piece.'],
 ['Put the circle above the door.','circle','Give the castle a round window.'],
 ['Put the rectangle in the doorway.','rectangle','Add a door for the castle.'],
 ['Put the oval on the left tower.','oval','Light up the tower with a window.'],
 ['Put the diamond on the flag.','diamond','Finish the flag above the castle.']],
 model:'This is a square. This is a triangle.',phonics:[],decode:['sat','pin','tap','ant'],home:'Bina sebuah rumah daripada bentuk kertas. Minta anak sebut bentuk dulu, kemudian tunjuk tempatnya.',transfer:'Find a circle and a rectangle at home. Name each shape.'},
 {id:'challenge',circuit:true,title:'Hero Challenge I',topic:'Revision',scene:'Hero Academy Review',tint:'#e7b35f',verb:'Complete the review circuit',mechanic:'Help the team again in six short challenges using words you have already met.',words:[],pool:[],tasks:[
 ['AIM is leaving. Give AIM a goodbye card.','goodbye','The team is going home.',0],
 ['BOLT wants to look around. Put on the head.','head','The robot is almost ready.',1],
 ['Jump over the low beam.','jump','The beam is across your path.',2],
 ['Light the bridge with the blue crystal.','blue','A lantern needs a crystal.',3],
 ['Count two gems into the chest.','two','Pack the gems for the team.',4],
 ['Use the triangle to finish the castle roof.','triangle','The roof needs its final piece.',5]],
 model:'Let’s help the heroes again.',phonics:[],decode:['pan','sit','pat','tin'],home:'Ulang tiga arahan daripada misi lepas sambil bermain. Tukar urutan supaya anak perlu mendengar setiap arahan.',transfer:'Show someone one thing you can do. Say it in English.'}
);

window.course.push(
 {id:'family',title:'Family Adventure',topic:'My Family',scene:'Wonder Village Picnic',tint:'#c18c48',verb:'Deliver picnic baskets',mechanic:'Give each basket to the family member in the instruction. Tap a portrait or drag it to the picnic scene.',words:['mum','dad','sister','brother','grandma','grandad'],pool:['mum','dad','sister','brother','grandma','grandad'],tasks:[
 ['Give the basket to Mum.','mum','The picnic is about to start.'],
 ['Give the next basket to Dad.','dad','Help set out the food.'],
 ['Give a basket to your sister.','sister','There is another place at the picnic.'],
 ['Give your brother a basket.','brother','Take another basket to the table.'],
 ['Take this basket to Grandma.','grandma','A guest is waiting by the table.'],
 ['Give the last basket to Grandad.','grandad','This is the final delivery.']],
 model:'This is my mum. This is my dad.',phonics:['m'],decode:['mat','map','man'],home:'Guna gambar keluarga, orang yang menjaga anak atau watak rekaan. Sebut nama ahli keluarga yang biasa digunakan oleh anak.',transfer:'Choose someone you know well. Tell us who they are.'},
 {id:'house',title:'Mystery House',topic:'My House',scene:'Wonder Village Mystery House',tint:'#b675ac',verb:'Explore the house',mechanic:'Follow the spoken clue to open the right room. Each correct choice lights up a room on the map.',words:['kitchen','bedroom','bathroom','living room','dining room','garden'],pool:['kitchen','bedroom','bathroom','living room','dining room','garden'],tasks:[
 ['Open the kitchen.','kitchen','Look for the room where people cook.'],
 ['Go to the bedroom.','bedroom','Look for the room with a bed.'],
 ['Open the bathroom.','bathroom','Look for the room with a bath.'],
 ['Go to the living room.','living room','Look for the room with a sofa.'],
 ['Open the dining room.','dining room','Look for the room with a dining table.'],
 ['Go out to the garden.','garden','Look for the space where plants grow.']],
 model:'This is the kitchen. We cook here.',phonics:['d'],decode:['mad','sad','dad','did'],home:'Di rumah, beri arahan seperti “Go to the kitchen” jika sesuai. Anak boleh tunjuk arah atau pilih bilik pada gambar.',transfer:'Choose a room and say one thing people do there.'}
);

window.course.push(
 {id:'toys',title:'Toy Factory',topic:'Toys',scene:'Wonder Village Toy Factory',verb:'Pack toy orders',mechanic:'Choose the toy named in each order. The factory packs it for delivery.',words:['ball','doll','train','kite','teddy','drum'],pool:['ball','doll','train','kite','teddy','drum'],tasks:[
 ['Pack the ball.','ball','The first box is ready.'],
 ['Put the doll in the box.','doll','A new order has arrived.'],
 ['Pack the train.','train','Check the next delivery.'],
 ['Put the kite in the box.','kite','Here comes an empty box.'],
 ['Pack the teddy.','teddy','There is one more order to check.'],
 ['Put the drum in the box.','drum','Finish the last toy delivery.']],
 model:'This is a ball. This is a train.',phonics:['g'],decode:['tag','dig','gig'],home:'Letak dua mainan di hadapan anak. Minta “Give me the ball”, kemudian tukar peranan.',transfer:'Point to a toy and tell us what it is.'},
 {id:'safari',title:'Safari Rescue',topic:'Animals',scene:'Wonder Village Wildlife Sanctuary',verb:'Guide animals to safety',mechanic:'Listen for the animal that needs help. Choose it to guide it to the ranger’s clearing.',words:['lion','zebra','elephant','giraffe','monkey','rhino'],pool:['lion','zebra','elephant','giraffe','monkey','rhino'],tasks:[
 ['Guide the lion to the clearing.','lion','The ranger has opened a safe route.'],
 ['Help the zebra cross.','zebra','An animal is waiting beside the path.'],
 ['Guide the elephant to the clearing.','elephant','There is room beside the water.'],
 ['Help the giraffe cross.','giraffe','The ranger is ready for the next animal.'],
 ['Guide the monkey to the clearing.','monkey','Watch the path by the tree.'],
 ['Help the rhino cross.','rhino','The last animal is waiting.']],
 model:'This is a zebra. It has stripes.',phonics:['o'],decode:['dog','dot','pot'],home:'Lihat gambar haiwan. Minta anak tunjuk zebra atau gajah dan sebut namanya dalam English.',transfer:'Choose an animal and tell us one thing you notice.'},
 {id:'fruit',title:'Fruit Farm',topic:'Fruits',scene:'Wonder Village Orchard',verb:'Fill the fruit basket',mechanic:'Pick the fruit and count how many you need. Check the basket when it matches the order.',words:['apple','banana','orange','pear','mango','plum'],pool:['apple','banana','orange','pear','mango','plum'],tasks:[
 ['Put two apples in the basket.','apple','Fill the first fruit order.',null,2],
 ['Put one banana in the basket.','banana','Pick for the next order.',null,1],
 ['Put three oranges in the basket.','orange','Count as you pick.',null,3],
 ['Put two pears in the basket.','pear','A new basket is ready.',null,2],
 ['Put one mango in the basket.','mango','Check the fruit and the number.',null,1],
 ['Put three plums in the basket.','plum','The last order is ready.',null,3]],
 model:'This is an apple. Here are two apples.',phonics:['c'],decode:['cat','can','cot'],home:'Guna buah atau gambar buah. Beri arahan seperti “Put two apples in the basket”.',transfer:'Tell someone which fruit you would like and how many.'}
);

window.course.push(
 {id:'chef',title:'Little Chef',topic:'Food & Drinks',scene:'Wonder Village Kitchen',mechanic:'Listen to each order, add the food or drinks to the tray, then serve it.',words:['bread','cheese','milk','water','rice','soup'],pool:['bread','cheese','milk','water','rice','soup'],tasks:[
 ['Put the bread on the tray.','bread','The first customer is waiting.',null,['bread']],
 ['Serve the cheese and the milk.','cheese','This customer ordered two things.',null,['cheese','milk']],
 ['Put the milk and the bread on the tray.','milk','Get both parts of the order.',null,['milk','bread']],
 ['Serve a glass of water.','water','Someone has asked for a drink.',null,['water']],
 ['Put the rice and the soup on the tray.','rice','The lunch order is ready.',null,['rice','soup']],
 ['Serve the soup and the water.','soup','Check both parts of the final order.',null,['soup','water']]],
 model:'Here is your bread. Would you like some milk?',phonics:['k'],decode:['kit','kid','skip'],home:'Gunakan pinggan kosong dan gambar makanan. Minta anak sediakan “bread and milk”, kemudian tukar peranan.',transfer:'Pretend to order a food and a drink. Say “Can I have …, please?”'},
 {id:'village-challenge',title:'Hero Challenge II',topic:'Revision',scene:'Wonder Village Review',circuit:true,mechanic:'Revisit six places in Wonder Village. Listen to a new instruction at each stop.',words:[],pool:[],tasks:[
 ['Dad is at the picnic. Take a basket to Dad.','dad','Help at the picnic.',7],
 ['Find the bathroom, where you wash your hands.','bathroom','Check the house map.',8],
 ['A customer wants a train. Pack it for them.','train','Check the toy order.',9],
 ['The elephant is waiting. Help it cross.','elephant','Help the ranger.',10],
 ['Collect two apples for the kitchen.','apple','Fill the orchard order.',11,2],
 ['A customer would like bread and milk. Serve them both.','bread','Check both parts of the order.',12,['bread','milk']]],
 model:'Let’s help our friends in Wonder Village.',phonics:[],decode:['cat','dog','kit','mad'],home:'Main semula satu situasi daripada Wonder Village dengan barang sebenar atau gambar. Cuba arahan baharu menggunakan perkataan yang sama.',transfer:'Tell someone about one thing you did in Wonder Village.'}
);

window.course.push(
 {id:'fashion',title:'Fashion Adventure',topic:'Clothes',scene:'Adventure City Costume Studio',mechanic:'Listen to what the hero needs. Pick the right clothes and pack the kit for the next adventure.',words:['T-shirt','trousers','hat','trainers','jacket','socks'],pool:['T-shirt','trousers','hat','trainers','jacket','socks'],tasks:[
 ['Pack the T-shirt.','T-shirt','AIM is getting his kit ready.'],
 ['Put the trousers in the kit.','trousers','There is room for another item.'],
 ['Pack the hat.','hat','MIRA is going out in the sun.'],
 ['Put the trainers in the kit.','trainers','DAN is getting ready to run.'],
 ['Pack the jacket.','jacket','It may be cool outside.'],
 ['Put the socks in the kit.','socks','Finish packing the hero kit.']],
 model:'These are my trainers. This is my hat.',phonics:['e'],decode:['ten','pen','net'],home:'Gunakan pakaian sebenar. Minta anak capai topi atau stoking selepas mendengar nama dalam English.',transfer:'Pick something you wear. Tell us what it is.'},
 {id:'feelings',title:'Emotion Island',topic:'Feelings',scene:'Adventure City Emotion Island',mechanic:'Listen to how the speaker says they feel. Choose a matching feeling to light a lantern.',words:['happy','sad','angry','scared','tired','surprised'],pool:['happy','sad','angry','scared','tired','surprised'],tasks:[
 ['I feel happy. Find happy.','happy','Listen to the words the speaker uses.'],
 ['I feel sad. Find sad.','sad','It is okay to feel sad.'],
 ['I feel angry. Find angry.','angry','It is okay to name a big feeling.'],
 ['I feel scared. Find scared.','scared','We can tell a trusted person when we feel scared.'],
 ['I feel tired. Find tired.','tired','Think of the feeling when you need to rest.'],
 ['I feel surprised. Find surprised.','surprised','A surprise can feel different for everyone.']],
 model:'I feel happy today. How do you feel?',phonics:['u'],decode:['sun','cup','mud'],home:'Minta anak pilih perkataan untuk perasaan sendiri jika mahu. Dengar jawapannya dan beri ruang tanpa memaksa.',transfer:'Use “I feel …” to describe a feeling of your choice.'},
 {id:'weather',title:'Weather Station',topic:'Weather',scene:'Adventure City Weather Lab',mechanic:'Listen to the forecast, then select the weather to send it to the station display.',words:['sunny','rainy','cloudy','windy','stormy','foggy'],pool:['sunny','rainy','cloudy','windy','stormy','foggy'],tasks:[
 ['The forecast is sunny. Set the display to sunny.','sunny','The sky is bright and clear.'],
 ['The forecast is rainy. Set the display to rainy.','rainy','Raindrops are falling.'],
 ['The forecast is cloudy. Set the display to cloudy.','cloudy','Clouds cover much of the sky.'],
 ['The forecast is windy. Set the display to windy.','windy','Look at the leaves moving.'],
 ['The forecast is stormy. Set the display to stormy.','stormy','The storm is shown as an illustration.'],
 ['The forecast is foggy. Set the display to foggy.','foggy','Faraway buildings are hard to see.']],
 model:'It is sunny today. What is the weather like where you are?',phonics:['r'],decode:['red','run','rat'],home:'Lihat cuaca dari tingkap. Pilih satu perkataan English untuk menerangkannya.',transfer:'Look outside and tell us what the weather is like.'}
);

window.course.push(...[
 {
  "id": "transport",
  "title": "City Explorer",
  "topic": "Transport",
  "scene": "City Transport Hub",
  "mechanic": "Send the named vehicle to its stop.",
  "words": [
   "bus",
   "train",
   "bicycle",
   "car",
   "boat",
   "aeroplane"
  ],
  "pool": [
   "bus",
   "train",
   "bicycle",
   "car",
   "boat",
   "aeroplane"
  ],
  "tasks": [
   [
    "Send the bus to the bus stop.",
    "bus",
    "Listen, then make your choice."
   ],
   [
    "Get the train ready to leave.",
    "train",
    "Listen, then make your choice."
   ],
   [
    "Find the bicycle for the ride.",
    "bicycle",
    "Listen, then make your choice."
   ],
   [
    "Send the car to the pick-up point.",
    "car",
    "Listen, then make your choice."
   ],
   [
    "Get the boat ready at the river.",
    "boat",
    "Listen, then make your choice."
   ],
   [
    "Get the aeroplane ready to leave.",
    "aeroplane",
    "Listen, then make your choice."
   ]
  ],
  "model": "This is a bus. We can go by bus.",
  "phonics": [
   "h"
  ],
  "decode": [
   "hat",
   "hen",
   "hot"
  ],
  "home": "Tunjuk gambar dua kenderaan dan minta anak pilih yang disebut.",
  "transfer": "Tell us which vehicle you would take on a trip."
 },
 {
  "id": "school",
  "title": "School Mystery",
  "topic": "School",
  "scene": "City Classroom",
  "mechanic": "Listen for the missing school item and return it to the desk.",
  "words": [
   "pencil",
   "book",
   "school bag",
   "ruler",
   "rubber",
   "scissors"
  ],
  "pool": [
   "pencil",
   "book",
   "school bag",
   "ruler",
   "rubber",
   "scissors"
  ],
  "tasks": [
   [
    "Find the pencil for writing.",
    "pencil",
    "Listen, then make your choice."
   ],
   [
    "Put the book on the desk.",
    "book",
    "Listen, then make your choice."
   ],
   [
    "Find the school bag.",
    "school bag",
    "Listen, then make your choice."
   ],
   [
    "Put the ruler on the desk.",
    "ruler",
    "Listen, then make your choice."
   ],
   [
    "Find the rubber.",
    "rubber",
    "Listen, then make your choice."
   ],
   [
    "Put the scissors on the desk.",
    "scissors",
    "Listen, then make your choice."
   ]
  ],
  "model": "Here is my pencil. Here is my book.",
  "phonics": [
   "b"
  ],
  "decode": [
   "bat",
   "bed",
   "bin"
  ],
  "home": "Gunakan barang sekolah sebenar atau gambar. Sebut nama barang dan minta anak mencarinya.",
  "transfer": "Show one school item and say what you use it for."
 },
 {
  "id": "routine",
  "title": "A Hero’s Day",
  "topic": "Daily Routines",
  "scene": "Hero Home",
  "mechanic": "Listen to each action and add it to the hero’s timeline.",
  "words": [
   "wake up",
   "brush my teeth",
   "get dressed",
   "have breakfast",
   "go to school",
   "go to bed"
  ],
  "pool": [
   "wake up",
   "brush my teeth",
   "get dressed",
   "have breakfast",
   "go to school",
   "go to bed"
  ],
  "tasks": [
   [
    "First, I wake up.",
    "wake up",
    "Listen, then make your choice."
   ],
   [
    "Next, I brush my teeth.",
    "brush my teeth",
    "Listen, then make your choice."
   ],
   [
    "Then I get dressed.",
    "get dressed",
    "Listen, then make your choice."
   ],
   [
    "After that, I have breakfast.",
    "have breakfast",
    "Listen, then make your choice."
   ],
   [
    "Now I go to school.",
    "go to school",
    "Listen, then make your choice."
   ],
   [
    "At night, I go to bed.",
    "go to bed",
    "Listen, then make your choice."
   ]
  ],
  "model": "First I wake up. Then I brush my teeth.",
  "phonics": [
   "f"
  ],
  "decode": [
   "fan",
   "fin",
   "fun"
  ],
  "home": "Susun gambar mengikut rutin sebenar anak. Gunakan first, next dan then.",
  "transfer": "Tell us two things you do in the morning."
 },
 {
  "id": "city-challenge",
  "title": "Hero Challenge III",
  "topic": "Revision",
  "scene": "Adventure City Celebration",
  "circuit": true,
  "mechanic": "Follow a new English instruction at each city station.",
  "words": [],
  "pool": [],
  "tasks": [
   [
    "The hero is going for a run. Pack the trainers.",
    "trainers",
    "Get the hero kit ready.",
    14
   ],
   [
    "I feel angry. Light the matching lantern.",
    "angry",
    "Listen to the speaker.",
    15
   ],
   [
    "Clouds cover the sky. Set the forecast to cloudy.",
    "cloudy",
    "Update the display.",
    16
   ],
   [
    "These passengers need the bus. Send it to the stop.",
    "bus",
    "Help the passengers.",
    17
   ],
   [
    "It is reading time. Find the book.",
    "book",
    "Help in the classroom.",
    18
   ],
   [
    "It is night. I go to bed. Add that to the timeline.",
    "go to bed",
    "Finish the hero’s day.",
    19
   ]
  ],
  "model": "Let’s finish our Adventure City tour.",
  "phonics": [],
  "decode": [
   "hat",
   "bin",
   "fun",
   "red"
  ],
  "home": "Pilih dua situasi Adventure City dan beri arahan baharu menggunakan perkataan yang sama.",
  "transfer": "Tell us one thing you did in Adventure City."
 }
]);

window.course.push(...[
 {
  "id": "kitten",
  "title": "Rescue the Kitten",
  "topic": "Positions",
  "scene": "Mystery Island Greenhouse",
  "mechanic": "Listen to the clue, then choose where to look around the crate.",
  "words": [
   "in",
   "on",
   "under",
   "next to",
   "behind",
   "in front of"
  ],
  "pool": [
   "in",
   "on",
   "under",
   "next to",
   "behind",
   "in front of"
  ],
  "tasks": [
   [
    "Look in the crate.",
    "in",
    "Listen and make your choice."
   ],
   [
    "Look on the crate.",
    "on",
    "Listen and make your choice."
   ],
   [
    "Look under the crate.",
    "under",
    "Listen and make your choice."
   ],
   [
    "Look next to the crate.",
    "next to",
    "Listen and make your choice."
   ],
   [
    "Look behind the crate.",
    "behind",
    "Listen and make your choice."
   ],
   [
    "Look in front of the crate.",
    "in front of",
    "Listen and make your choice."
   ]
  ],
  "model": "The kitten is in the crate. Where is it now?",
  "phonics": [
   "l"
  ],
  "decode": [
   "lap",
   "lid",
   "log"
  ],
  "home": "Guna kotak dan mainan. Minta anak letakkan mainan di dalam, di atas atau di bawah kotak.",
  "transfer": "Hide a toy and tell us where it is."
 },
 {
  "id": "monster",
  "title": "Monster Creator",
  "topic": "Describing Things",
  "scene": "Mystery Island Creature Workshop",
  "mechanic": "Listen to the description and change the friendly creature to match.",
  "words": [
   "big",
   "small",
   "tall",
   "short",
   "round",
   "long"
  ],
  "pool": [
   "big",
   "small",
   "tall",
   "short",
   "round",
   "long"
  ],
  "tasks": [
   [
    "Make a big monster.",
    "big",
    "Listen and make your choice."
   ],
   [
    "Make a small monster.",
    "small",
    "Listen and make your choice."
   ],
   [
    "Make a tall monster.",
    "tall",
    "Listen and make your choice."
   ],
   [
    "Make a short monster.",
    "short",
    "Listen and make your choice."
   ],
   [
    "Give the monster a round body.",
    "round",
    "Listen and make your choice."
   ],
   [
    "Give the monster a long body.",
    "long",
    "Listen and make your choice."
   ]
  ],
  "model": "This monster is small. Its body is round.",
  "phonics": [
   "j"
  ],
  "decode": [
   "jam",
   "jet",
   "jog"
  ],
  "home": "Lukis dua watak. Sebut satu ciri seperti “big” atau “round” dan minta anak tunjuk lukisan yang sepadan.",
  "transfer": "Describe a creature you would like to draw."
 },
 {
  "id": "picnic",
  "title": "Picnic Party",
  "topic": "Likes & Dislikes",
  "scene": "Mystery Island Picnic",
  "mechanic": "Listen to what the guests say. Put foods they like on the picnic mat and set the others aside.",
  "words": [
   "likes",
   "does not like"
  ],
  "pool": [
   "likes",
   "does not like"
  ],
  "tasks": [
   [
    "I like apples. Put the apple on my picnic mat.",
    "likes",
    "Listen and make your choice."
   ],
   [
    "I do not like bananas. Set the banana aside.",
    "does not like",
    "Listen and make your choice."
   ],
   [
    "I like bread. Put the bread on my picnic mat.",
    "likes",
    "Listen and make your choice."
   ],
   [
    "I do not like cheese. Set the cheese aside.",
    "does not like",
    "Listen and make your choice."
   ],
   [
    "I like pears. Put the pear on my picnic mat.",
    "likes",
    "Listen and make your choice."
   ],
   [
    "I do not like oranges. Set the orange aside.",
    "does not like",
    "Listen and make your choice."
   ]
  ],
  "model": "I like apples. I do not like bananas.",
  "phonics": [
   "v"
  ],
  "decode": [
   "van",
   "vet"
  ],
  "home": "Ajak anak beritahu makanan yang disukai atau tidak disukai dengan “I like …” dan “I do not like …”.",
  "transfer": "Tell us one food you like and one you do not like."
 }
]);

window.course.push(...[
 {
  "id": "detective",
  "title": "Little Detective",
  "topic": "Asking Questions",
  "scene": "Island Detective Office",
  "mechanic": "Choose the question word that will help you find the clue.",
  "model": "Where is the bag? I ask where to find a place.",
  "words": [
   "what",
   "where",
   "who",
   "which",
   "when",
   "how many"
  ],
  "pool": [
   "what",
   "where",
   "who",
   "which",
   "when",
   "how many"
  ],
  "tasks": [
   [
    "What is in the box? Choose the question word for a thing.",
    "what",
    "Listen, then choose."
   ],
   [
    "The key is missing. Choose a question word to ask about its place.",
    "where",
    "Listen, then choose."
   ],
   [
    "Choose a question word to ask about a person.",
    "who",
    "Listen, then choose."
   ],
   [
    "There are two doors. Which door is open? Choose the question word.",
    "which",
    "Listen, then choose."
   ],
   [
    "Choose a question word to ask about a time.",
    "when",
    "Listen, then choose."
   ],
   [
    "Choose a question phrase to ask for a number.",
    "how many",
    "Listen, then choose."
   ]
  ],
  "phonics": [],
  "decode": [
   "sit",
   "map",
   "red"
  ],
  "home": "Main semula contoh situasi ini bersama anak. Beri masa untuk anak dengar dan jawab dalam English.",
  "transfer": "Ask someone a question beginning with where."
 },
 {
  "id": "shopping",
  "title": "Supermarket Mission",
  "topic": "Shopping",
  "scene": "Island Supermarket",
  "mechanic": "Listen to the order, fill the trolley and check out.",
  "model": "Can I have bread and milk, please?",
  "words": [
   "bread",
   "milk",
   "apple",
   "banana",
   "rice",
   "water"
  ],
  "pool": [
   "bread",
   "milk",
   "apple",
   "banana",
   "rice",
   "water"
  ],
  "tasks": [
   [
    "Buy bread and milk.",
    "bread",
    "Check the whole shopping order.",
    null,
    [
     "bread",
     "milk"
    ]
   ],
   [
    "Buy two apples.",
    "apple",
    "Check the whole shopping order.",
    null,
    [
     "apple",
     "apple"
    ]
   ],
   [
    "Buy a banana and some water.",
    "banana",
    "Check the whole shopping order.",
    null,
    [
     "banana",
     "water"
    ]
   ],
   [
    "Buy some rice.",
    "rice",
    "Check the whole shopping order.",
    null,
    [
     "rice"
    ]
   ],
   [
    "Buy some milk.",
    "milk",
    "Check the whole shopping order.",
    null,
    [
     "milk"
    ]
   ],
   [
    "Buy water and bread.",
    "water",
    "Check the whole shopping order.",
    null,
    [
     "water",
     "bread"
    ]
   ]
  ],
  "phonics": [],
  "decode": [
   "sit",
   "map",
   "red"
  ],
  "home": "Main semula contoh situasi ini bersama anak. Beri masa untuk anak dengar dan jawab dalam English.",
  "transfer": "Ask politely for two things you need from the shop."
 },
 {
  "id": "cafe",
  "title": "Hero Café",
  "topic": "Conversations",
  "scene": "Island Hero Café",
  "mechanic": "Listen to the other speaker and pick a reply that fits the conversation.",
  "model": "Would you like some water? Yes, please.",
  "words": [
   "hello",
   "yes, please",
   "no, thank you",
   "here you are",
   "thank you",
   "goodbye"
  ],
  "pool": [
   "hello",
   "yes, please",
   "no, thank you",
   "here you are",
   "thank you",
   "goodbye"
  ],
  "tasks": [
   [
    "A guest arrives and says hello. Greet them.",
    "hello",
    "Listen, then choose."
   ],
   [
    "Would you like some water? Accept the offer politely.",
    "yes, please",
    "Listen, then choose."
   ],
   [
    "Would you like more milk? You have enough. Decline politely.",
    "no, thank you",
    "Listen, then choose."
   ],
   [
    "Can I have my drink, please? Hand it to the guest.",
    "here you are",
    "Listen, then choose."
   ],
   [
    "The guest hands you a menu. Thank them.",
    "thank you",
    "Listen, then choose."
   ],
   [
    "It is time to leave the café. Say a farewell.",
    "goodbye",
    "Listen, then choose."
   ]
  ],
  "phonics": [],
  "decode": [
   "sit",
   "map",
   "red"
  ],
  "home": "Main semula contoh situasi ini bersama anak. Beri masa untuk anak dengar dan jawab dalam English.",
  "transfer": "Role-play ordering a drink with someone at home."
 },
 {
  "id": "story",
  "title": "Magical Storybook",
  "topic": "Storytelling",
  "scene": "Island Story Library",
  "mechanic": "Listen to the short story, then find details from it. You can play the story again at any time.",
  "model": "Mira took a green bag to the pond. She saw a duck by the water. The bread was for Mira’s lunch. After lunch, she went home.",
  "words": [
   "MIRA",
   "green bag",
   "pond",
   "duck",
   "bread",
   "home"
  ],
  "pool": [
   "MIRA",
   "green bag",
   "pond",
   "duck",
   "bread",
   "home"
  ],
  "tasks": [
   [
    "Who took the bag to the pond?",
    "MIRA",
    "Listen, then choose."
   ],
   [
    "Which bag did Mira take?",
    "green bag",
    "Listen, then choose."
   ],
   [
    "Where did Mira go first?",
    "pond",
    "Listen, then choose."
   ],
   [
    "Which animal did Mira see?",
    "duck",
    "Listen, then choose."
   ],
   [
    "What was in Mira’s lunch?",
    "bread",
    "Listen, then choose."
   ],
   [
    "Where did Mira go after lunch?",
    "home",
    "Listen, then choose."
   ]
  ],
  "phonics": [],
  "decode": [
   "sit",
   "map",
   "red"
  ],
  "home": "Main semula contoh situasi ini bersama anak. Beri masa untuk anak dengar dan jawab dalam English.",
  "transfer": "Retell the beginning and the ending in your own words."
 },
 {
  "id": "quest",
  "title": "English Adventure Quest",
  "topic": "Language Application",
  "scene": "Mystery Island Trail",
  "mechanic": "Use English to solve six clues along the island trail.",
  "model": "Help the team complete six stops on the island.",
  "words": [],
  "pool": [],
  "tasks": [
   [
    "Check behind the crate for the kitten.",
    "behind",
    "Listen, then act on the clue.",
    21
   ],
   [
    "You have brushed your teeth. Now get dressed.",
    "get dressed",
    "Listen, then act on the clue.",
    19
   ],
   [
    "The next trip is on water. Pick the boat.",
    "boat",
    "Listen, then act on the clue.",
    17
   ],
   [
    "We need bread and milk for the trip. Put them in the trolley.",
    "bread",
    "Listen, then act on the clue.",
    25,
    [
     "bread",
     "milk"
    ]
   ],
   [
    "A friend gives you a map. Reply politely.",
    "thank you",
    "Listen, then act on the clue.",
    26
   ],
   [
    "In the story, where did Mira see the duck?",
    "pond",
    "Listen, then act on the clue.",
    27
   ]
  ],
  "phonics": [],
  "decode": [
   "sit",
   "map",
   "red"
  ],
  "home": "Main semula contoh situasi ini bersama anak. Beri masa untuk anak dengar dan jawab dalam English.",
  "transfer": "Give someone two short instructions to follow.",
  "circuit": true
 },
 {
  "id": "final",
  "title": "Ultimate English Hero",
  "topic": "Final Assessment",
  "scene": "Hero Championship Arena",
  "mechanic": "Try six tasks. Each first answer counts. You can replay the spoken instructions.",
  "model": "Listen carefully and show what you can do.",
  "words": [],
  "pool": [],
  "tasks": [
   [
    "You meet a friend just after breakfast. Choose the right greeting.",
    "good morning",
    "Listen, then act on the clue.",
    0
   ],
   [
    "Choose the part that helps Bolt hold a tool.",
    "hand",
    "Listen, then act on the clue.",
    1
   ],
   [
    "Pick a shape with three sides for the roof.",
    "triangle",
    "Listen, then act on the clue.",
    5
   ],
   [
    "Choose the room where you make lunch.",
    "kitchen",
    "Listen, then act on the clue.",
    8
   ],
   [
    "Look below the crate. Which word means below it?",
    "under",
    "Listen, then act on the clue.",
    21
   ],
   [
    "Would you like another drink? You do not want one. Choose a polite reply.",
    "no, thank you",
    "Listen, then act on the clue.",
    26
   ]
  ],
  "phonics": [],
  "decode": [
   "sit",
   "map",
   "red"
  ],
  "home": "Main semula contoh situasi ini bersama anak. Beri masa untuk anak dengar dan jawab dalam English.",
  "transfer": "Tell an adult what you enjoyed and one English word you remember.",
  "circuit": true,
  "assessment": true
 }
]);

window.course.forEach(mission=>{
 mission.assessmentNotes = 'Independent first response after a prompt; errors and visual help are logged separately.';
 mission.mapping = 'Draft Pre-A1 descriptor alignment and broad KPM communication/literacy alignment.';
 mission.prerequisites = 'Follow a modelled one-step prompt. Adult may model controls before assessment.';
 mission.accessibility = 'Keyboard and touch controls, text version, colour names for assistive technology, reduced motion.';
 mission.exposure = mission.id==='robot'?['attach','wave']:mission.id==='rainbow'?['crystal','lantern']:mission.id==='treasure'?['gem','chest']:mission.id==='training'?['gate','beam']:['teammate','academy'];
 mission.instructions = mission.tasks.map(task=>task[0]);
 mission.dialogue = [mission.model,mission.transfer];
 mission.hintProgression = ['Independent response','Replay prompt','Show illustration or cue','Model with an adult','Fresh recheck'];
 mission.ageVariants = [4,5,6,7].map(age=>({id:mission.id+'-'+age,age,levels:['Foundation','Developing','Advanced'],coreCount:age-1}));
});

window.reviewPrompts = mission => {
 return {
    greetings:{hello:'A new friend arrives. Give them a hello card.',goodbye:'You are leaving the club. Say goodbye.', 'good morning':'You meet DAN before breakfast. Say good morning.','thank you':'MIRA helps you find your bag. Say thank you.','see you':'You will meet your friend again soon. Say see you.'},
    robot:{head:'Find BOLT’s head and install it.',hand:'Install the hand so BOLT can wave.',leg:'Install the leg so BOLT can walk.',arm:'Find an arm to help BOLT reach.',foot:'Give BOLT a foot to stand on.',shoulder:'Add the shoulder joint.'},
    training:{walk:'Walk back to the academy.',jump:'Jump over a puddle.',stop:'Stop near the closed door.',clap:'Clap for your teammate.',turn:'Turn towards the sound.',run:'Run to the safe finish line.'},
    rainbow:Object.fromEntries(mission.pool.map(color=>[color,'For the tower light, find a '+color+' crystal.'])),
    treasure:Object.fromEntries(mission.pool.map(n=>[n,'Count '+n+' gems for MIRA’s chest.'])),
    shapes:Object.fromEntries(mission.pool.map(shape=>[shape,'Choose the '+shape+' block for the castle.'])),
    challenge:{},
    family:Object.fromEntries(mission.pool.map(word=>[word,"A basket is ready. Give it to "+word+"."])),
    house:Object.fromEntries(mission.pool.map(word=>[word,"Find the "+word+" on the house map."])),
    toys:Object.fromEntries(mission.pool.map(word=>[word,"Find the "+word+" for this delivery."])),
    safari:Object.fromEntries(mission.pool.map(word=>[word,"Show the ranger the "+word+"."])),
    fruit:Object.fromEntries(mission.pool.map(word=>[word,"Pick one "+word+" for the basket."])),
    chef:Object.fromEntries(mission.pool.map(word=>[word,"Serve the "+word+" on the tray."])),
    "village-challenge":{},
    fashion:Object.fromEntries(mission.pool.map(word=>[word,["trousers","trainers","socks"].includes(word)?"Add the "+word+" to the hero kit.":"Find the "+word+" for the hero kit."])),
    feelings:Object.fromEntries(mission.pool.map(word=>[word,"This time I feel "+word+". Choose that feeling."])),
    transport:Object.fromEntries(mission.pool.map(word=>[word,"Find the "+word+" for the next trip."])),
    school:Object.fromEntries(mission.pool.map(word=>[word,"Find the "+word+" for the classroom."])),
    routine:Object.fromEntries(mission.pool.map(word=>[word,"I "+word+". Add this action to the timeline."])),
    "city-challenge":{},
    kitten:Object.fromEntries(mission.pool.map(word=>[word,"Check "+word+" the crate for the kitten."])),
    monster:Object.fromEntries(mission.pool.map(word=>[word,"Build a monster with a "+word+" body."])),
    picnic:{"likes":"I like pears. Put the pear on my picnic mat.","does not like":"I do not like bread. Set the bread aside."},
    detective:Object.fromEntries(mission.tasks.map(([q,k])=>[k,q])),
    shopping:Object.fromEntries(mission.pool.map(word=>[word,"Add "+word+" to the trolley."])),
    cafe:Object.fromEntries(mission.tasks.map(([q,k])=>[k,q])),
    story:Object.fromEntries(mission.tasks.map(([q,k])=>[k,q])),
    quest:{},final:{},
    weather:Object.fromEntries(mission.pool.map(word=>[word,"Send the "+word+" forecast to the display."]))
   }[mission.id];
};

// Age-specific Fruit Farm pilot. The other missions continue using the shared route.
window.fruitRoutes = {
 4: {
  focus:'Listen and point',
  model:'This is an apple. Touch a picture to hear its name.',
  transfer:'Look at a real fruit. Point to it when someone says its name.',
  rounds:[
   {prompt:'Pick an apple.',items:['apple']},
   {prompt:'Find the banana.',items:['banana']},
   {prompt:'Pick an orange.',items:['orange']}
  ]
 },
 5: {
  focus:'Listen and count',
  model:'Here is one pear. Here are two apples.',
  transfer:'Say “two apples” or name another fruit and its number.',
  rounds:[
   {prompt:'Put two apples in the basket.',items:['apple','apple']},
   {prompt:'Put one banana in the basket.',items:['banana']},
   {prompt:'Put three oranges in the basket.',items:['orange','orange','orange']},
   {prompt:'Put two pears in the basket.',items:['pear','pear']}
  ]
 },
 6: {
  focus:'Follow two-part instructions',
  model:'First I picked two apples. Then I added one pear.',
  transfer:'Tell someone what you picked. Try “I picked two apples and one pear”.',
  rounds:[
   {prompt:'Pick two apples, then add one pear.',items:['apple','apple','pear']},
   {prompt:'First pick a banana, then add two oranges.',items:['banana','orange','orange']},
   {prompt:'Pick one mango, then add one plum.',items:['mango','plum']},
   {prompt:'Pick two pears, then add one apple.',items:['pear','pear','apple']}
  ]
 },
 7: {
  focus:'Listen to a customer and update the order',
  model:'I would like an apple and a banana, please. Actually, could I have a pear instead of the banana?',
  transfer:'Take an order from someone. Ask what has changed, then say “Here you are”.',
  rounds:[
   {prompt:'I would like one apple and one banana, please.',items:['apple','banana'],
    change:'Could I have a pear instead of the banana, please?',changedItems:['apple','pear'],swap:{out:'banana',in:'pear'}},
   {prompt:'I would like two oranges and a plum, please.',items:['orange','orange','plum'],
    change:'Actually, please take out one orange and add a mango.',changedItems:['orange','plum','mango']},
   {prompt:'Could I have two pears and one apple, please?',items:['pear','pear','apple'],
    change:'I only need one pear, please. Keep the apple.',changedItems:['pear','apple']}
  ]
 }
};

window.fruitFoundation = {
 4: {
  ...window.fruitRoutes[4], breakAfter:3, bonus:true,
  rounds:[
   ...window.fruitRoutes[4].rounds,
   {prompt:'Find the yellow banana.',items:['banana']},
   {prompt:'Give BOLT a pear.',items:['pear']}
  ]
 },
 5: {
  ...window.fruitRoutes[5],
  rounds:[...window.fruitRoutes[5].rounds,
   {prompt:'Pick three plums for the basket.',items:['plum','plum','plum']}
  ]
 },
 6: {
  ...window.fruitRoutes[6], breakAfter:4,
  rounds:[
   {prompt:'Pick two apples for the basket.',items:['apple','apple']},
   window.fruitRoutes[6].rounds[0],
   {prompt:'Put two plums in the basket.',items:['plum','plum']},
   window.fruitRoutes[6].rounds[1],
   window.fruitRoutes[6].rounds[2],
   {prompt:'Pick three oranges for the basket.',items:['orange','orange','orange']},
   window.fruitRoutes[6].rounds[3]
  ]
 },
 7: {
  ...window.fruitRoutes[7], breakAfter:4,
  rounds:[
   {prompt:'Could I have a mango, please?',items:['mango']},
   {prompt:'I would like two plums, please.',items:['plum','plum']},
   {prompt:'Could I have one orange and one pear, please?',items:['orange','pear']},
   window.fruitRoutes[7].rounds[0],
   {prompt:'One banana for my snack, please.',items:['banana']},
   {prompt:'Could I have two pears, please?',items:['pear','pear']},
   window.fruitRoutes[7].rounds[1]
  ]
 }
};


// Prompts are aligned with the existing task slots so the scene, answer and
// progress evidence stay linked even when an older learner hears a new clue.
const missionClues = {
 greetings:[
  'You meet a new teammate at the gate. Greet them.',
  'MIRA is going home and you are staying here. What do you say as she leaves?',
  'DAN arrives just after breakfast. Give him a greeting for this time of day.',
  'BOLT found your missing map and brought it back. What do you say?',
  'You and AIM have made plans to meet tomorrow. What do you say before you go?',
  'A new member comes through the gate. You want to introduce yourself. Which greeting should you start with?'
 ],
 robot:[
  'Fit the part that holds BOLT’s eyes.',
  'BOLT needs to grip a tool. Fit the part with fingers.',
  'Fit the part that bends at the knee.',
  'Fit the part that bends at the elbow.',
  'Fit the part that goes inside a shoe.',
  'Fit the joint where an arm meets the body.'
 ],
 training:[
  'The floor is slippery. Move towards the gate slowly, one step at a time.',
  'A beam blocks the floor. Get over it without touching it.',
  'The gate is closed. Stay at the line.',
  'Your teammate has finished. Make a sound by bringing your palms together.',
  'A voice calls from behind you. Face the other way.',
  'The finish line is clear. Move faster than a walk.'
 ],
 rainbow:[
  'Repair the lantern with a crystal the colour of a ripe strawberry.',
  'Choose the crystal the colour of a clear sky.',
  'Choose the crystal the colour of a ripe banana.',
  'Find a crystal the colour of fresh grass.',
  'Choose the crystal the colour of flamingo feathers.',
  'Find the crystal the colour of lavender flowers.'
 ],
 treasure:[
  'Put one gem in for AIM and one for MIRA. How many go in the chest altogether?',
  'You had two gems, but you gave one away. Put what is left in the chest.',
  'BOLT has two gems and finds one more. Put all his gems in the chest.',
  'Two heroes each bring two gems. Put them all in the chest.',
  'You find three gems by the door and two by the wall. Put them together.',
  'There are three gems on each side of the cave. Put all of them in the chest.'
 ],
 shapes:[
  'Build the wall with a shape that has four equal straight sides and four right angles.',
  'Finish the roof with a piece with three straight sides.',
  'Pick a window shaped like a wheel, with no corners.',
  'Choose a door with four right angles and two longer sides.',
  'Pick a rounded window shaped like an egg.',
  'Pick the badge shaped like the diamond on a playing card.'
 ],
 challenge:[
  'AIM is heading home. What do you say before he goes?',
  'BOLT cannot see the map yet. Fit the part with his eyes.',
  'The beam is in your way. Get over it without touching it.',
  'Light the bridge with the crystal the colour of a clear sky.',
  'Pack one gem for each of the two heroes.',
  'Finish the roof with the block that has three straight sides.'
 ],
 family:[
  'Give the first picnic basket to your mother.',
  'Take the next picnic basket to your father.',
  'You have a sibling called Maya. Give her a basket. Which family role is hers?',
  'You have a sibling called Ben. Give him a basket. Which family role is his?',
  'Take a basket to your mother’s mother.',
  'Take the last basket to your father’s father.'
 ],
 house:[
  'You want to cook lunch. Which room has the cooker?',
  'You need somewhere to sleep. Which room should you open?',
  'Your hands are muddy. Find the room where you can wash them.',
  'Find the room where everyone can sit on the sofa and watch a film.',
  'Dinner is ready. Find the room with the big table for meals.',
  'Take the watering can outside to where the flowers grow.'
 ],
 toys:[
  'Pack the toy you can kick across the grass.',
  'Pack the toy baby to put in its little bed.',
  'Find the toy that rolls along a track.',
  'Pack the toy that flies in the wind at the end of a string.',
  'Find the soft toy that looks like a bear.',
  'Pack the instrument you tap to make a beat.'
 ],
 safari:[
  'Guide the big cat with a mane to the clearing.',
  'Help the animal that looks like a horse with black and white stripes.',
  'Guide the animal that drinks with its long trunk.',
  'Help the animal that uses its long neck to reach leaves high up.',
  'Find the animal that swings between branches and has hands like ours.',
  'Help the large animal with a horn on its nose.'
 ],
 chef:[
  'I would like a slice of bread, please.',
  'I would like some cheese first, and a glass of milk with it.',
  'Could I have some milk and a slice of bread, please?',
  'I am thirsty. Could I have a glass of water, please?',
  'Could I have some rice and a bowl of soup, please?',
  'I would like a bowl of soup and a glass of water, please.'
 ],
 'village-challenge':[
  'Take a basket to your father at the picnic.',
  'Your hands are sticky. Find the room where you can wash them.',
  'The customer wants a toy that runs on tracks. Pack it.',
  'Help the animal with a long trunk cross the path.',
  'Could I have two apples for the kitchen, please?',
  'I would like bread and a glass of milk, please.'
 ],
 fashion:[
  'Pack the top with short sleeves that goes over your head.',
  'Pack the clothes with two long legs that you wear below your waist.',
  'The sun is bright. Pack something you can wear on your head.',
  'The hero is going for a run. Pack the shoes made for running.',
  'It is chilly outside. Pack the outer layer that zips up over your shirt.',
  'Pack what you put on your feet before you put on your shoes.'
 ],
 feelings:[
  'You see your best friend at the gate and cannot stop smiling. How might you feel?',
  'Your favourite toy breaks and you feel like crying. Which feeling fits?',
  'Someone has knocked down your tower on purpose. Which feeling might make you frown and want to shout?',
  'You hear a strange noise in a dark room. Which feeling makes you want to hide?',
  'After a long day you yawn and want to rest. How do you feel?',
  'You open a box and a toy pops out when you least expect it. How might you feel?'
 ],
 weather:[
  'There is bright sunshine and no cloud in the sky. What forecast fits?',
  'Water is falling from the clouds. Which forecast fits?',
  'Grey clouds cover the sky, but no drops are falling. What forecast fits?',
  'The trees are bending and your hat blows away. What forecast fits?',
  'You see lightning and hear thunder. What forecast fits?',
  'A thick mist makes it hard to see across the road. What forecast fits?'
 ],
 transport:[
  'A group is waiting at a roadside stop. Which vehicle can take the whole group along its route?',
  'Send the vehicle that runs on railway tracks.',
  'Find the vehicle with pedals and two wheels.',
  'The family needs a small vehicle with four wheels for a road trip.',
  'Which vehicle will carry you across the river?',
  'Choose the vehicle with wings that takes passengers through the sky.'
 ],
 school:[
  'Find something to write with that makes marks you can rub out.',
  'Choose something with printed pages that you can read.',
  'Find the thing you carry on your back to bring your books to school.',
  'Find something that helps you draw a straight line.',
  'Find something that removes a pencil mark.',
  'Choose the tool that cuts paper.'
 ],
 routine:[
  'The alarm rings and your eyes open. What do you do first?',
  'You put toothpaste on the brush. What do you do next?',
  'You are still in your pyjamas. What do you do to put on your school clothes?',
  'You sit down in the morning to eat your first meal. What are you doing?',
  'You have eaten breakfast, and your classroom is waiting. Where do you go?',
  'It is late and you are ready to sleep. What do you do?'
 ],
 'city-challenge':[
  'Pack the shoes the hero can wear for running.',
  'Someone broke your model on purpose. Choose the feeling that makes you want to shout.',
  'Clouds cover the sky, but it is dry. What forecast fits?',
  'Several passengers wait at a roadside stop. Send the vehicle that takes them along its route.',
  'Find what you can open and read during quiet time.',
  'It is late and you need to sleep. What do you do?'
 ],
 kitten:[
  'The kitten crawled inside the crate. Choose where to look.',
  'The kitten climbed onto the top of the crate. Choose where to look.',
  'The kitten slid below the crate. Choose where to look.',
  'The kitten is at the side of the crate. Choose where to look.',
  'Walk around to the back of the crate. Choose where to look.',
  'The kitten is right by the face of the crate, between you and the crate. Choose where to look.'
 ],
 monster:[
  'Make a monster that takes up much more space than the little one.',
  'A monster must fit in a tiny box. Choose its size.',
  'Pick a monster that can reach the top shelf without climbing.',
  'Choose a monster that is low enough to walk below the beam without bending.',
  'Give the monster a body shaped like a ball.',
  'Choose a monster that can stretch from one side of a bench to the other.'
 ],
 picnic:[
  'Apples are my favourite. Does the apple go on my plate or off to the side?',
  'I would rather leave the banana. Does it go on my plate or off to the side?',
  'I would love some bread. Does it go on my plate or off to the side?',
  'I will pass on the cheese. Does it go on my plate or off to the side?',
  'I am happy to have the pear. Does it go on my plate or off to the side?',
  'I would rather skip the orange. Does it go on my plate or off to the side?'
 ],
 detective:[
  'You want to know the name of the thing inside a box. Which question word starts that question?',
  'You lost a key and want to know its location. Which question word would you use?',
  'Someone left a note. You want to know the person who wrote it. How would your question begin?',
  'You can pick only one of two doors. Which question word asks someone to choose between them?',
  'You need to find out the day the party starts. Which question word asks about time?',
  'You need to know the number of guests. Which question phrase would you use?'
 ],
 shopping:[
  'Could you buy bread and milk for breakfast, please?',
  'We need one apple for each of two lunchboxes. Buy enough for both.',
  'Please bring a banana for the snack and water to drink.',
  'We need some rice to go with dinner. Could you get it, please?',
  'We are out of milk. Could you buy some for the cereal, please?',
  'Please pick up water for the walk and bread for the sandwiches.'
 ],
 cafe:[
  'You walk into the café and meet the person at the counter. How do you greet them?',
  'The server offers you a glass of water and you would like one. What do you say?',
  'Someone offers you more milk, but your glass is still full. What do you say?',
  'The guest asks for the drink you are holding. What can you say as you hand it over?',
  'The server brings you a menu without being asked. What can you say?',
  'You have finished eating and it is time to leave. What can you say?'
 ],
 story:[
  'Think back to the start of the story. Who carried the bag?',
  'You are helping find the lost bag. Which one belongs to MIRA?',
  'Think about what happened before lunch. Where did MIRA take her bag?',
  'Which animal did MIRA meet on her outing?',
  'Think back to lunchtime. What had MIRA brought to eat?',
  'Where did MIRA go at the end of her outing?'
 ],
 quest:[
  'The kitten is hidden at the back of the crate. Use the matching position to find it.',
  'Your teeth are clean, but you are still in your pyjamas. Get ready for school.',
  'The path ends at a river. Choose the vehicle that can carry you across.',
  'We need bread for sandwiches and milk to drink. Could you get both, please?',
  'A friend has helped you by giving you a map. How can you show you are grateful?',
  'Remember where MIRA saw the duck in the story. Choose that place.'
 ]
};

const pictureCues = {
 robot: 'Find the ', rainbow: 'Find the ', shapes: 'Find the ', family: 'Find ',
 house: 'Find the ', toys: 'Find the ', safari: 'Find the ', fashion: 'Find the ',
 feelings: 'Show me ', weather: 'Find ', transport: 'Find the ', school: 'Find the '
};

// One new application of familiar vocabulary completes the seven-round
// Foundation route without introducing an unpractised answer.
const foundationFinalRounds = {
 greetings:['MIRA brings you a pencil when you cannot find yours. What do you say?','thank you'],
 robot:['BOLT needs to bend its elbow to wave. Fit the part with the elbow.','arm'],
 training:['You hear a call from the gate behind you. Turn to face it.','turn'],
 rainbow:['Set the lantern to the colour of a lemon.','yellow'],
 treasure:['Put three gems in for AIM and one more for BOLT. How many go into the chest?','four'],
 shapes:['Choose the shape of a coin to make another castle window.','circle'],
 challenge:['Someone gives you a map to find your way home. What do you say?','thank you',0],
 family:['Grandma is carrying the picnic blanket. Bring her a basket.','grandma'],
 house:['Someone is waiting outside with a watering can. Open the garden.','garden'],
 toys:['The kite will fly if the wind picks up. Pack it for the park.','kite'],
 safari:['The giraffe has finished eating. Help the tallest animal cross the path.','giraffe'],
 chef:['Could I have soup to eat and water to drink, please?','soup',null,['soup','water']],
 'village-challenge':['Find the room where you can sit on a sofa.','living room',8],
 fashion:['Pack the socks that go inside your trainers.','socks'],
 feelings:['You thought the box was empty, then a toy popped out. How do you feel?','surprised'],
 weather:['Leaves are blowing across the road. Choose the forecast that explains it.','windy'],
 transport:['Find the vehicle you can pedal to the park.','bicycle'],
 school:['You drew a line in the wrong place. What can remove the pencil mark?','rubber'],
 routine:['You have put on your school clothes. Now it is time to eat your morning meal.','have breakfast'],
 'city-challenge':['You need to measure the length of your book. Find the tool that can help.','ruler',18],
 kitten:['The kitten is inside the crate this time. Choose its position.','in'],
 monster:['Make a monster with a body as round as a ball.','round'],
 picnic:['I do not like bananas. Set the banana aside for later.','does not like'],
 detective:['Someone tells you the party is on Friday. Which question word would you use to ask for that information?','when'],
 shopping:['Could you buy rice for dinner and milk for breakfast, please?','rice',null,['rice','milk']],
 cafe:['Your customer asks for the menu. What can you say as you give it to them?','here you are'],
 story:['What did MIRA bring to eat on her trip?','bread'],
 quest:['We need a vehicle that moves on railway tracks. Get it ready.','train',17],
 final:['A lantern needs a crystal the colour of a ripe banana. Choose the colour.','yellow',3]
};

window.foundationRoundCount = {4:5,5:5,6:7,7:7};
window.foundationBreakAfter = function(mission,age){
 if(age===4&&!mission.assessment)return 3;
 if(age>=6)return 4;
};

window.missionAgeFocus = {4:'Listen and choose',5:'Listen and act',6:'Follow a two-part instruction',7:'Listen for clues'};
window.missionRounds = function(mission, age, level){
 const count = mission.circuit || mission.assessment ? mission.tasks.length :
  Math.max(3,Math.min(mission.tasks.length,age-1+level-1));
 let tasks = mission.tasks.slice(0, age===6 && count%2===1 && count<mission.tasks.length ? count+1 : count);
 if(level===0&&foundationFinalRounds[mission.id]){
  const [cue,target,engine,order]=foundationFinalRounds[mission.id];
  tasks=[...mission.tasks,[cue,target,'Listen, then make your choice.',engine,order]].slice(0,window.foundationRoundCount[age]);
 }
 return tasks.map((task,slot)=>{
  if(mission.assessment)return {task,slot,review:false};
  const [prompt,word,context,index,order] = task;
  const engine = index == null ? mission : window.course[index];
  const first = slot-slot%2;
  const pair = age===6 && tasks[first+1];
  const follow = age===7 && missionClues[mission.id]?.[slot];
  const cue = age===4 && pictureCues[engine.id];
  const pictorial = age===4 && !['greetings','training','detective','cafe','story'].includes(engine.id);
  const basket = ['fruit','chef','shopping'].includes(engine.id);
  const simpleOrder = age===4 && basket;
  const initialItems = simpleOrder ? [word] : order;
  const initialList = Array.isArray(order) ? order : [];
  const revisionRound=level!==0||mission.circuit||slot===3||slot===6;
  const replacement = age===7 && basket && initialList.length && revisionRound
   ? engine.pool.find(option=>!initialList.includes(option))
   : undefined;
  const removed = initialList.at(-1);
  const swap = replacement&&level===0 ? {out:removed,in:replacement} : undefined;
  const change = swap ? 'Please replace '+(initialList.filter(item=>item===removed).length>1?'one '+removed:'the '+removed)+' with '+replacement+'.' :
   replacement ? 'Actually, take out '+(initialList.filter(item=>item===removed).length>1?'one '+removed:'the '+removed)+' and add '+replacement+', please.' : undefined;
  const changedItems = change ? [...initialList.slice(0,-1),replacement] : undefined;
  const instruction = pair ? tasks[first][0]+' Next. '+tasks[first+1][0] :
   follow || (simpleOrder ? 'Put the '+word+' in the '+(engine.id==='chef'?'tray':engine.id==='shopping'?'trolley':'basket')+'.' : cue ? cue+word+'.' : prompt);
  return {
   task:[instruction,word,pair ? (slot%2===0?'Do the first part now.':'Now do the second part.') : follow?'Use the spoken clue to make your choice.':context,index,initialItems],
   slot,review:false,pictorial,paired:!!pair,stepPrompt:pair ? prompt : undefined,change,changedItems,swap,
   sequence:age===6 && Array.isArray(order) && order.length>1
  };
 });
};
