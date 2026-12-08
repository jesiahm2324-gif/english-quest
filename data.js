/* Contenido del curso. Cada unidad: words [inglés, español, emoji], phrases [inglés, español],
   grammar {title, notes, ex, drills [frase con ___, respuesta, opciones]}, story {title, text [[en,es]], qs [pregunta, respuesta, opciones]}.
   Para agregar el Nivel 2 basta con añadir más unidades al final de esta lista. */
window.UNITS = [
{ id:'u1', t:'Hello!', es:'Saludos y presentaciones', ic:'👋',
  words:[['hello','hola','👋'],['goodbye','adiós','🙋'],['name','nombre','📛'],['friend','amigo','🤝'],['teacher','maestro','🧑‍🏫'],['student','estudiante','🧑‍🎓'],['boy','niño','👦'],['girl','niña','👧'],['morning','mañana (parte del día)','🌅'],['night','noche','🌙']],
  phrases:[['Hello, my name is Ana.','Hola, me llamo Ana.'],['What is your name?','¿Cómo te llamas?'],['How are you?','¿Cómo estás?'],['I am fine, thank you.','Estoy bien, gracias.'],['Nice to meet you.','Mucho gusto.'],['I am twelve years old.','Tengo doce años.'],['I am from Nicaragua.','Soy de Nicaragua.']],
  grammar:{title:'El verbo "to be" (ser / estar)',
    notes:['I am → yo soy / estoy','You are → tú eres / estás','He is, She is, It is → él / ella es o está','We are, They are → nosotros / ellos son o están','Forma corta: I\'m, you\'re, she\'s, we\'re, they\'re'],
    ex:[['I am a student.','Soy estudiante.'],['She is my friend.','Ella es mi amiga.'],['We are happy.','Estamos felices.']],
    drills:[['I ___ twelve years old.','am',['am','is','are']],['She ___ my friend.','is',['am','is','are']],['They ___ students.','are',['am','is','are']],['You ___ very nice.','are',['am','is','are']],['He ___ from Mexico.','is',['am','is','are']],['We ___ happy.','are',['am','is','are']]]},
  story:{title:'Meet Sofia',
    text:[['Hi! My name is Sofia.','¡Hola! Me llamo Sofía.'],['I am twelve years old.','Tengo doce años.'],['I am from Managua, Nicaragua.','Soy de Managua, Nicaragua.'],['My best friend is Luis.','Mi mejor amigo es Luis.'],['He is thirteen.','Él tiene trece.'],['We are students at the same school.','Somos estudiantes de la misma escuela.']],
    qs:[['How old is Sofia?','Twelve',['Eleven','Twelve','Thirteen']],['Where is Sofia from?','Nicaragua',['Mexico','Nicaragua','Spain']],['Who is Luis?','Her best friend',['Her brother','Her best friend','Her teacher']]]}},

{ id:'u2', t:'My Family', es:'La familia', ic:'👨‍👩‍👧',
  words:[['mother','madre','👩'],['father','padre','👨'],['sister','hermana','👧'],['brother','hermano','👦'],['grandmother','abuela','👵'],['grandfather','abuelo','👴'],['aunt','tía','👩‍🦱'],['uncle','tío','🧔'],['cousin','primo','🧒'],['baby','bebé','👶']],
  phrases:[['This is my mother.','Esta es mi mamá.'],['I have one brother.','Tengo un hermano.'],['His name is Carlos.','Él se llama Carlos.'],['Her name is Maria.','Ella se llama María.'],['Do you have any sisters?','¿Tienes hermanas?'],['My family is big.','Mi familia es grande.']],
  grammar:{title:'Posesivos (mi, tu, su…)',
    notes:['my → mi','your → tu','his → su (de él)','her → su (de ella)','our → nuestro','their → su (de ellos)'],
    ex:[['This is my dog.','Este es mi perro.'],['Her brother is tall.','Su hermano (de ella) es alto.'],['Their house is big.','Su casa (de ellos) es grande.']],
    drills:[['This is ___ brother. (yo)','my',['my','your','his']],['Carlos loves ___ dog. (de él)','his',['her','his','their']],['Ana and ___ mother are here. (de ella)','her',['his','her','our']],['We love ___ grandma. (nosotros)','our',['our','their','my']],['They play with ___ cousins. (de ellos)','their',['our','their','your']],['What is ___ name? (tú)','your',['your','my','his']]]},
  story:{title:'Sofia\'s Family',
    text:[['Sofia has a big family.','Sofía tiene una familia grande.'],['Her mother is a doctor.','Su mamá es doctora.'],['Her father is a teacher.','Su papá es maestro.'],['She has one brother. His name is Mateo.','Tiene un hermano. Se llama Mateo.'],['Mateo is eight years old.','Mateo tiene ocho años.'],['They have a dog named Toby.','Tienen un perro llamado Toby.']],
    qs:[['What is Sofia\'s mother?','A doctor',['A teacher','A doctor','A student']],['How old is Mateo?','Eight',['Eight','Twelve','Ten']],['What is the dog\'s name?','Toby',['Luis','Toby','Mateo']]]}},

{ id:'u3', t:'At School', es:'En la escuela', ic:'🎒',
  words:[['book','libro','📖'],['pencil','lápiz','✏️'],['notebook','cuaderno','📓'],['backpack','mochila','🎒'],['desk','pupitre','🪑'],['classroom','aula','🏫'],['ruler','regla','📏'],['scissors','tijeras','✂️'],['computer','computadora','💻'],['homework','tarea','📝']],
  phrases:[['Open your books, please.','Abran sus libros, por favor.'],['Can I go to the bathroom?','¿Puedo ir al baño?'],['I don\'t understand.','No entiendo.'],['Can you repeat, please?','¿Puede repetir, por favor?'],['How do you say this in English?','¿Cómo se dice esto en inglés?'],['My favorite subject is math.','Mi materia favorita es matemáticas.']],
  grammar:{title:'a / an y this / these',
    notes:['a + sonido de consonante: a book, a pencil','an + sonido de vocal: an apple, an eraser','this = este (cerca) · that = ese (lejos)','these = estos · those = esos (plural)','Plural: + s (books) o + es (boxes)'],
    ex:[['I have an eraser.','Tengo un borrador.'],['These books are new.','Estos libros son nuevos.'],['Look at that bird!','¡Mira ese pájaro!']],
    drills:[['I have ___ eraser.','an',['a','an']],['She has ___ pencil.','a',['a','an']],['___ books are new. (estos)','These',['This','These','That']],['___ is my backpack. (esta)','This',['This','These','Those']],['I have two ___.','pencils',['pencil','pencils','pencilles']],['Look at ___ bird over there!','that',['this','that','these']]]},
  story:{title:'A New Day at School',
    text:[['Today is Monday.','Hoy es lunes.'],['Sofia puts her books in her backpack.','Sofía pone sus libros en su mochila.'],['Her first class is English.','Su primera clase es inglés.'],['The teacher says, "Good morning, class!"','La maestra dice: "¡Buenos días, clase!"'],['Sofia\'s favorite subject is science.','La materia favorita de Sofía es ciencias.'],['She has a lot of homework today.','Hoy tiene mucha tarea.']],
    qs:[['What day is it?','Monday',['Monday','Friday','Sunday']],['What is her first class?','English',['Math','English','Science']],['What is her favorite subject?','Science',['English','Science','Art']]]}},

{ id:'u4', t:'My Day', es:'La rutina diaria', ic:'⏰',
  words:[['wake up','despertarse','⏰'],['take a shower','bañarse','🚿'],['brush my teeth','cepillarme los dientes','🪥'],['eat breakfast','desayunar','🥣'],['go to school','ir a la escuela','🏫'],['have lunch','almorzar','🍽️'],['do homework','hacer la tarea','📝'],['watch TV','ver televisión','📺'],['play','jugar','🎮'],['go to bed','acostarse','🛏️']],
  phrases:[['I wake up at six o\'clock.','Me despierto a las seis.'],['She goes to school by bus.','Ella va a la escuela en bus.'],['We have lunch at noon.','Almorzamos al mediodía.'],['He does his homework after school.','Él hace su tarea después de la escuela.'],['I never watch TV in the morning.','Nunca veo televisión en la mañana.'],['What time do you go to bed?','¿A qué hora te acuestas?']],
  grammar:{title:'Presente simple (rutinas)',
    notes:['Se usa para rutinas y cosas que pasan siempre.','I, you, we, they + verbo: I play','He, she, it + verbo + s: she plays, he watches, she goes, he does, she has','Negativo: don\'t / doesn\'t + verbo: She doesn\'t play.','Pregunta: Do you…? / Does she…?'],
    ex:[['She plays volleyball.','Ella juega voleibol.'],['He doesn\'t like coffee.','A él no le gusta el café.'],['Do you speak English?','¿Hablas inglés?']],
    drills:[['She ___ to school at seven.','goes',['go','goes','going']],['I ___ breakfast every day.','eat',['eat','eats','eating']],['He ___ his homework at night.','does',['do','does','doing']],['They ___ like coffee.','don\'t',['doesn\'t','don\'t','isn\'t']],['___ your brother play soccer?','Does',['Do','Does','Is']],['My dad ___ TV after dinner.','watches',['watch','watches','watchs']]]},
  story:{title:'Sofia\'s Day',
    text:[['Sofia wakes up at six o\'clock.','Sofía se despierta a las seis.'],['She takes a shower and eats breakfast with her family.','Se baña y desayuna con su familia.'],['She goes to school by bus.','Va a la escuela en bus.'],['After school, she does her homework.','Después de la escuela, hace su tarea.'],['In the evening, she plays video games with Mateo.','En la noche juega videojuegos con Mateo.'],['She goes to bed at nine.','Se acuesta a las nueve.']],
    qs:[['What time does Sofia wake up?','At six',['At six','At nine','At seven']],['How does she go to school?','By bus',['By car','By bus','On foot']],['When does she go to bed?','At nine',['At eight','At ten','At nine']]]}},

{ id:'u5', t:'Food', es:'Comida y gustos', ic:'🍕',
  words:[['rice','arroz','🍚'],['beans','frijoles','🫘'],['chicken','pollo','🍗'],['bread','pan','🍞'],['cheese','queso','🧀'],['juice','jugo','🧃'],['water','agua','💧'],['vegetables','verduras','🥦'],['fruit','fruta','🍎'],['ice cream','helado','🍦']],
  phrases:[['I like pizza.','Me gusta la pizza.'],['I love ice cream.','Me encanta el helado.'],['She doesn\'t like vegetables.','A ella no le gustan las verduras.'],['Do you like chicken?','¿Te gusta el pollo?'],['I\'m hungry.','Tengo hambre.'],['Can I have some water, please?','¿Me da agua, por favor?']],
  grammar:{title:'like / likes (gustar)',
    notes:['I like = me gusta','She likes = a ella le gusta (¡con -s!)','don\'t like / doesn\'t like = no me gusta / no le gusta','love = encantar · hate = odiar','like + verbo-ing: I like dancing.'],
    ex:[['I like rice and beans.','Me gusta el gallo pinto.'],['He likes swimming.','A él le gusta nadar.'],['We don\'t like onions.','No nos gusta la cebolla.']],
    drills:[['She ___ chocolate.','likes',['like','likes','liking']],['I ___ like onions.','don\'t',['don\'t','doesn\'t','not']],['Do you like ___?','swimming',['swim','swimming','swims']],['He ___ like fish.','doesn\'t',['don\'t','doesn\'t','isn\'t']],['We ___ rice and beans.','love',['love','loves','loving']],['___ she like pizza?','Does',['Do','Does','Is']]]},
  story:{title:'Lunch Time',
    text:[['It is lunch time at Sofia\'s house.','Es la hora del almuerzo en casa de Sofía.'],['Her grandmother makes gallo pinto, rice and beans together.','Su abuela hace gallo pinto: arroz y frijoles juntos.'],['Sofia loves gallo pinto!','¡A Sofía le encanta el gallo pinto!'],['Mateo doesn\'t like beans, so he eats chicken and bread.','A Mateo no le gustan los frijoles, así que come pollo y pan.'],['For dessert, they have fruit and ice cream.','De postre comen fruta y helado.'],['Everyone drinks orange juice.','Todos toman jugo de naranja.']],
    qs:[['Who makes lunch?','Her grandmother',['Her father','Her grandmother','Sofia']],['What doesn\'t Mateo like?','Beans',['Chicken','Beans','Bread']],['What do they drink?','Orange juice',['Water','Milk','Orange juice']]]}},

{ id:'u6', t:'Time & Days', es:'La hora y los días', ic:'📅',
  words:[['Monday','lunes','📅'],['Tuesday','martes','📅'],['Wednesday','miércoles','📅'],['Thursday','jueves','📅'],['Friday','viernes','🎉'],['Saturday','sábado','☀️'],['Sunday','domingo','⛪'],['weekend','fin de semana','🏖️'],['today','hoy','👉'],['tomorrow','mañana (el día siguiente)','➡️']],
  phrases:[['What time is it?','¿Qué hora es?'],['It\'s three o\'clock.','Son las tres.'],['It\'s half past seven.','Son las siete y media.'],['What day is today?','¿Qué día es hoy?'],['My birthday is in May.','Mi cumpleaños es en mayo.'],['See you on Monday!','¡Nos vemos el lunes!']],
  grammar:{title:'in / on / at (tiempo)',
    notes:['at + hora: at seven o\'clock','on + día: on Monday, on my birthday','in + mes, año o parte del día: in May, in 2026, in the morning','Excepción: at night','Los días y meses siempre van con mayúscula.'],
    ex:[['I get up at six.','Me levanto a las seis.'],['We have a test on Friday.','Tenemos examen el viernes.'],['It rains a lot in October.','Llueve mucho en octubre.']],
    drills:[['I have English class ___ Monday.','on',['in','on','at']],['School starts ___ seven o\'clock.','at',['in','on','at']],['My birthday is ___ June.','in',['in','on','at']],['I read ___ night.','at',['in','on','at']],['We go to the beach ___ the summer.','in',['in','on','at']],['The party is ___ Saturday.','on',['in','on','at']]]},
  story:{title:'Sofia\'s Week',
    text:[['On Monday and Wednesday, Sofia has English class.','Los lunes y miércoles Sofía tiene clase de inglés.'],['On Tuesday and Thursday, she plays volleyball after school.','Los martes y jueves juega voleibol después de la escuela.'],['On Friday, she watches a movie with her family.','El viernes ve una película con su familia.'],['On the weekend, she visits her grandparents.','El fin de semana visita a sus abuelos.'],['Her birthday is in October.','Su cumpleaños es en octubre.'],['She is very excited!','¡Está muy emocionada!']],
    qs:[['When does she play volleyball?','On Tuesday and Thursday',['On Monday and Wednesday','On Tuesday and Thursday','On the weekend']],['What does she do on Friday?','She watches a movie',['She plays volleyball','She watches a movie','She visits her grandparents']],['When is her birthday?','In October',['In May','In October','In June']]]}},

{ id:'u7', t:'My Town', es:'Lugares de la ciudad', ic:'🏙️',
  words:[['park','parque','🌳'],['hospital','hospital','🏥'],['supermarket','supermercado','🛒'],['bank','banco','🏦'],['church','iglesia','⛪'],['restaurant','restaurante','🍴'],['library','biblioteca','📚'],['beach','playa','🏖️'],['street','calle','🛣️'],['house','casa','🏠']],
  phrases:[['Where is the park?','¿Dónde está el parque?'],['There is a bank next to the school.','Hay un banco al lado de la escuela.'],['There are many restaurants downtown.','Hay muchos restaurantes en el centro.'],['Turn left.','Gire a la izquierda.'],['Go straight.','Siga recto.'],['The library is near my house.','La biblioteca está cerca de mi casa.']],
  grammar:{title:'there is / there are y preposiciones',
    notes:['There is + singular = hay (uno)','There are + plural = hay (varios)','in = dentro · on = sobre · under = debajo','next to = al lado · between = entre','in front of = enfrente · behind = detrás'],
    ex:[['There is a cat under the table.','Hay un gato debajo de la mesa.'],['There are three parks in my town.','Hay tres parques en mi ciudad.'],['The bank is behind the church.','El banco está detrás de la iglesia.']],
    drills:[['___ a park near my house.','There is',['There is','There are']],['___ two banks on this street.','There are',['There is','There are']],['The cat is ___ the table. (debajo)','under',['on','under','in']],['The bank is ___ the school and the church. (entre)','between',['next to','between','behind']],['My book is ___ my backpack. (dentro)','in',['in','on','at']],['___ there a hospital here?','Is',['Is','Are','Do']]]},
  story:{title:'Sofia\'s Neighborhood',
    text:[['Sofia lives on a quiet street.','Sofía vive en una calle tranquila.'],['There is a big park in front of her house.','Hay un parque grande enfrente de su casa.'],['There are two supermarkets near the park.','Hay dos supermercados cerca del parque.'],['The library is next to the church.','La biblioteca está al lado de la iglesia.'],['Sofia goes to the library every Saturday.','Sofía va a la biblioteca todos los sábados.'],['She loves reading books there.','Le encanta leer libros allí.']],
    qs:[['What is in front of her house?','A park',['A bank','A park','A church']],['Where is the library?','Next to the church',['Next to the church','Behind the park','Near the beach']],['When does she go to the library?','Every Saturday',['Every Monday','Every Saturday','Every day']]]}},

{ id:'u8', t:'Hobbies', es:'Pasatiempos y habilidades', ic:'🎸',
  words:[['swim','nadar','🏊'],['dance','bailar','💃'],['sing','cantar','🎤'],['draw','dibujar','🎨'],['read','leer','📚'],['ride a bike','andar en bicicleta','🚴'],['play soccer','jugar fútbol','⚽'],['play the guitar','tocar la guitarra','🎸'],['cook','cocinar','🍳'],['take photos','tomar fotos','📷']],
  phrases:[['I can swim very well.','Sé nadar muy bien.'],['She can\'t cook.','Ella no sabe cocinar.'],['Can you play the guitar?','¿Sabes tocar la guitarra?'],['Yes, I can.','Sí, sé.'],['What do you do in your free time?','¿Qué haces en tu tiempo libre?'],['My hobby is drawing.','Mi pasatiempo es dibujar.']],
  grammar:{title:'can / can\'t (poder, saber)',
    notes:['can = poder o saber hacer algo','Es igual para todos: I can, she can (¡sin -s!)','can + verbo sin "to": She can swim.','Negativo: can\'t (cannot)','Pregunta: Can you dance? → Yes, I can. / No, I can\'t.'],
    ex:[['I can speak two languages.','Sé hablar dos idiomas.'],['He can\'t swim.','Él no sabe nadar.'],['Can you help me?','¿Me puedes ayudar?']],
    drills:[['She ___ swim.','can',['can','cans','to can']],['I ___ play the piano, but I want to learn.','can\'t',['can','can\'t']],['Can he ___ a bike?','ride',['ride','rides','to ride']],['___ you speak English?','Can',['Can','Does can','Are']],['My dog can ___ very fast.','run',['run','runs','running']],['Can they dance? Yes, they ___.','can',['can','do','are']]]},
  story:{title:'The Talent Show',
    text:[['There is a talent show at school.','Hay un show de talentos en la escuela.'],['Sofia can sing and dance.','Sofía sabe cantar y bailar.'],['Luis can play the guitar very well.','Luis toca la guitarra muy bien.'],['They practice together every afternoon.','Practican juntos todas las tardes.'],['Mateo can\'t sing, but he can take great photos.','Mateo no sabe cantar, pero toma fotos geniales.'],['He takes photos of the show.','Él toma fotos del show.']],
    qs:[['What can Sofia do?','Sing and dance',['Play the guitar','Sing and dance','Take photos']],['What can Luis play?','The guitar',['The piano','The guitar','Soccer']],['What does Mateo do at the show?','He takes photos',['He sings','He dances','He takes photos']]]}},

{ id:'u9', t:'Right Now', es:'Ropa y lo que pasa ahora', ic:'👕',
  words:[['shirt','camisa','👕'],['pants','pantalón','👖'],['dress','vestido','👗'],['shoes','zapatos','👟'],['cap','gorra','🧢'],['jacket','chaqueta','🧥'],['socks','calcetines','🧦'],['glasses','lentes','👓'],['umbrella','sombrilla','☂️'],['rain','lluvia','🌧️']],
  phrases:[['What are you doing?','¿Qué estás haciendo?'],['I\'m studying English.','Estoy estudiando inglés.'],['It\'s raining now.','Está lloviendo ahora.'],['She is wearing a blue dress.','Ella lleva un vestido azul.'],['They are playing in the park.','Ellos están jugando en el parque.'],['I\'m not watching TV.','No estoy viendo televisión.']],
  grammar:{title:'Presente continuo (-ing)',
    notes:['Para lo que está pasando ahora mismo.','am / is / are + verbo-ing','play → playing · dance → dancing · swim → swimming','Negativo: I\'m not · she isn\'t · they aren\'t','Palabras clave: now, right now, at the moment, Look!'],
    ex:[['I am reading a book.','Estoy leyendo un libro.'],['She is wearing glasses.','Ella lleva lentes.'],['We aren\'t sleeping.','No estamos durmiendo.']],
    drills:[['Look! The baby ___ sleeping.','is',['is','are','am']],['I am ___ a book now.','reading',['read','reads','reading']],['They ___ playing soccer.','are',['is','are','am']],['She is ___ in the pool.','swimming',['swiming','swimming','swims']],['We ___ watching TV right now.','aren\'t',['isn\'t','aren\'t','don\'t']],['What ___ you doing?','are',['is','are','do']]]},
  story:{title:'A Rainy Saturday',
    text:[['It is Saturday and it is raining.','Es sábado y está lloviendo.'],['Sofia is wearing her favorite jacket and socks.','Sofía lleva su chaqueta y calcetines favoritos.'],['Her mother is cooking soup.','Su mamá está cocinando sopa.'],['Her father is reading the newspaper.','Su papá está leyendo el periódico.'],['Mateo and Toby are playing in the living room.','Mateo y Toby están jugando en la sala.'],['Sofia is writing a message to Luis in English!','¡Sofía le está escribiendo un mensaje a Luis en inglés!']],
    qs:[['What is the weather like?','It is raining',['It is sunny','It is raining','It is snowing']],['What is her mother doing?','Cooking soup',['Reading','Cooking soup','Sleeping']],['Who is Sofia writing to?','Luis',['Mateo','Her aunt','Luis']]]}},

{ id:'u10', t:'Yesterday', es:'El pasado', ic:'⏪',
  words:[['went','fue (ir)','🚶'],['ate','comió (comer)','🍽️'],['saw','vio (ver)','👀'],['watched','miró (mirar)','📺'],['had','tuvo (tener)','🎁'],['made','hizo (hacer)','🛠️'],['bought','compró (comprar)','🛍️'],['played','jugó (jugar)','🎮'],['visited','visitó (visitar)','🏡'],['wrote','escribió (escribir)','✍️']],
  phrases:[['Yesterday I went to the beach.','Ayer fui a la playa.'],['We watched a movie last night.','Anoche vimos una película.'],['Did you do your homework?','¿Hiciste tu tarea?'],['I didn\'t see her.','No la vi.'],['What did you eat?','¿Qué comiste?'],['She had a great time.','Ella la pasó muy bien.']],
  grammar:{title:'Pasado simple',
    notes:['Verbos regulares: + ed (play → played, visit → visited)','Los irregulares cambian: go → went, eat → ate, see → saw, have → had','Negativo: didn\'t + verbo normal: I didn\'t go.','Pregunta: Did you…? + verbo normal','Palabras clave: yesterday, last week, two days ago'],
    ex:[['I played soccer yesterday.','Ayer jugué fútbol.'],['She didn\'t eat breakfast.','Ella no desayunó.'],['Did you see the movie?','¿Viste la película?']],
    drills:[['Yesterday I ___ to the park.','went',['go','went','goes']],['She ___ her grandma last Sunday.','visited',['visit','visited','visits']],['We ___ pizza last night.','ate',['eat','ate','eaten']],['I didn\'t ___ the movie.','see',['saw','see','seen']],['___ you play soccer yesterday?','Did',['Do','Did','Were']],['They ___ a lot of fun.','had',['have','had','has']]]},
  story:{title:'A Trip to Granada',
    text:[['Last weekend, Sofia\'s family went to Granada.','El fin de semana pasado, la familia de Sofía fue a Granada.'],['They visited the old church and the colorful streets.','Visitaron la iglesia antigua y las calles de colores.'],['They ate lunch next to the lake.','Almorzaron al lado del lago.'],['Mateo saw a big fish in the water!','¡Mateo vio un pez grande en el agua!'],['Sofia bought a small gift for Luis.','Sofía compró un regalito para Luis.'],['They had a wonderful day.','Tuvieron un día maravilloso.']],
    qs:[['Where did they go?','Granada',['León','Granada','Masaya']],['What did Mateo see?','A big fish',['A big dog','A big fish','A big boat']],['What did Sofia buy?','A gift for Luis',['A book','A gift for Luis','Ice cream']]]}},

{ id:'u11', t:'The Future', es:'Planes y futuro', ic:'🚀',
  words:[['vacation','vacaciones','🏝️'],['travel','viajar','✈️'],['airport','aeropuerto','🛫'],['ticket','boleto','🎟️'],['suitcase','maleta','🧳'],['plan','plan','🗓️'],['dream','sueño','💭'],['future','futuro','🚀'],['next year','el próximo año','📆'],['job','trabajo','💼']],
  phrases:[['I\'m going to visit my cousins.','Voy a visitar a mis primos.'],['What are you going to do tomorrow?','¿Qué vas a hacer mañana?'],['It will be sunny tomorrow.','Mañana va a hacer sol.'],['I want to be a doctor.','Quiero ser doctora.'],['We are going to travel next year.','Vamos a viajar el próximo año.'],['I think it will be fun.','Creo que será divertido.']],
  grammar:{title:'going to y will (futuro)',
    notes:['going to = planes: I\'m going to study.','am / is / are + going to + verbo','will = predicciones o decisiones del momento: It will rain.','Negativo: I\'m not going to · I won\'t','Palabras clave: tomorrow, next week, soon'],
    ex:[['She is going to travel.','Ella va a viajar.'],['I will help you.','Te voy a ayudar.'],['They won\'t come.','Ellos no vendrán.']],
    drills:[['I ___ going to call you.','am',['am','is','are']],['She is going ___ travel.','to',['to','for','at']],['They are going to ___ a party.','have',['have','has','having']],['I think it ___ rain later.','will',['will','going','is']],['We ___ go to school on Sunday.','won\'t',['won\'t','don\'t','aren\'t']],['Are you going to ___ the game?','watch',['watch','watched','watches']]]},
  story:{title:'Summer Plans',
    text:[['Next month, Sofia is going to travel to Costa Rica.','El próximo mes Sofía va a viajar a Costa Rica.'],['She is going to visit her aunt and cousins.','Va a visitar a su tía y a sus primos.'],['They are going to swim at the beach and see volcanoes.','Van a nadar en la playa y ver volcanes.'],['Sofia thinks it will be amazing.','Sofía cree que será increíble.'],['In the future, she wants to be a scientist.','En el futuro quiere ser científica.'],['She is going to study a lot of English!','¡Va a estudiar mucho inglés!']],
    qs:[['Where is Sofia going to travel?','Costa Rica',['Mexico','Costa Rica','Panama']],['Who is she going to visit?','Her aunt and cousins',['Her teacher','Her aunt and cousins','Luis']],['What does she want to be?','A scientist',['A doctor','A teacher','A scientist']]]}},

{ id:'u12', t:'Describing', es:'Describir y comparar', ic:'🦒',
  words:[['tall','alto','🦒'],['short','bajo','🐭'],['big','grande','🐘'],['small','pequeño','🐜'],['happy','feliz','😀'],['sad','triste','😢'],['funny','gracioso','😂'],['smart','inteligente','🧠'],['kind','amable','🤗'],['strong','fuerte','💪']],
  phrases:[['She is taller than me.','Ella es más alta que yo.'],['My brother is very funny.','Mi hermano es muy gracioso.'],['This is the best day ever!','¡Este es el mejor día de todos!'],['He has brown eyes and black hair.','Él tiene ojos cafés y pelo negro.'],['Elephants are bigger than dogs.','Los elefantes son más grandes que los perros.'],['How do you feel?','¿Cómo te sientes?']],
  grammar:{title:'Comparativos y superlativos',
    notes:['El adjetivo va antes del sustantivo: a tall girl (una niña alta)','Palabra corta + er + than: tall → taller than','Palabra larga: more + adjetivo: more beautiful than','Superlativo: the tallest · the most beautiful','Irregulares: good → better → the best · bad → worse → the worst'],
    ex:[['I am taller than my sister.','Soy más alta que mi hermana.'],['This is the most beautiful beach.','Esta es la playa más bonita.'],['My English is better now.','Mi inglés es mejor ahora.']],
    drills:[['A giraffe is ___ than a horse.','taller',['tall','taller','tallest']],['She is the ___ girl in the class.','smartest',['smarter','smartest','smart']],['This book is ___ interesting than that one.','more',['more','most','much']],['It is the ___ movie ever!','best',['good','better','best']],['I have a ___.','red car',['car red','red car']],['My dog is ___ than your cat.','bigger',['biger','bigger','more big']]]},
  story:{title:'Best Friends',
    text:[['Sofia and Luis are best friends.','Sofía y Luis son mejores amigos.'],['Luis is older than Sofia, but Sofia is taller.','Luis es mayor que Sofía, pero Sofía es más alta.'],['Luis is very funny and always makes her laugh.','Luis es muy gracioso y siempre la hace reír.'],['Sofia is smart and kind.','Sofía es inteligente y amable.'],['She helps Luis with his English homework.','Ella ayuda a Luis con su tarea de inglés.'],['They say it is the best friendship in the world!','¡Dicen que es la mejor amistad del mundo!']],
    qs:[['Who is taller?','Sofia',['Sofia','Luis','Mateo']],['Who is older?','Luis',['Sofia','Luis','They are the same']],['How does Sofia help Luis?','With his English homework',['With his math homework','With his English homework','With his guitar']]]}}
];

/* ---------- NIVEL 2 · Intermedio (B1) ---------- */
window.UNITS.push(
{"id": "u13", "t": "Experiences", "es": "Experiencias (presente perfecto)", "ic": "🌍", "lvl": 2, "words": [["ever", "alguna vez", "❓"], ["never", "nunca", "🚫"], ["already", "ya", "✅"], ["yet", "todavía / ya (en preguntas)", "⏳"], ["been", "estado / ido (be)", "📍"], ["seen", "visto (see)", "👀"], ["eaten", "comido (eat)", "🍽️"], ["flown", "volado (fly)", "✈️"], ["met", "conocido (meet)", "🤝"], ["tried", "probado (try)", "🧪"]], "phrases": [["Have you ever been to the beach?", "¿Alguna vez has ido a la playa?"], ["I have never seen snow.", "Nunca he visto la nieve."], ["She has already finished her homework.", "Ella ya terminó su tarea."], ["Have you eaten yet?", "¿Ya comiste?"], ["We have lived here for five years.", "Hemos vivido aquí por cinco años."], ["I haven't met him yet.", "Todavía no lo he conocido."]], "grammar": {"title": "Presente perfecto (have + participio)", "notes": ["Para experiencias y cosas que pasaron sin decir cuándo.", "have / has + participio: I have seen, she has eaten", "Regulares: + ed (visited). Irregulares: go → gone / been, see → seen, eat → eaten", "ever (alguna vez) en preguntas · never (nunca) en oraciones afirmativas", "already = ya · yet = todavía (al final) · for = durante · since = desde"], "ex": [["I have visited Costa Rica.", "He visitado Costa Rica."], ["She has never flown in a plane.", "Ella nunca ha volado en avión."], ["Have you finished yet?", "¿Ya terminaste?"]], "drills": [["She ___ seen that movie.", "has", ["have", "has", "is"]], ["I have never ___ sushi.", "eaten", ["ate", "eat", "eaten"]], ["Have you ___ been to Mexico?", "ever", ["ever", "never", "yet"]], ["They haven't arrived ___.", "yet", ["already", "yet", "ever"]], ["We have lived here ___ 2020.", "since", ["for", "since", "ago"]], ["He has ___ finished. He is very fast!", "already", ["yet", "already", "ever"]]]}, "story": {"title": "Sofia's Adventures", "text": [["Sofia has visited many places in Nicaragua.", "Sofía ha visitado muchos lugares de Nicaragua."], ["She has swum in the Pacific Ocean at San Juan del Sur.", "Ha nadado en el océano Pacífico en San Juan del Sur."], ["She has seen the lava of the Masaya Volcano at night.", "Ha visto la lava del volcán Masaya de noche."], ["But she has never been to the Corn Islands.", "Pero nunca ha ido a las islas del Maíz."], ["Her cousin has already been there twice.", "Su primo ya ha ido dos veces."], ["Sofia has never flown in a plane, either.", "Sofía tampoco ha volado nunca en avión."], ["She hasn't decided yet, but she wants to go next year.", "Todavía no lo ha decidido, pero quiere ir el próximo año."], ["It will be her first flight!", "¡Será su primer vuelo!"]], "qs": [["Where has Sofia swum?", "In the Pacific Ocean", ["In a lake", "In the Pacific Ocean", "In a pool"]], ["What has she seen at night?", "The lava of a volcano", ["The stars", "The lava of a volcano", "A big fish"]], ["Has Sofia been to the Corn Islands?", "No, never", ["Yes, twice", "No, never", "Yes, once"]], ["Who has been to the Corn Islands twice?", "Her cousin", ["Her cousin", "Her mother", "Luis"]]]}},
{"id": "u14", "t": "Stories", "es": "Contar historias (pasado continuo)", "ic": "🎬", "lvl": 2, "words": [["suddenly", "de repente", "⚡"], ["while", "mientras", "⏳"], ["when", "cuando", "🕰️"], ["storm", "tormenta", "⛈️"], ["scared", "asustado", "😨"], ["noise", "ruido", "🔊"], ["dark", "oscuro", "🌑"], ["lost", "perdido", "🧭"], ["found", "encontró (find)", "🔎"], ["happened", "pasó (happen)", "❗"]], "phrases": [["What were you doing at eight o'clock?", "¿Qué estabas haciendo a las ocho?"], ["I was watching TV when the phone rang.", "Estaba viendo televisión cuando sonó el teléfono."], ["It was raining all night.", "Estuvo lloviendo toda la noche."], ["While we were walking, we saw a monkey.", "Mientras caminábamos, vimos un mono."], ["Suddenly, the lights went out.", "De repente, se fue la luz."], ["What happened next?", "¿Qué pasó después?"]], "grammar": {"title": "Pasado continuo (was / were + -ing)", "notes": ["Para algo que estaba pasando en un momento del pasado.", "I / he / she / it + was + -ing: I was sleeping.", "you / we / they + were + -ing: They were playing.", "when + pasado simple = algo interrumpe: I was reading when she called.", "while + pasado continuo = mientras: While I was cooking, the cat ran away."], "ex": [["I was sleeping when you called.", "Estaba durmiendo cuando llamaste."], ["They were playing soccer at five.", "Estaban jugando fútbol a las cinco."], ["What were you doing?", "¿Qué estabas haciendo?"]], "drills": [["I ___ reading when she arrived.", "was", ["was", "were", "am"]], ["They ___ playing in the park.", "were", ["was", "were", "are"]], ["She was cooking ___ the phone rang.", "when", ["when", "while", "during"]], ["___ we were walking, it started to rain.", "While", ["When", "While", "During"]], ["What ___ you doing last night?", "were", ["was", "were", "did"]], ["He was ___ when I saw him.", "running", ["run", "ran", "running"]]]}, "story": {"title": "The Night of the Storm", "text": [["Last Friday, Sofia was doing her homework at home.", "El viernes pasado, Sofía estaba haciendo su tarea en casa."], ["Her parents were cooking dinner and Mateo was playing with Toby.", "Sus papás estaban cocinando la cena y Mateo jugaba con Toby."], ["Suddenly, there was a loud noise outside.", "De repente, hubo un ruido fuerte afuera."], ["A big storm was coming!", "¡Venía una gran tormenta!"], ["While they were closing the windows, the lights went out.", "Mientras cerraban las ventanas, se fue la luz."], ["Everything was dark and Mateo was scared.", "Todo estaba oscuro y Mateo tenía miedo."], ["Sofia found a flashlight and they told stories until the lights came back.", "Sofía encontró una linterna y contaron historias hasta que volvió la luz."], ["It was a scary night, but also a fun one!", "¡Fue una noche de miedo, pero también divertida!"]], "qs": [["What was Sofia doing?", "Her homework", ["Watching TV", "Her homework", "Cooking"]], ["What happened while they were closing the windows?", "The lights went out", ["The dog ran away", "The lights went out", "The phone rang"]], ["Who was scared?", "Mateo", ["Sofia", "Mateo", "Toby"]], ["What did Sofia find?", "A flashlight", ["A phone", "A flashlight", "A book"]]]}},
{"id": "u15", "t": "Rules & Advice", "es": "Reglas y consejos (must, should)", "ic": "⚠️", "lvl": 2, "words": [["rule", "norma", "📋"], ["advice", "consejo", "💡"], ["healthy", "saludable", "🥗"], ["dangerous", "peligroso", "☠️"], ["careful", "cuidadoso", "🦺"], ["uniform", "uniforme", "👔"], ["seatbelt", "cinturón de seguridad", "🚗"], ["helmet", "casco", "⛑️"], ["quiet", "en silencio", "🤫"], ["on time", "a tiempo", "⏰"]], "phrases": [["You should drink more water.", "Deberías tomar más agua."], ["You must wear a helmet.", "Debes usar casco."], ["We have to wear a uniform at school.", "Tenemos que usar uniforme en la escuela."], ["You mustn't run near the pool.", "No debes correr cerca de la piscina."], ["You don't have to come if you're tired.", "No tienes que venir si estás cansada."], ["What should I do?", "¿Qué debería hacer?"]], "grammar": {"title": "must, have to y should", "notes": ["should = debería (consejo): You should sleep more.", "must = debes (regla u obligación fuerte): You must stop at a red light.", "have to / has to = tener que: She has to study.", "mustn't = está prohibido · don't have to = no es necesario", "Después de must y should va el verbo sin \"to\": You should go."], "ex": [["You should eat more vegetables.", "Deberías comer más verduras."], ["Students must be on time.", "Los estudiantes deben llegar a tiempo."], ["She doesn't have to work today.", "Ella no tiene que trabajar hoy."]], "drills": [["You look tired. You ___ go to bed.", "should", ["should", "mustn't", "don't have to"]], ["You ___ wear a seatbelt in the car.", "must", ["must", "mustn't", "shouldn't"]], ["She ___ to wear a uniform.", "has", ["have", "has", "must"]], ["You ___ touch that. It's dangerous!", "mustn't", ["mustn't", "don't have to", "should"]], ["It's Saturday. I ___ go to school.", "don't have to", ["mustn't", "don't have to", "must"]], ["You should ___ more water.", "drink", ["drink", "to drink", "drinking"]]]}, "story": {"title": "The School Trip", "text": [["Next week, Sofia's class is going on a trip to a nature reserve.", "La próxima semana, la clase de Sofía va de excursión a una reserva natural."], ["The teacher explained the rules.", "La maestra explicó las reglas."], ["\"You must be at school at six in the morning,\" she said.", "\"Deben estar en la escuela a las seis de la mañana\", dijo."], ["\"You have to bring water and a hat.\"", "\"Tienen que traer agua y una gorra.\""], ["\"You mustn't feed the animals.\"", "\"No deben darles comida a los animales.\""], ["\"You should wear comfortable shoes because we are going to walk a lot.\"", "\"Deberían usar zapatos cómodos porque vamos a caminar mucho.\""], ["\"You don't have to bring lunch. The school will give you sandwiches.\"", "\"No tienen que traer almuerzo. La escuela les dará sándwiches.\""], ["Sofia can't wait!", "¡Sofía está ansiosa por ir!"]], "qs": [["What time must they be at school?", "At six in the morning", ["At seven", "At six in the morning", "At noon"]], ["What mustn't they do?", "Feed the animals", ["Bring water", "Feed the animals", "Wear a hat"]], ["Why should they wear comfortable shoes?", "Because they will walk a lot", ["Because it will rain", "Because they will walk a lot", "Because they will swim"]], ["Do they have to bring lunch?", "No, the school will give them sandwiches", ["Yes, a sandwich", "No, the school will give them sandwiches", "Yes, and juice"]]]}},
{"id": "u16", "t": "If...", "es": "Si pasa esto… (primer condicional)", "ic": "🔀", "lvl": 2, "words": [["if", "si (condición)", "🔀"], ["unless", "a menos que", "🚧"], ["weather", "el tiempo (clima)", "🌦️"], ["forecast", "pronóstico", "📡"], ["late", "tarde (con retraso)", "🐢"], ["early", "temprano", "🐓"], ["win", "ganar", "🏆"], ["lose", "perder", "😞"], ["pass", "aprobar", "✅"], ["fail", "reprobar", "❌"]], "phrases": [["If it rains, we will stay home.", "Si llueve, nos quedaremos en casa."], ["If you study, you will pass the test.", "Si estudias, aprobarás el examen."], ["If I don't hurry, I'll be late.", "Si no me apuro, llegaré tarde."], ["What will you do if you win?", "¿Qué harás si ganas?"], ["I will call you if I need help.", "Te llamaré si necesito ayuda."], ["If she is hungry, she will eat.", "Si tiene hambre, comerá."]], "grammar": {"title": "Primer condicional (if + presente, will)", "notes": ["Para cosas que probablemente van a pasar.", "If + presente simple, will + verbo: If it rains, I will stay home.", "¡Ojo! Después de \"if\" no va \"will\": If it rains (no: If it will rain).", "Se puede invertir el orden: I will stay home if it rains.", "won't = will not: If you don't sleep, you won't feel well."], "ex": [["If you hurry, you will catch the bus.", "Si te apuras, alcanzarás el bus."], ["If it's sunny, we'll go to the beach.", "Si hace sol, iremos a la playa."], ["She won't come if she is sick.", "Ella no vendrá si está enferma."]], "drills": [["If it ___, we will stay inside.", "rains", ["rains", "will rain", "rained"]], ["If you study, you ___ pass.", "will", ["will", "are", "did"]], ["If I ___ tired, I will go to bed early.", "am", ["am", "will be", "was"]], ["If you don't eat, you ___ be hungry.", "will", ["will", "won't", "are"]], ["We ___ go out if it is cold.", "won't", ["won't", "don't", "aren't"]], ["What will you do if you ___ the game?", "win", ["win", "will win", "won"]]]}, "story": {"title": "The Big Game", "text": [["Sofia's volleyball team has an important game on Saturday.", "El equipo de voleibol de Sofía tiene un partido importante el sábado."], ["If they win, they will play in the national tournament.", "Si ganan, jugarán en el torneo nacional."], ["The coach says, \"If you practice every day, you will be ready.\"", "El entrenador dice: \"Si practican todos los días, estarán listas\"."], ["Sofia is nervous. \"What will happen if we lose?\" she asks.", "Sofía está nerviosa. \"¿Qué pasará si perdemos?\", pregunta."], ["\"If you lose, you will learn something new,\" says her father.", "\"Si pierden, aprenderán algo nuevo\", dice su papá."], ["If it rains on Saturday, they will play in the school gym.", "Si llueve el sábado, jugarán en el gimnasio de la escuela."], ["Luis says he will come to the game if he finishes his homework.", "Luis dice que irá al partido si termina su tarea."], ["Everyone hopes Sofia's team will win!", "¡Todos esperan que gane el equipo de Sofía!"]], "qs": [["What will happen if they win?", "They will play in the national tournament", ["They will get a prize", "They will play in the national tournament", "They will go to the beach"]], ["What does the coach say?", "If you practice every day, you will be ready", ["You must win", "If you practice every day, you will be ready", "Don't be nervous"]], ["Where will they play if it rains?", "In the school gym", ["At home", "In the school gym", "In the park"]], ["When will Luis come?", "If he finishes his homework", ["If it rains", "If he finishes his homework", "At six"]]]}},
{"id": "u17", "t": "Then & Now", "es": "Antes y ahora (used to)", "ic": "🧸", "lvl": 2, "words": [["childhood", "infancia", "🧸"], ["toy", "juguete", "🪀"], ["cartoon", "caricatura", "📺"], ["neighbor", "vecino", "🏘️"], ["kindergarten", "preescolar", "🖍️"], ["afraid", "con miedo", "😱"], ["shy", "tímido", "🙈"], ["grow up", "crecer", "🌱"], ["remember", "recordar", "💭"], ["change", "cambiar", "🔄"]], "phrases": [["I used to be very shy.", "Antes era muy tímida."], ["I didn't use to like vegetables.", "Antes no me gustaban las verduras."], ["Did you use to watch cartoons?", "¿Veías caricaturas cuando eras pequeña?"], ["We used to live in León.", "Antes vivíamos en León."], ["She used to be afraid of the dark.", "Antes le tenía miedo a la oscuridad."], ["Things have changed a lot!", "¡Las cosas han cambiado mucho!"]], "grammar": {"title": "used to (antes / solía)", "notes": ["Para hábitos o cosas que eran verdad antes, pero ya no.", "used to + verbo: I used to play outside every day.", "Es igual para todos: I used to, she used to, they used to.", "Negativo: didn't use to (sin d): I didn't use to like coffee.", "Pregunta: Did you use to…? (sin d)"], "ex": [["I used to have a red bike.", "Antes tenía una bicicleta roja."], ["He didn't use to like school.", "Antes a él no le gustaba la escuela."], ["Did you use to live here?", "¿Antes vivías aquí?"]], "drills": [["When I was five, I ___ to sleep with a teddy bear.", "used", ["use", "used", "using"]], ["She used to ___ very shy.", "be", ["be", "was", "being"]], ["I didn't ___ to like vegetables.", "use", ["use", "used", "using"]], ["___ you use to watch cartoons?", "Did", ["Do", "Did", "Were"]], ["We used to ___ in Granada, but now we live in Managua.", "live", ["live", "lived", "living"]], ["My dad ___ to play soccer, but he doesn't play now.", "used", ["use", "used", "uses"]]]}, "story": {"title": "Sofia Then and Now", "text": [["When Sofia was little, she used to be very shy.", "Cuando Sofía era pequeña, era muy tímida."], ["She used to hide behind her mother when she met new people.", "Se escondía detrás de su mamá cuando conocía gente nueva."], ["She used to watch cartoons every morning before kindergarten.", "Veía caricaturas todas las mañanas antes del preescolar."], ["She didn't use to like rice and beans, but now she loves gallo pinto!", "Antes no le gustaban el arroz y los frijoles, ¡pero ahora le encanta el gallo pinto!"], ["Her family used to live in a small house in León.", "Su familia vivía en una casa pequeña en León."], ["Now they live in Managua, and Sofia is not shy anymore.", "Ahora viven en Managua y Sofía ya no es tímida."], ["She sings at school shows and talks to everyone.", "Canta en los shows de la escuela y habla con todos."], ["People change a lot when they grow up!", "¡La gente cambia mucho cuando crece!"]], "qs": [["How was Sofia when she was little?", "Very shy", ["Very funny", "Very shy", "Very tall"]], ["What did she use to watch?", "Cartoons", ["Movies", "Cartoons", "Soccer"]], ["Where did her family use to live?", "In León", ["In Granada", "In León", "In Masaya"]], ["What didn't she use to like?", "Rice and beans", ["Ice cream", "Rice and beans", "Chicken"]]]}},
{"id": "u18", "t": "Who & Which", "es": "Dar detalles (who, which, where)", "ic": "🔍", "lvl": 2, "words": [["person", "persona", "🧑"], ["place", "lugar", "🗺️"], ["thing", "cosa", "📦"], ["invent", "inventar", "⚙️"], ["famous", "famoso", "🌟"], ["author", "autor", "🖋️"], ["museum", "museo", "🏛️"], ["painting", "pintura (cuadro)", "🖼️"], ["poet", "poeta", "📜"], ["born", "nacido (be born = nacer)", "🍼"]], "phrases": [["Rubén Darío was a poet who was born in Nicaragua.", "Rubén Darío fue un poeta que nació en Nicaragua."], ["This is the book which I told you about.", "Este es el libro del que te hablé."], ["That is the school where my mom works.", "Esa es la escuela donde trabaja mi mamá."], ["A teacher is a person who helps students learn.", "Un maestro es una persona que ayuda a los estudiantes a aprender."], ["I have a friend who speaks three languages.", "Tengo un amigo que habla tres idiomas."], ["Do you know the girl who sits next to me?", "¿Conoces a la niña que se sienta a mi lado?"]], "grammar": {"title": "who, which, that y where", "notes": ["who = que (para personas): the girl who sings", "which = que (para cosas y animales): the book which I read", "that = que (sirve para personas y cosas)", "where = donde (para lugares): the city where I live", "Sirven para unir dos ideas en una sola oración."], "ex": [["She is the girl who won the prize.", "Ella es la niña que ganó el premio."], ["This is the phone which I bought.", "Este es el teléfono que compré."], ["Granada is the city where I was born.", "Granada es la ciudad donde nací."]], "drills": [["He is the boy ___ lives next door.", "who", ["who", "which", "where"]], ["This is the house ___ I grew up.", "where", ["who", "which", "where"]], ["I lost the pen ___ you gave me.", "which", ["who", "which", "where"]], ["A doctor is a person ___ helps sick people.", "who", ["who", "which", "where"]], ["The museum ___ we visited was amazing.", "that", ["that", "who", "where"]], ["Do you know a place ___ we can eat?", "where", ["who", "which", "where"]]]}, "story": {"title": "A Famous Nicaraguan", "text": [["For a school project, Sofia is writing about Rubén Darío.", "Para un proyecto escolar, Sofía está escribiendo sobre Rubén Darío."], ["Rubén Darío was a poet who was born in Nicaragua in 1867.", "Rubén Darío fue un poeta que nació en Nicaragua en 1867."], ["He was the leader of a literary movement which is called Modernismo.", "Fue el líder de un movimiento literario que se llama Modernismo."], ["The town where he was born is now called Ciudad Darío.", "El pueblo donde nació hoy se llama Ciudad Darío."], ["He traveled to many countries where he met other writers.", "Viajó a muchos países donde conoció a otros escritores."], ["Sofia visited a museum in León which has many of his things.", "Sofía visitó un museo en León que tiene muchas de sus cosas."], ["Her teacher, who loves poetry, was very happy with her project.", "Su maestra, a quien le encanta la poesía, quedó muy contenta con su proyecto."], ["Now Sofia wants to read his poems in Spanish and English!", "¡Ahora Sofía quiere leer sus poemas en español e inglés!"]], "qs": [["Who was Rubén Darío?", "A poet", ["A singer", "A poet", "A painter"]], ["What is the town where he was born called now?", "Ciudad Darío", ["León", "Ciudad Darío", "Granada"]], ["Where is the museum that Sofia visited?", "In León", ["In Managua", "In León", "In Masaya"]], ["Who loves poetry?", "Sofia's teacher", ["Mateo", "Sofia's teacher", "Luis"]]]}},
{"id": "u19", "t": "Technology", "es": "Tecnología y phrasal verbs", "ic": "📱", "lvl": 2, "words": [["turn on", "encender", "💡"], ["turn off", "apagar", "🔌"], ["look for", "buscar", "🔦"], ["give up", "rendirse", "🏳️"], ["find out", "averiguar", "🕵️"], ["log in", "iniciar sesión", "🔐"], ["download", "descargar", "⬇️"], ["charge", "cargar (batería)", "🔋"], ["password", "contraseña", "🔑"], ["screen", "pantalla", "📱"]], "phrases": [["Can you turn off the light, please?", "¿Puedes apagar la luz, por favor?"], ["I'm looking for my phone.", "Estoy buscando mi teléfono."], ["Don't give up! You can do it.", "¡No te rindas! Tú puedes."], ["My battery is low. I need to charge it.", "Tengo poca batería. Necesito cargarlo."], ["Never share your password.", "Nunca compartas tu contraseña."], ["Let's find out the answer.", "Averigüemos la respuesta."]], "grammar": {"title": "Phrasal verbs (verbo + partícula)", "notes": ["Un verbo + una palabrita cambia el significado: look (mirar) → look for (buscar).", "turn on / turn off = encender / apagar", "give up = rendirse · find out = averiguar", "wake up = despertarse · get up = levantarse", "Con pronombre, va en medio: Turn it off. (no: Turn off it)"], "ex": [["Turn on the TV, please.", "Enciende la tele, por favor."], ["I gave up chocolate for a month.", "Dejé el chocolate por un mes."], ["I'm looking for my keys.", "Estoy buscando mis llaves."]], "drills": [["It is dark. Please turn ___ the light.", "on", ["on", "off", "up"]], ["I can't find my book. I'm looking ___ it.", "for", ["at", "for", "after"]], ["Don't give ___! Try again.", "up", ["in", "up", "out"]], ["Nobody is watching the TV. Turn it ___.", "off", ["on", "off", "up"]], ["I want to find ___ the answer.", "out", ["up", "out", "on"]], ["I wake ___ at six every day.", "up", ["on", "up", "off"]]]}, "story": {"title": "The Lost Phone", "text": [["Yesterday, Sofia couldn't find her phone.", "Ayer, Sofía no encontraba su teléfono."], ["She looked for it everywhere: in her room, in the kitchen and in her backpack.", "Lo buscó por todas partes: en su cuarto, en la cocina y en su mochila."], ["She almost gave up, but then she had an idea.", "Casi se rindió, pero luego tuvo una idea."], ["She logged in to her account on her mother's computer.", "Inició sesión en su cuenta en la computadora de su mamá."], ["She found out that the phone was at Luis's house!", "¡Averiguó que el teléfono estaba en la casa de Luis!"], ["She had left it there after they did homework together.", "Lo había dejado allí después de hacer la tarea juntos."], ["When she got it back, the battery was dead, so she charged it.", "Cuando lo recuperó, no tenía batería, así que lo cargó."], ["Now she always turns on the location option on her phone.", "Ahora siempre activa la ubicación en su teléfono."]], "qs": [["What was Sofia looking for?", "Her phone", ["Her backpack", "Her phone", "Her keys"]], ["What did she use to find it?", "Her mother's computer", ["Her father's phone", "Her mother's computer", "A map"]], ["Where was the phone?", "At Luis's house", ["At school", "At Luis's house", "In the kitchen"]], ["What did she do when she got it back?", "She charged it", ["She turned it off", "She charged it", "She gave it to Mateo"]]]}},
{"id": "u20", "t": "Dreams", "es": "Sueños e imaginación (segundo condicional)", "ic": "✨", "lvl": 2, "words": [["rich", "rico", "💰"], ["world", "mundo", "🌎"], ["superpower", "superpoder", "🦸"], ["invisible", "invisible", "👻"], ["million", "millón", "💵"], ["planet", "planeta", "🪐"], ["ocean", "océano", "🌊"], ["help", "ayudar", "🤲"], ["choose", "elegir", "👆"], ["imagine", "imaginar", "🌈"]], "phrases": [["If I were rich, I would travel around the world.", "Si fuera rica, viajaría por el mundo."], ["If I had a superpower, I would fly.", "Si tuviera un superpoder, volaría."], ["What would you do if you won a million dollars?", "¿Qué harías si ganaras un millón de dólares?"], ["I would help my family.", "Ayudaría a mi familia."], ["If I were you, I wouldn't do that.", "Yo que tú, no haría eso."], ["Imagine a world without plastic.", "Imagina un mundo sin plástico."]], "grammar": {"title": "Segundo condicional (si fuera…, haría…)", "notes": ["Para situaciones imaginarias o poco probables.", "If + pasado simple, would + verbo: If I had wings, I would fly.", "Con \"be\" se usa were para todos: If I were…, If she were…", "would = -ría en español: I would travel = viajaría · wouldn't = no + -ría", "Para dar consejos: If I were you, I would… = Yo que tú…"], "ex": [["If I had a dog, I would walk it every day.", "Si tuviera un perro, lo sacaría a pasear todos los días."], ["If she were here, she would help us.", "Si ella estuviera aquí, nos ayudaría."], ["What would you do if you were invisible?", "¿Qué harías si fueras invisible?"]], "drills": [["If I ___ a million dollars, I would buy a house.", "had", ["have", "had", "will have"]], ["If I were rich, I ___ travel a lot.", "would", ["will", "would", "am"]], ["If she ___ here, she would help us.", "were", ["is", "were", "will be"]], ["What would you do if you ___ invisible?", "were", ["are", "were", "will be"]], ["If I were you, I ___ eat that.", "wouldn't", ["won't", "wouldn't", "don't"]], ["If we had more time, we would ___ more.", "read", ["read", "reading", "to read"]]]}, "story": {"title": "If I Had a Superpower", "text": [["In English class, the teacher asked, \"What would you do if you had a superpower?\"", "En la clase de inglés, la maestra preguntó: \"¿Qué harían si tuvieran un superpoder?\""], ["Luis said, \"If I could fly, I would visit every country in the world.\"", "Luis dijo: \"Si pudiera volar, visitaría todos los países del mundo\"."], ["Another student said she would be invisible and play jokes on her brother.", "Otra estudiante dijo que sería invisible y le haría bromas a su hermano."], ["Sofia thought for a moment.", "Sofía pensó un momento."], ["\"If I had a superpower, I would clean the oceans,\" she said.", "\"Si tuviera un superpoder, limpiaría los océanos\", dijo."], ["\"There is too much plastic, and the animals need help.\"", "\"Hay demasiado plástico y los animales necesitan ayuda.\""], ["The teacher smiled. \"You don't need a superpower to help the planet.\"", "La maestra sonrió: \"No necesitas un superpoder para ayudar al planeta\"."], ["\"If everyone did a little, the world would be a better place.\"", "\"Si todos hiciéramos un poco, el mundo sería un lugar mejor.\""]], "qs": [["What would Luis do if he could fly?", "Visit every country", ["Clean the oceans", "Visit every country", "Play jokes"]], ["What would Sofia do?", "Clean the oceans", ["Fly to the moon", "Clean the oceans", "Be invisible"]], ["Why does Sofia want to help?", "There is too much plastic", ["She likes swimming", "There is too much plastic", "Her teacher asked her"]], ["What did the teacher say?", "You don't need a superpower to help", ["Superpowers are real", "You don't need a superpower to help", "Study more"]]]}}
);

/* ---------- MÁS CONTENIDO: palabras, frases, ejercicios y conversaciones extra ---------- */
window.EXTRA = {
"u1": {
"words": [
[
"please",
"por favor",
"🙏"
],
[
"thank you",
"gracias",
"💖"
],
[
"sorry",
"perdón",
"😔"
],
[
"yes",
"sí",
"👍"
],
[
"no",
"no",
"👎"
]
],
"phrases": [
[
"Good morning!",
"¡Buenos días!"
],
[
"See you tomorrow.",
"Nos vemos mañana."
],
[
"This is my friend Luis.",
"Este es mi amigo Luis."
]
],
"drills": [
[
"___ name is Sofia.",
"My",
[
"My",
"I",
"Me"
]
],
[
"___ are you? I am fine.",
"How",
[
"What",
"How",
"Who"
]
],
[
"___ are you from? I am from Nicaragua.",
"Where",
[
"Where",
"What",
"When"
]
],
[
"I ___ not tired.",
"am",
[
"am",
"is",
"are"
]
]
],
"dialog": [
[
"Hi! What is your name?",
"¡Hola! ¿Cómo te llamas?",
"My name is Sofia.",
[
"I am twelve.",
"I am fine."
]
],
[
"Nice to meet you! How old are you?",
"¡Mucho gusto! ¿Cuántos años tienes?",
"I am twelve years old.",
[
"I am from Nicaragua.",
"My name is Sofia."
]
],
[
"Where are you from?",
"¿De dónde eres?",
"I am from Nicaragua.",
[
"I am twelve years old.",
"Goodbye!"
]
]
]
},
"u2": {
"words": [
[
"son",
"hijo",
"👨‍👦"
],
[
"daughter",
"hija",
"👩‍👧"
],
[
"parents",
"padres",
"👫"
],
[
"husband",
"esposo",
"🤵"
],
[
"wife",
"esposa",
"👰"
]
],
"phrases": [
[
"How many brothers do you have?",
"¿Cuántos hermanos tienes?"
],
[
"My grandmother lives with us.",
"Mi abuela vive con nosotros."
],
[
"I love my family.",
"Amo a mi familia."
]
],
"drills": [
[
"I have two ___.",
"sisters",
[
"sister",
"sisters",
"sisteres"
]
],
[
"She ___ one brother.",
"has",
[
"have",
"has",
"is"
]
],
[
"They ___ three children.",
"have",
[
"have",
"has",
"are"
]
],
[
"___ is my aunt. (ella)",
"She",
[
"He",
"She",
"They"
]
]
],
"dialog": [
[
"Is this your family in the photo?",
"¿Esta es tu familia en la foto?",
"Yes, this is my family.",
[
"Yes, I am twelve.",
"No, I am fine."
]
],
[
"Who is the tall man?",
"¿Quién es el hombre alto?",
"He is my father.",
[
"She is my mother.",
"It is my dog."
]
],
[
"Do you have any brothers or sisters?",
"¿Tienes hermanos o hermanas?",
"I have one brother.",
[
"I have a big house.",
"I am a student."
]
]
]
},
"u3": {
"words": [
[
"eraser",
"borrador",
"🧽"
],
[
"board",
"pizarra",
"⬛"
],
[
"lunch box",
"lonchera",
"🍱"
],
[
"pen",
"lapicero",
"🖊️"
],
[
"map",
"mapa",
"🗺️"
]
],
"phrases": [
[
"May I come in?",
"¿Puedo pasar?"
],
[
"What page is it?",
"¿Qué página es?"
],
[
"I forgot my homework.",
"Olvidé mi tarea."
]
],
"drills": [
[
"I need ___ pen.",
"a",
[
"a",
"an"
]
],
[
"She has ___ orange.",
"an",
[
"a",
"an"
]
],
[
"___ are my pencils. (estos)",
"These",
[
"This",
"These",
"That"
]
],
[
"There are three ___ on the desk.",
"boxes",
[
"box",
"boxs",
"boxes"
]
]
],
"dialog": [
[
"Good morning, class! Do you have your homework?",
"¡Buenos días, clase! ¿Tienen su tarea?",
"Yes, here it is.",
[
"Good night!",
"I am a pencil."
]
],
[
"Can you open your book to page ten?",
"¿Puedes abrir tu libro en la página diez?",
"Sure, page ten.",
[
"I like pizza.",
"My name is ten."
]
],
[
"Do you have any questions?",
"¿Tienen alguna pregunta?",
"Can you repeat, please?",
[
"I am from Managua.",
"Yes, I have a dog."
]
]
]
},
"u4": {
"words": [
[
"get dressed",
"vestirse",
"👕"
],
[
"take the bus",
"tomar el bus",
"🚌"
],
[
"come home",
"llegar a casa",
"🏠"
],
[
"have dinner",
"cenar",
"🍲"
],
[
"read a book",
"leer un libro",
"📖"
]
],
"phrases": [
[
"I always eat breakfast with my family.",
"Siempre desayuno con mi familia."
],
[
"She usually takes the bus.",
"Ella normalmente toma el bus."
],
[
"What do you do after school?",
"¿Qué haces después de la escuela?"
]
],
"drills": [
[
"He ___ dinner at seven.",
"has",
[
"have",
"has",
"haves"
]
],
[
"We ___ to school by bus.",
"go",
[
"go",
"goes",
"going"
]
],
[
"She ___ like mornings.",
"doesn't",
[
"don't",
"doesn't",
"isn't"
]
],
[
"___ you get up early?",
"Do",
[
"Do",
"Does",
"Are"
]
]
],
"dialog": [
[
"What time do you wake up?",
"¿A qué hora te despiertas?",
"I wake up at six.",
[
"I go to bed.",
"It is Monday."
]
],
[
"What do you eat for breakfast?",
"¿Qué desayunas?",
"I eat gallo pinto and eggs.",
[
"I take the bus.",
"I am fine, thanks."
]
],
[
"What do you do after school?",
"¿Qué haces después de la escuela?",
"I do my homework.",
[
"I wake up at six.",
"I am twelve."
]
]
]
},
"u5": {
"words": [
[
"egg",
"huevo",
"🥚"
],
[
"milk",
"leche",
"🥛"
],
[
"soup",
"sopa",
"🍜"
],
[
"sugar",
"azúcar",
"🍬"
],
[
"coffee",
"café",
"☕"
]
],
"phrases": [
[
"What would you like to eat?",
"¿Qué te gustaría comer?"
],
[
"The food is delicious!",
"¡La comida está deliciosa!"
],
[
"I don't like coffee.",
"No me gusta el café."
]
],
"drills": [
[
"My mom ___ coffee.",
"likes",
[
"like",
"likes",
"liking"
]
],
[
"Do you ___ soup?",
"like",
[
"like",
"likes",
"liking"
]
],
[
"They don't ___ fish.",
"eat",
[
"eat",
"eats",
"eating"
]
],
[
"I love ___ pancakes.",
"making",
[
"make",
"making",
"makes"
]
]
],
"dialog": [
[
"Hello! What would you like to eat?",
"¡Hola! ¿Qué te gustaría comer?",
"I would like chicken and rice, please.",
[
"I am twelve years old.",
"I like soccer."
]
],
[
"And to drink?",
"¿Y de tomar?",
"Orange juice, please.",
[
"A big table.",
"Yes, I am hungry."
]
],
[
"Do you like your food?",
"¿Te gusta tu comida?",
"Yes, it is delicious!",
[
"No, I am a student.",
"It is Monday."
]
]
]
},
"u6": {
"words": [
[
"month",
"mes",
"🗓️"
],
[
"year",
"año",
"📆"
],
[
"hour",
"hora",
"⏱️"
],
[
"minute",
"minuto",
"⏲️"
],
[
"yesterday",
"ayer",
"⬅️"
]
],
"phrases": [
[
"It's a quarter past nine.",
"Son las nueve y cuarto."
],
[
"My favorite day is Saturday.",
"Mi día favorito es el sábado."
],
[
"When is your birthday?",
"¿Cuándo es tu cumpleaños?"
]
],
"drills": [
[
"The movie starts ___ eight o'clock.",
"at",
[
"in",
"on",
"at"
]
],
[
"We have no school ___ Sunday.",
"on",
[
"in",
"on",
"at"
]
],
[
"I was born ___ 2014.",
"in",
[
"in",
"on",
"at"
]
],
[
"She studies ___ the afternoon.",
"in",
[
"in",
"on",
"at"
]
]
],
"dialog": [
[
"Excuse me, what time is it?",
"Disculpa, ¿qué hora es?",
"It's half past three.",
[
"It is Monday.",
"I am fine."
]
],
[
"What day is today?",
"¿Qué día es hoy?",
"Today is Friday.",
[
"It's three o'clock.",
"My birthday is in May."
]
],
[
"When is your birthday?",
"¿Cuándo es tu cumpleaños?",
"My birthday is in October.",
[
"It is half past seven.",
"On the weekend."
]
]
]
},
"u7": {
"words": [
[
"school",
"escuela",
"🏫"
],
[
"market",
"mercado",
"🧺"
],
[
"pharmacy",
"farmacia",
"💊"
],
[
"bus stop",
"parada de bus",
"🚏"
],
[
"police station",
"estación de policía",
"🚓"
]
],
"phrases": [
[
"Excuse me, how do I get to the market?",
"Disculpe, ¿cómo llego al mercado?"
],
[
"It is on the corner.",
"Está en la esquina."
],
[
"Turn right at the bank.",
"Gire a la derecha en el banco."
]
],
"drills": [
[
"There ___ a pharmacy on my street.",
"is",
[
"is",
"are"
]
],
[
"There ___ many people in the park.",
"are",
[
"is",
"are"
]
],
[
"The bus stop is ___ front of the school.",
"in",
[
"in",
"on",
"at"
]
],
[
"___ there any restaurants near here?",
"Are",
[
"Is",
"Are",
"Do"
]
]
],
"dialog": [
[
"Excuse me, where is the library?",
"Disculpa, ¿dónde está la biblioteca?",
"It is next to the church.",
[
"I like books.",
"It is Monday."
]
],
[
"Is it far from here?",
"¿Está lejos de aquí?",
"No, it is near. Go straight.",
[
"Yes, I am twelve.",
"I have a dog."
]
],
[
"Thank you very much!",
"¡Muchas gracias!",
"You're welcome!",
[
"Turn left.",
"I am fine."
]
]
]
},
"u8": {
"words": [
[
"paint",
"pintar",
"🖌️"
],
[
"play chess",
"jugar ajedrez",
"♟️"
],
[
"run",
"correr",
"🏃"
],
[
"write",
"escribir",
"✏️"
],
[
"watch movies",
"ver películas",
"🎬"
]
],
"phrases": [
[
"I can run very fast.",
"Puedo correr muy rápido."
],
[
"He can't play chess.",
"Él no sabe jugar ajedrez."
],
[
"Can you help me, please?",
"¿Me puedes ayudar, por favor?"
]
],
"drills": [
[
"Fish ___ swim.",
"can",
[
"can",
"can't"
]
],
[
"A dog ___ fly.",
"can't",
[
"can",
"can't"
]
],
[
"Can you ___ the guitar?",
"play",
[
"play",
"plays",
"playing"
]
],
[
"She can ___ three languages.",
"speak",
[
"speak",
"speaks",
"to speak"
]
]
],
"dialog": [
[
"What do you do in your free time?",
"¿Qué haces en tu tiempo libre?",
"I like drawing and dancing.",
[
"I am from Nicaragua.",
"It is three o'clock."
]
],
[
"Can you play the guitar?",
"¿Sabes tocar la guitarra?",
"No, I can't, but I can sing.",
[
"Yes, I am a guitar.",
"I like pizza."
]
],
[
"Let's sing together at the talent show!",
"¡Cantemos juntos en el show de talentos!",
"Great idea!",
[
"I am hungry.",
"Turn left."
]
]
]
},
"u9": {
"words": [
[
"sweater",
"suéter",
"🧶"
],
[
"boots",
"botas",
"🥾"
],
[
"T-shirt",
"camiseta",
"👚"
],
[
"sunny",
"soleado",
"☀️"
],
[
"cold",
"frío",
"🥶"
]
],
"phrases": [
[
"What's the weather like?",
"¿Cómo está el clima?"
],
[
"It's cold. Wear your jacket.",
"Hace frío. Ponte la chaqueta."
],
[
"Look! The sun is shining.",
"¡Mira! El sol está brillando."
]
],
"drills": [
[
"Listen! The birds ___ singing.",
"are",
[
"is",
"are",
"am"
]
],
[
"She ___ wearing a hat today.",
"is",
[
"is",
"are",
"am"
]
],
[
"I am ___ a letter.",
"writing",
[
"writeing",
"writing",
"write"
]
],
[
"Is it ___ now?",
"raining",
[
"rain",
"rains",
"raining"
]
]
],
"dialog": [
[
"Hi! What are you doing?",
"¡Hola! ¿Qué estás haciendo?",
"I'm studying English.",
[
"I study every day.",
"I am twelve."
]
],
[
"What's the weather like there?",
"¿Cómo está el clima allá?",
"It's raining a lot.",
[
"I am wearing a jacket.",
"It is Monday."
]
],
[
"Are you wearing your jacket?",
"¿Llevas puesta tu chaqueta?",
"Yes, I am.",
[
"Yes, I do.",
"No, it is raining."
]
]
]
},
"u10": {
"words": [
[
"came",
"vino (come)",
"🚶‍♀️"
],
[
"took",
"tomó (take)",
"📸"
],
[
"gave",
"dio (give)",
"🤲"
],
[
"slept",
"durmió (sleep)",
"😴"
],
[
"studied",
"estudió (study)",
"📚"
]
],
"phrases": [
[
"I went to bed early last night.",
"Anoche me acosté temprano."
],
[
"Where did you go yesterday?",
"¿Adónde fuiste ayer?"
],
[
"We didn't have class on Monday.",
"No tuvimos clase el lunes."
]
],
"drills": [
[
"She ___ for the test yesterday.",
"studied",
[
"study",
"studied",
"studyed"
]
],
[
"I ___ eight hours last night.",
"slept",
[
"sleep",
"sleeped",
"slept"
]
],
[
"Did she ___ to the party?",
"come",
[
"come",
"came",
"comes"
]
],
[
"They ___ me a nice gift.",
"gave",
[
"give",
"gave",
"given"
]
]
],
"dialog": [
[
"What did you do last weekend?",
"¿Qué hiciste el fin de semana pasado?",
"I visited my grandparents.",
[
"I visit my grandparents.",
"I am visiting them."
]
],
[
"Did you have fun?",
"¿Te divertiste?",
"Yes, I did. It was great!",
[
"Yes, I do.",
"Yes, I am."
]
],
[
"What did you eat?",
"¿Qué comiste?",
"We ate nacatamales.",
[
"We eat nacatamales.",
"We are eating."
]
]
]
},
"u11": {
"words": [
[
"passport",
"pasaporte",
"🛂"
],
[
"hotel",
"hotel",
"🏨"
],
[
"mountain",
"montaña",
"⛰️"
],
[
"trip",
"viaje",
"🧭"
],
[
"soon",
"pronto",
"⏩"
]
],
"phrases": [
[
"I'm going to study medicine.",
"Voy a estudiar medicina."
],
[
"It will be cold tonight.",
"Va a hacer frío esta noche."
],
[
"I'll help you with your homework.",
"Te ayudaré con tu tarea."
]
],
"drills": [
[
"We are going ___ visit the volcano.",
"to",
[
"to",
"for",
"at"
]
],
[
"He ___ going to buy a ticket.",
"is",
[
"am",
"is",
"are"
]
],
[
"Don't worry, I ___ help you.",
"will",
[
"will",
"am",
"going"
]
],
[
"Look at the clouds! It ___ going to rain.",
"is",
[
"is",
"will",
"are"
]
]
],
"dialog": [
[
"What are you going to do this summer?",
"¿Qué vas a hacer este verano?",
"I am going to travel to Costa Rica.",
[
"I went to Costa Rica.",
"I travel every day."
]
],
[
"Who are you going to visit?",
"¿A quién vas a visitar?",
"I am going to visit my aunt.",
[
"I visited my aunt.",
"My aunt is tall."
]
],
[
"I think it will be amazing!",
"¡Creo que será increíble!",
"Yes, I think so too!",
[
"No, I am twelve.",
"It is raining now."
]
]
]
},
"u12": {
"words": [
[
"old",
"viejo",
"🧓"
],
[
"young",
"joven",
"👶"
],
[
"beautiful",
"bonito",
"🌸"
],
[
"fast",
"rápido",
"🐆"
],
[
"slow",
"lento",
"🐢"
]
],
"phrases": [
[
"A cheetah is faster than a dog.",
"Un guepardo es más rápido que un perro."
],
[
"My grandmother is very kind.",
"Mi abuela es muy amable."
],
[
"Who is the tallest in your class?",
"¿Quién es el más alto de tu clase?"
]
],
"drills": [
[
"A turtle is ___ than a rabbit.",
"slower",
[
"slow",
"slower",
"slowest"
]
],
[
"This is the ___ beautiful place in Nicaragua.",
"most",
[
"more",
"most",
"much"
]
],
[
"My English is ___ than last year.",
"better",
[
"good",
"better",
"best"
]
],
[
"That was the ___ day of my life!",
"worst",
[
"bad",
"worse",
"worst"
]
]
],
"dialog": [
[
"Can you describe your best friend?",
"¿Puedes describir a tu mejor amigo?",
"He is tall and very funny.",
[
"He is taller than.",
"He tall and funny."
]
],
[
"Is he older than you?",
"¿Es mayor que tú?",
"Yes, he is older than me.",
[
"Yes, he is more old than me.",
"Yes, he is oldest."
]
],
[
"Who is the funniest person in your family?",
"¿Quién es la persona más graciosa de tu familia?",
"My brother is the funniest.",
[
"My brother is funnier.",
"My brother is the most funny."
]
]
]
},
"u13": {
"words": [],
"phrases": [],
"drills": [
[
"Have you ever ___ a horse?",
"ridden",
[
"rode",
"ridden",
"ride"
]
],
[
"I have ___ my homework already.",
"done",
[
"did",
"done",
"do"
]
],
[
"She has lived in León ___ five years.",
"for",
[
"for",
"since",
"ago"
]
],
[
"___ you ever seen a volcano?",
"Have",
[
"Did",
"Have",
"Are"
]
]
],
"dialog": [
[
"Have you ever been to the beach?",
"¿Alguna vez has ido a la playa?",
"Yes, I have been to San Juan del Sur.",
[
"Yes, I go to the beach.",
"Yes, I am at the beach."
]
],
[
"Have you ever flown in a plane?",
"¿Alguna vez has volado en avión?",
"No, I haven't. Never.",
[
"No, I didn't fly.",
"No, I am not."
]
],
[
"What is the best place you have visited?",
"¿Cuál es el mejor lugar que has visitado?",
"The best place I have visited is Ometepe.",
[
"I visit Ometepe.",
"I will visit Ometepe."
]
]
]
},
"u14": {
"words": [],
"phrases": [],
"drills": [
[
"The phone rang while I ___ a shower.",
"was taking",
[
"was taking",
"took",
"am taking"
]
],
[
"We ___ watching TV when the lights went out.",
"were",
[
"was",
"were",
"are"
]
],
[
"What was she doing when you ___?",
"called",
[
"called",
"were calling",
"call"
]
],
[
"It ___ raining when we left school.",
"was",
[
"was",
"were",
"is"
]
]
],
"dialog": [
[
"What were you doing last night at nine?",
"¿Qué estabas haciendo anoche a las nueve?",
"I was reading a book.",
[
"I read a book every day.",
"I am reading a book."
]
],
[
"Did you hear the storm?",
"¿Escuchaste la tormenta?",
"Yes! I was sleeping when the thunder woke me up.",
[
"Yes, I am sleeping.",
"Yes, I sleep."
]
],
[
"What happened next?",
"¿Qué pasó después?",
"The lights went out and we looked for a flashlight.",
[
"The lights go out.",
"The lights are going out."
]
]
]
},
"u15": {
"words": [],
"phrases": [],
"drills": [
[
"You ___ eat so much candy. It is bad for your teeth.",
"shouldn't",
[
"shouldn't",
"don't have to",
"must"
]
],
[
"Drivers ___ stop at a red light.",
"must",
[
"must",
"shouldn't",
"don't have to"
]
],
[
"Do you ___ to wear a uniform?",
"have",
[
"have",
"has",
"must"
]
],
[
"He ___ get up early tomorrow. It is a holiday.",
"doesn't have to",
[
"mustn't",
"doesn't have to",
"don't have to"
]
]
],
"dialog": [
[
"I have a headache. What should I do?",
"Me duele la cabeza. ¿Qué debería hacer?",
"You should drink water and rest.",
[
"You must to rest.",
"You should resting."
]
],
[
"Can I use my phone in class?",
"¿Puedo usar el teléfono en clase?",
"No, you mustn't. It's a school rule.",
[
"No, you don't have to.",
"Yes, you must."
]
],
[
"Do I have to bring my book tomorrow?",
"¿Tengo que traer mi libro mañana?",
"Yes, you have to bring it.",
[
"Yes, you must to bring it.",
"Yes, you should bringing it."
]
]
]
},
"u16": {
"words": [],
"phrases": [],
"drills": [
[
"If you ___ hard, you will pass.",
"study",
[
"study",
"will study",
"studied"
]
],
[
"If it is sunny, we ___ to the beach.",
"will go",
[
"go",
"will go",
"went"
]
],
[
"If you don't hurry, you ___ miss the bus.",
"will",
[
"will",
"are",
"do"
]
],
[
"She will be happy if you ___ her.",
"call",
[
"call",
"will call",
"called"
]
]
],
"dialog": [
[
"What will you do if it rains on Saturday?",
"¿Qué harás si llueve el sábado?",
"If it rains, I will watch movies at home.",
[
"If it will rain, I watch movies.",
"If it rained, I watch movies."
]
],
[
"And if it is sunny?",
"¿Y si hace sol?",
"If it is sunny, I will go to the park.",
[
"If it will be sunny, I go.",
"I went to the park."
]
],
[
"What will happen if you win the game?",
"¿Qué pasará si ganan el partido?",
"If we win, we will celebrate!",
[
"If we will win, we celebrate.",
"We won."
]
]
]
},
"u17": {
"words": [],
"phrases": [],
"drills": [
[
"I ___ to have long hair, but now it is short.",
"used",
[
"use",
"used",
"using"
]
],
[
"Did you use to ___ the bus to school?",
"take",
[
"take",
"took",
"taking"
]
],
[
"We didn't ___ to have a computer.",
"use",
[
"use",
"used",
"uses"
]
],
[
"My grandpa used to ___ on a farm.",
"work",
[
"work",
"worked",
"working"
]
]
],
"dialog": [
[
"What did you use to do when you were little?",
"¿Qué hacías cuando eras pequeña?",
"I used to play with dolls.",
[
"I use to play with dolls.",
"I am playing with dolls."
]
],
[
"Did you use to be shy?",
"¿Antes eras tímida?",
"Yes, I did. But I'm not shy now.",
[
"Yes, I used.",
"Yes, I am."
]
],
[
"What food didn't you use to like?",
"¿Qué comida no te gustaba antes?",
"I didn't use to like vegetables.",
[
"I didn't used to like vegetables.",
"I not like vegetables."
]
]
]
},
"u18": {
"words": [],
"phrases": [],
"drills": [
[
"The girl ___ won the race is my cousin.",
"who",
[
"who",
"which",
"where"
]
],
[
"This is the cake ___ my mom made.",
"that",
[
"that",
"who",
"where"
]
],
[
"Managua is the city ___ I live.",
"where",
[
"who",
"which",
"where"
]
],
[
"I like movies ___ are funny.",
"which",
[
"who",
"which",
"where"
]
]
],
"dialog": [
[
"Who was Rubén Darío?",
"¿Quién fue Rubén Darío?",
"He was a poet who was born in Nicaragua.",
[
"He was a poet which was born in Nicaragua.",
"He was a poet where was born."
]
],
[
"What is León?",
"¿Qué es León?",
"It is a city where there are many old churches.",
[
"It is a city who has churches.",
"It is a city which there are churches."
]
],
[
"What is your favorite book?",
"¿Cuál es tu libro favorito?",
"It is a book that my teacher gave me.",
[
"It is a book who my teacher gave me.",
"It is a book where my teacher gave me."
]
]
]
},
"u19": {
"words": [],
"phrases": [],
"drills": [
[
"Please turn ___ your phone during the exam.",
"off",
[
"on",
"off",
"up"
]
],
[
"I need to look ___ my glasses.",
"for",
[
"at",
"for",
"up"
]
],
[
"She wants to find ___ more about the volcano.",
"out",
[
"up",
"out",
"off"
]
],
[
"I can't hear the music. Can you turn it ___?",
"up",
[
"up",
"down",
"off"
]
]
],
"dialog": [
[
"My phone is dead! What should I do?",
"¡Mi teléfono no tiene batería! ¿Qué hago?",
"You should charge it.",
[
"You should turn on it.",
"You should give up."
]
],
[
"I forgot my password.",
"Olvidé mi contraseña.",
"Don't give up. Let's find out how to change it.",
[
"Turn off it.",
"Look it at."
]
],
[
"Can you turn on the light, please?",
"¿Puedes encender la luz, por favor?",
"Sure, I'll turn it on.",
[
"Sure, I'll turn on it.",
"Sure, I'll turn it off."
]
]
]
},
"u20": {
"words": [],
"phrases": [],
"drills": [
[
"If I ___ a bird, I would fly to Ometepe.",
"were",
[
"am",
"were",
"will be"
]
],
[
"If she had time, she ___ learn French.",
"would",
[
"will",
"would",
"does"
]
],
[
"What ___ you do if you saw a ghost?",
"would",
[
"will",
"would",
"do"
]
],
[
"If we ___ more trees, the air would be cleaner.",
"planted",
[
"plant",
"planted",
"will plant"
]
]
],
"dialog": [
[
"What would you do if you had a million dollars?",
"¿Qué harías si tuvieras un millón de dólares?",
"I would help my family and travel.",
[
"I will help my family.",
"I help my family."
]
],
[
"If you could live anywhere, where would you live?",
"Si pudieras vivir en cualquier lugar, ¿dónde vivirías?",
"I would live near the beach.",
[
"I will live near the beach.",
"I live near the beach."
]
],
[
"If you could have any job, what would it be?",
"Si pudieras tener cualquier trabajo, ¿cuál sería?",
"I would be a scientist.",
[
"I will be a scientist.",
"I am a scientist."
]
]
]
}
};
window.UNITS.forEach(u => { const x = window.EXTRA[u.id]; if (!x) return;
  u.words = u.words.concat(x.words); u.phrases = u.phrases.concat(x.phrases);
  u.grammar.drills = u.grammar.drills.concat(x.drills); u.dialog = x.dialog; });
