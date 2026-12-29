// Within each publisher and ability, read grades from 10 down to 1. Slugs
// run from strongest to weakest within each grade. When a slug changes
// grades, refresh the matchup totals with npm run standings.
const abilityBands = {
  Marvel: {
    Strength: {
      10: `hulk hercules mangog thor exitar knull galactus surtur juggernaut hyperion sentry gladiator
          thanos blue-marvel beta-ray-bill gorr red-hulk mighty-thor abomination odin the-thing
          she-hulk wonder-man arishem beyonder cyttorak`,
      9: `ego living-tribunal silver-surfer onslaught apocalypse nova terrax colossus brawn namor
          rhino dormammu in-betweener shuma-gorath captain-marvel chthon eternity infinity
          mistress-death oblivion korvac`,
      8: `ultron ghost-rider robbie-reyes nimrod america-chavez black-bolt vision groot hela firelord
          valkyrie iron-man war-machine drax-the-destroyer ronan rogue adam-warlock annihilus loki
          ms-marvel warpath luke-cage sunspot sandman man-thing uatu mephisto`,
      7: `doctor-doom ironheart gamora kang-the-conqueror vulcan carnage venom the-lizard lockjaw
          exodus phoenix master-order lord-chaos spider-man kamala-khan`,
      6: `doctor-octopus scarlet-spider spider-man-2099 miles-morales spider-gwen green-goblin
          jessica-jones beast mister-sinister emma-frost nebula sabretooth lady-deathstrike
          kraven-the-hunter cable blade mister-negative clea nightmare`,
      5: `iron-fist wolverine winter-soldier vulture deadpool mister-fantastic x-23 quicksilver bishop
          iceman franklin-richards quasar`,
      4: `kingpin captain-america red-skull black-panther shuri mystique shang-chi moon-knight
          taskmaster silver-samurai gambit forge star-lord nightcrawler electro ant-man wasp`,
      3: `punisher cyclops daredevil falcon hawkeye nick-fury magneto bullseye psylocke elektra
          black-cat black-widow echo magik invisible-woman storm hope-summers mysterio manifold
          shadowcat human-torch x-man doctor-strange legion scarlet-witch polaris elixir jubilee
          spectrum morgan-le-fay molecule-man proteus mad-jim-jaspers`,
      2: 'professor-x rocket-raccoon the-leader',
      1: 'modok shadow-king',
    },
    Speed: {
      10: 'silver-surfer spectrum gladiator sentry quicksilver hyperion nova firelord',
      9: `blue-marvel terrax thor beyonder quasar beta-ray-bill captain-marvel phoenix vulcan
          adam-warlock gorr knull mighty-thor korvac america-chavez galactus living-tribunal`,
      8: `black-bolt iron-man namor eternity infinity in-betweener odin wonder-man ms-marvel dormammu
          annihilus mistress-death oblivion uatu franklin-richards thanos arishem exodus exitar
          mephisto chthon onslaught master-order lord-chaos cyttorak shuma-gorath`,
      7: `nimrod ultron rogue sunspot human-torch war-machine hulk spider-man scarlet-spider
          miles-morales spider-gwen spider-man-2099 x-man apocalypse vision doctor-doom ironheart
          magneto carnage hela ronan surtur venom electro ghost-rider warpath gamora mangog
          molecule-man valkyrie hercules wasp mad-jim-jaspers nightmare abomination red-hulk brawn`,
      6: `she-hulk loki doctor-strange clea kang-the-conqueror falcon green-goblin beast the-lizard
          nightcrawler iceman robbie-reyes star-lord magik x-23 storm drax-the-destroyer morgan-le-fay
          polaris blade iron-fist vulture shang-chi lady-deathstrike sabretooth gambit nebula deadpool
          psylocke legion black-panther doctor-octopus juggernaut colossus rhino invisible-woman`,
      5: `taskmaster daredevil shuri captain-america wolverine elektra mystique red-skull black-widow
          kraven-the-hunter bullseye cyclops cable bishop black-cat echo mister-negative
          winter-soldier silver-samurai moon-knight shadowcat ant-man kamala-khan mister-fantastic
          hope-summers mister-sinister the-thing jessica-jones sandman scarlet-witch emma-frost
          proteus shadow-king ego`,
      4: `hawkeye punisher nick-fury jubilee kingpin rocket-raccoon luke-cage forge manifold lockjaw
          mysterio modok elixir groot`,
      3: 'man-thing the-leader professor-x',
    },
    Durability: {
      10: `beyonder living-tribunal oblivion eternity infinity mistress-death exitar arishem galactus
          master-order lord-chaos in-betweener cyttorak juggernaut chthon dormammu shuma-gorath knull
          surtur thanos mangog odin ultron gorr onslaught phoenix silver-surfer korvac uatu hyperion
          blue-marvel gladiator thor hulk hercules beta-ray-bill sentry terrax wonder-man mighty-thor
          firelord ego ghost-rider`,
      9: `apocalypse red-hulk abomination the-thing colossus nova captain-marvel she-hulk namor brawn
          adam-warlock franklin-richards mephisto hela mad-jim-jaspers molecule-man nimrod vision
          robbie-reyes annihilus doctor-doom exodus vulcan quasar luke-cage black-bolt valkyrie ronan
          rhino emma-frost loki`,
      8: `rogue iron-man america-chavez war-machine ironheart sandman kang-the-conqueror
          mister-fantastic ms-marvel man-thing iceman spectrum drax-the-destroyer warpath gamora groot
          carnage venom invisible-woman magneto x-man doctor-strange clea shadow-king mister-sinister
          wolverine lady-deathstrike nightmare the-lizard sabretooth lockjaw mister-negative`,
      7: `magik legion morgan-le-fay nebula modok polaris jessica-jones black-panther shuri beast
          kamala-khan spider-man scarlet-spider spider-man-2099 miles-morales spider-gwen bishop blade
          electro`,
      6: `cable captain-america deadpool x-23 green-goblin silver-samurai human-torch elixir sunspot
          proteus quicksilver iron-fist kraven-the-hunter winter-soldier manifold mystique red-skull`,
      5: `moon-knight kingpin mysterio doctor-octopus punisher star-lord ant-man wasp forge gambit
          nightcrawler shadowcat scarlet-witch psylocke vulture falcon`,
      4: `taskmaster shang-chi black-widow daredevil elektra bullseye nick-fury cyclops echo
          hope-summers storm jubilee black-cat hawkeye rocket-raccoon`,
      3: 'the-leader professor-x',
    },
    Power: {
      10: `beyonder living-tribunal molecule-man phoenix eternity infinity oblivion franklin-richards
          mistress-death in-betweener master-order lord-chaos mad-jim-jaspers galactus chthon
          shuma-gorath dormammu cyttorak korvac exitar arishem odin mephisto legion knull onslaught
          doctor-strange surtur uatu hela ego gorr`,
      9: `nightmare silver-surfer adam-warlock clea loki morgan-le-fay x-man proteus sentry thanos
          scarlet-witch thor vulcan magneto beta-ray-bill mighty-thor quasar spectrum doctor-doom
          exodus blue-marvel shadow-king magik ghost-rider manifold black-bolt iceman invisible-woman
          storm annihilus professor-x apocalypse nimrod nova kang-the-conqueror captain-marvel
          firelord terrax ronan elixir hope-summers ultron`,
      8: `robbie-reyes human-torch polaris emma-frost america-chavez vision modok lockjaw electro
          man-thing cyclops cable hyperion gladiator mister-sinister mangog red-hulk rogue psylocke
          sunspot shadowcat iron-man war-machine ironheart mister-negative bishop sandman carnage
          juggernaut wonder-man`,
      7: `hulk the-leader jubilee ant-man mister-fantastic nightcrawler miles-morales gambit venom
          groot iron-fist doctor-octopus silver-samurai wasp mysterio namor ms-marvel forge
          quicksilver valkyrie`,
      6: `rocket-raccoon star-lord kamala-khan green-goblin shuri black-cat wolverine abomination
          nebula black-panther brawn spider-man-2099 spider-man spider-gwen scarlet-spider mystique`,
      5: `lady-deathstrike gamora deadpool the-lizard hercules drax-the-destroyer blade warpath falcon
          she-hulk the-thing vulture hawkeye colossus sabretooth x-23 daredevil winter-soldier
          black-widow taskmaster elektra`,
      4: `punisher luke-cage nick-fury red-skull captain-america beast kraven-the-hunter moon-knight
          echo bullseye`,
      3: 'shang-chi jessica-jones rhino kingpin',
    },
    'Combat skill': {
      10: `shang-chi iron-fist gamora captain-america black-panther elektra daredevil wolverine
          taskmaster black-widow valkyrie thor hercules psylocke x-23 blade`,
      9: `cable winter-soldier deadpool silver-samurai moon-knight punisher echo beta-ray-bill
          bullseye hawkeye drax-the-destroyer odin lady-deathstrike nick-fury thanos kraven-the-hunter
          warpath nebula mystique gambit nightcrawler shuri sabretooth bishop gorr ronan magik namor
          black-bolt storm cyclops shadowcat`,
      8: `apocalypse knull falcon gladiator mister-negative kingpin the-thing kang-the-conqueror
          captain-marvel star-lord hela war-machine firelord terrax red-skull hope-summers
          rocket-raccoon blue-marvel red-hulk exodus ms-marvel she-hulk doctor-doom forge spider-man
          colossus luke-cage beast abomination black-cat surtur rogue doctor-strange nova mighty-thor
          loki ghost-rider hyperion annihilus spectrum quasar nimrod`,
      7: `vision adam-warlock silver-surfer wasp invisible-woman wonder-man america-chavez iron-man
          scarlet-spider ultron clea miles-morales spider-man-2099 sunspot phoenix magneto polaris
          dormammu venom green-goblin jubilee scarlet-witch vulcan quicksilver robbie-reyes
          mister-fantastic professor-x spider-gwen`,
      6: `hulk kamala-khan ant-man juggernaut iceman doctor-octopus sentry human-torch emma-frost
          groot jessica-jones x-man franklin-richards mister-sinister shadow-king mysterio manifold
          vulture brawn ironheart carnage sandman mangog morgan-le-fay`,
      5: `chthon mephisto onslaught shuma-gorath nightmare galactus korvac the-lizard modok electro
          rhino elixir the-leader legion`,
      4: 'cyttorak in-betweener arishem exitar living-tribunal uatu lockjaw',
      3: 'man-thing beyonder mad-jim-jaspers molecule-man proteus ego',
      2: 'eternity master-order infinity mistress-death lord-chaos',
      1: 'oblivion',
    },
    Intelligence: {
      10: `galactus uatu thanos living-tribunal mister-fantastic doctor-doom arishem eternity
          kang-the-conqueror korvac infinity master-order chthon odin ultron modok the-leader iron-man
          doctor-strange blue-marvel black-panther`,
      9: `brawn loki apocalypse morgan-le-fay professor-x silver-surfer nimrod phoenix oblivion
          mister-sinister adam-warlock beyonder vision shuri mephisto mistress-death lord-chaos
          in-betweener dormammu beast forge magneto spider-man-2099 ego franklin-richards spider-man
          onslaught shuma-gorath doctor-octopus ironheart rocket-raccoon`,
      8: `nick-fury exitar clea shadowcat green-goblin emma-frost nightmare shadow-king annihilus
          cyttorak cable hela mighty-thor black-bolt cyclops mysterio quasar hyperion vulture storm
          kingpin captain-america red-hulk invisible-woman ant-man namor ronan spectrum she-hulk
          red-skull mad-jim-jaspers sunspot black-widow mystique polaris star-lord scarlet-spider
          daredevil surtur beta-ray-bill nova psylocke taskmaster wasp wolverine punisher nebula
          gambit elixir bishop kraven-the-hunter manifold miles-morales winter-soldier`,
      7: `falcon mister-negative thor jessica-jones magik knull scarlet-witch captain-marvel ms-marvel
          gorr x-23 elektra gamora iron-fist shang-chi moon-knight war-machine nightcrawler echo
          gladiator iceman hope-summers wonder-man the-thing blade kamala-khan lady-deathstrike
          quicksilver exodus legion vulcan valkyrie black-cat abomination human-torch spider-gwen
          luke-cage robbie-reyes hawkeye groot silver-samurai`,
      6: `ghost-rider bullseye deadpool sentry warpath firelord terrax venom sabretooth rogue
          drax-the-destroyer jubilee x-man colossus molecule-man hercules proteus america-chavez
          electro`,
      5: 'carnage juggernaut sandman',
      4: 'the-lizard hulk rhino',
      3: 'lockjaw mangog',
      2: 'man-thing',
    },
    Agility: {
      10: `spider-man nightcrawler scarlet-spider spider-gwen miles-morales beast daredevil
          spider-man-2099 black-cat gamora shang-chi elektra x-23 black-panther psylocke wasp
          quicksilver silver-surfer`,
      9: `gambit iron-fist taskmaster mystique black-widow echo carnage venom shuri the-lizard falcon
          sabretooth nova deadpool captain-america kraven-the-hunter green-goblin valkyrie spectrum
          namor gladiator nebula blade bullseye storm sentry magik hyperion wolverine iceman
          mister-fantastic`,
      8: `kamala-khan lady-deathstrike shadowcat jubilee hawkeye moon-knight winter-soldier star-lord
          mighty-thor thor drax-the-destroyer red-skull ghost-rider ant-man captain-marvel gorr rogue
          ms-marvel beta-ray-bill blue-marvel human-torch warpath quasar black-bolt hercules
          rocket-raccoon america-chavez knull she-hulk adam-warlock firelord vulture wonder-man
          doctor-octopus silver-samurai loki sunspot`,
      7: `mister-negative polaris cable robbie-reyes iron-man invisible-woman ironheart hulk nick-fury
          magneto punisher cyclops apocalypse vision doctor-strange clea exodus nimrod mister-sinister
          abomination phoenix hope-summers hela annihilus x-man vulcan ultron war-machine mephisto
          nightmare terrax ronan beyonder bishop`,
      6: `franklin-richards kang-the-conqueror sandman thanos manifold forge electro odin
          jessica-jones red-hulk morgan-le-fay scarlet-witch emma-frost elixir proteus brawn mysterio
          shuma-gorath doctor-doom chthon korvac`,
      5: `the-thing colossus molecule-man mad-jim-jaspers shadow-king luke-cage groot mangog onslaught
          surtur legion lockjaw in-betweener dormammu`,
      4: 'uatu kingpin living-tribunal rhino modok man-thing juggernaut galactus',
      3: 'professor-x the-leader arishem exitar cyttorak mistress-death lord-chaos master-order',
      2: 'infinity eternity oblivion',
      1: 'ego',
    },
  },
  DC: {
    Strength: {
      10: `superboy-prime superman doomsday darkseid amazo bizarro anti-monitor wonder-woman black-adam
          shazam spectre orion ion despero general-zod supergirl power-girl mongul lobo
          martian-manhunter ares trigon zeus barbatos imperiex world-forger`,
      9: `captain-atom cyborg-superman eradicator highfather superboy grail icon big-barda etrigan
          mary-marvel maxima eclipso krypto solomon-grundy donna-troy atrocitus swamp-thing
          michael-demiurgos lucifer-morningstar the-darkest-knight perpetua monitor nekron
          doctor-manhattan`,
      8: `aquaman nubia wonder-girl miss-martian starfire new-super-man mera ocean-master cheetah
          naomi starro metallo metamorpho king-shark steel lex-luthor clayface cyborg doctor-fate
          parallax gorilla-grodd hecate elaine-belloc`,
      7: `aqualad black-manta red-tornado blue-beetle hardware booster-gold beast-boy vixen animal-man
          hawkman hawkgirl mister-miracle killer-croc plastic-man brainiac firestorm metron
          black-racer`,
      6: 'bane batman-beyond man-bat mister-freeze parasite larfleeze phantom-stranger circe',
      5: `deathstroke vandal-savage bumblebee flash zoom flash-barry-allen reverse-flash
          green-lantern-hal-jordan green-lantern green-lantern-guy-gardner sinestro simon-baz
          star-sapphire jessica-cruz white-lantern rocket saint-walker stargirl dream
          death-of-the-endless destiny`,
      4: `ravager batman atom red-hood peacemaker nightwing bronze-tiger mister-terrific
          black-lightning doctor-light the-shade killer-frost equinox enchantress`,
      3: `arsenal green-arrow ras-al-ghul lady-shiva cassandra-cain batwoman katana talia-al-ghul
          black-canary huntress red-robin batgirl harley-quinn catwoman cheshire the-question signal
          deadshot rorschach fire black-mask two-face firefly robin captain-boomerang mirror-master
          captain-cold poison-ivy joker zatanna static terra raven livewire mister-mxyzptlk`,
      2: 'riddler scarecrow john-constantine penguin amanda-waller',
      1: 'deadman',
    },
    Speed: {
      10: `flash flash-barry-allen reverse-flash superman black-racer zoom amazo superboy-prime
          supergirl cheetah wonder-woman black-adam shazam`,
      9: `martian-manhunter ion power-girl krypto general-zod cyborg-superman lucifer-morningstar
          michael-demiurgos mary-marvel donna-troy the-darkest-knight parallax
          green-lantern-hal-jordan eradicator starfire bizarro doctor-light white-lantern
          elaine-belloc spectre grail captain-atom zeus`,
      8: `doomsday new-super-man superboy sinestro green-lantern orion star-sapphire miss-martian
          atrocitus green-lantern-guy-gardner icon larfleeze jessica-cruz simon-baz saint-walker
          darkseid doctor-fate booster-gold maxima mister-mxyzptlk perpetua anti-monitor
          doctor-manhattan world-forger eclipso trigon metron imperiex monitor ares mongul despero
          highfather lobo nekron death-of-the-endless hecate dream phantom-stranger barbatos destiny`,
      7: `aquaman mera ocean-master aqualad big-barda livewire brainiac blue-beetle red-tornado
          firestorm wonder-girl etrigan hardware stargirl naomi hawkgirl hawkman nubia circe vixen
          batman-beyond fire animal-man rocket beast-boy black-manta mister-miracle`,
      6: `deathstroke cassandra-cain lady-shiva static ravager man-bat bumblebee cyborg king-shark
          lex-luthor firefly gorilla-grodd steel deadman terra killer-frost equinox killer-croc
          metallo the-shade raven enchantress mister-terrific metamorpho starro plastic-man
          black-lightning`,
      5: `nightwing batman bronze-tiger black-canary robin cheshire catwoman batgirl red-robin
          red-hood batwoman huntress signal arsenal harley-quinn talia-al-ghul ras-al-ghul katana bane
          deadshot vandal-savage solomon-grundy swamp-thing`,
      4: `green-arrow peacemaker the-question rorschach joker atom captain-boomerang clayface parasite
          poison-ivy zatanna captain-cold two-face black-mask mirror-master scarecrow mister-freeze`,
      3: 'john-constantine riddler amanda-waller penguin',
    },
    Durability: {
      10: `anti-monitor lucifer-morningstar spectre michael-demiurgos the-darkest-knight perpetua
          imperiex death-of-the-endless destiny elaine-belloc nekron barbatos world-forger hecate
          trigon monitor dream darkseid superboy-prime superman doomsday ion zeus amazo black-adam
          shazam orion ares highfather general-zod bizarro power-girl supergirl mongul captain-atom
          doctor-manhattan despero parallax black-racer icon`,
      9: `lobo etrigan cyborg-superman mary-marvel wonder-woman martian-manhunter eradicator big-barda
          krypto solomon-grundy grail donna-troy atrocitus maxima nubia plastic-man eclipso
          mister-mxyzptlk phantom-stranger white-lantern doctor-fate the-shade metamorpho deadman
          metron green-lantern-hal-jordan green-lantern sinestro green-lantern-guy-gardner larfleeze
          starro swamp-thing circe`,
      8: `superboy wonder-girl aquaman ocean-master mera starfire miss-martian new-super-man naomi
          cheetah king-shark metallo blue-beetle brainiac cyborg lex-luthor steel rocket hardware
          black-manta jessica-cruz simon-baz star-sapphire saint-walker booster-gold clayface
          red-tornado mister-miracle firestorm hawkman hawkgirl`,
      7: `deathstroke aqualad killer-croc vixen beast-boy animal-man gorilla-grodd mister-freeze
          parasite raven doctor-light reverse-flash flash flash-barry-allen zoom fire livewire
          stargirl enchantress`,
      6: `bane batman-beyond vandal-savage man-bat killer-frost batman firefly bumblebee atom ravager
          red-hood peacemaker mister-terrific black-lightning`,
      5: `static equinox terra poison-ivy mirror-master captain-cold batwoman nightwing deadshot robin
          red-robin batgirl signal huntress katana ras-al-ghul`,
      4: `bronze-tiger cassandra-cain lady-shiva black-canary talia-al-ghul cheshire the-question
          arsenal green-arrow harley-quinn catwoman rorschach joker two-face black-mask
          captain-boomerang zatanna`,
      3: 'john-constantine riddler scarecrow penguin amanda-waller',
    },
    Power: {
      10: `michael-demiurgos lucifer-morningstar the-darkest-knight perpetua elaine-belloc anti-monitor
          world-forger spectre doctor-manhattan mister-mxyzptlk parallax imperiex monitor
          death-of-the-endless dream hecate barbatos nekron trigon darkseid zeus highfather
          white-lantern eclipso doctor-fate phantom-stranger zatanna`,
      9: `destiny amazo circe ares captain-atom firestorm larfleeze ion swamp-thing enchantress
          black-racer metron flash reverse-flash green-lantern-hal-jordan orion raven despero
          martian-manhunter sinestro brainiac green-lantern flash-barry-allen atrocitus maxima
          star-sapphire green-lantern-guy-gardner etrigan the-shade starro shazam cyborg-superman
          black-adam eradicator superman mary-marvel zoom miss-martian jessica-cruz simon-baz`,
      8: `parasite mera doctor-light red-tornado icon killer-frost general-zod wonder-woman bizarro
          grail superboy-prime supergirl power-girl superboy gorilla-grodd metamorpho naomi animal-man
          mirror-master big-barda plastic-man blue-beetle cyborg saint-walker john-constantine
          poison-ivy static starfire deadman black-lightning livewire krypto booster-gold captain-cold
          stargirl terra ocean-master lex-luthor aquaman`,
      7: `new-super-man equinox fire mister-miracle hardware beast-boy vixen rocket cheetah clayface
          donna-troy wonder-girl atom mister-freeze mongul aqualad black-canary mister-terrific
          hawkman hawkgirl black-manta lobo steel nubia`,
      6: 'katana doomsday metallo batman-beyond bumblebee scarecrow firefly',
      5: `deathstroke ravager signal vandal-savage batman joker red-hood arsenal green-arrow deadshot
          peacemaker cheshire man-bat captain-boomerang king-shark`,
      4: `batgirl talia-al-ghul robin red-robin solomon-grundy bane ras-al-ghul riddler batwoman
          nightwing huntress penguin killer-croc harley-quinn catwoman`,
      3: `lady-shiva cassandra-cain bronze-tiger the-question amanda-waller two-face rorschach
          black-mask`,
    },
    'Combat skill': {
      10: `cassandra-cain lady-shiva black-canary wonder-woman batman bronze-tiger deathstroke katana
          nightwing ras-al-ghul ares big-barda nubia orion talia-al-ghul the-darkest-knight donna-troy
          cheshire`,
      9: `red-hood bane grail hawkman robin ravager starfire batwoman hawkgirl huntress arsenal
          green-arrow red-robin mera deadshot batgirl general-zod vandal-savage aquaman black-manta
          mister-terrific peacemaker highfather black-adam ocean-master maxima mongul black-lightning
          darkseid wonder-girl michael-demiurgos mister-miracle catwoman lucifer-morningstar cheetah
          sinestro vixen the-question green-lantern`,
      8: `martian-manhunter lobo etrigan batman-beyond rorschach signal superman power-girl
          captain-atom fire green-lantern-hal-jordan green-lantern-guy-gardner parallax supergirl
          harley-quinn captain-boomerang atrocitus ion icon deadman zeus black-racer despero
          metamorpho doctor-fate white-lantern killer-croc steel zoom flash amazo spectre jessica-cruz
          simon-baz red-tornado superboy gorilla-grodd`,
      7: `reverse-flash flash-barry-allen eradicator star-sapphire cyborg cyborg-superman bumblebee
          hardware nekron metallo joker eclipso zatanna beast-boy blue-beetle captain-cold two-face
          brainiac the-shade plastic-man animal-man aqualad stargirl mary-marvel lex-luthor shazam
          world-forger booster-gold doomsday new-super-man terra`,
      6: `phantom-stranger john-constantine swamp-thing raven miss-martian firestorm doctor-light
          rocket static black-mask king-shark circe trigon anti-monitor monitor superboy-prime atom
          firefly amanda-waller hecate dream`,
      5: `scarecrow penguin mirror-master clayface parasite mister-freeze riddler krypto
          solomon-grundy bizarro killer-frost enchantress perpetua larfleeze barbatos imperiex`,
      4: 'poison-ivy equinox naomi livewire man-bat saint-walker metron',
      3: 'starro doctor-manhattan mister-mxyzptlk',
      2: 'elaine-belloc death-of-the-endless',
      1: 'destiny',
    },
    Intelligence: {
      10: `metron brainiac doctor-manhattan lucifer-morningstar the-darkest-knight perpetua
          world-forger destiny darkseid monitor anti-monitor lex-luthor batman mister-terrific dream
          doctor-fate reverse-flash death-of-the-endless`,
      9: `hecate circe phantom-stranger martian-manhunter highfather michael-demiurgos zeus
          john-constantine vandal-savage atom superman gorilla-grodd mister-miracle hardware steel
          ras-al-ghul firestorm cyborg-superman cyborg flash-barry-allen red-robin riddler batgirl
          mister-mxyzptlk spectre swamp-thing trigon ares eclipso nekron imperiex barbatos sinestro
          starro`,
      8: `doctor-light killer-frost poison-ivy mister-freeze eradicator general-zod bumblebee
          red-tornado icon bane the-shade amanda-waller scarecrow joker deathstroke talia-al-ghul
          despero elaine-belloc aquaman cheetah amazo parallax shazam mary-marvel atrocitus zatanna
          black-lightning static zoom robin etrigan wonder-woman hawkman nightwing penguin
          green-lantern maxima harley-quinn captain-cold lobo mirror-master the-question black-manta
          two-face orion black-racer miss-martian mongul power-girl raven donna-troy ocean-master
          saint-walker mera star-sapphire captain-atom white-lantern`,
      7: `grail cheshire batwoman red-hood supergirl signal nubia vixen lady-shiva bronze-tiger
          black-mask rorschach enchantress green-lantern-hal-jordan flash black-adam katana
          batman-beyond animal-man black-canary green-arrow catwoman simon-baz metamorpho rocket fire
          blue-beetle cassandra-cain jessica-cruz hawkgirl deadman huntress plastic-man larfleeze
          big-barda ion deadshot green-lantern-guy-gardner superboy ravager arsenal firefly`,
      6: `aqualad booster-gold stargirl naomi starfire new-super-man beast-boy wonder-girl equinox
          terra clayface captain-boomerang livewire peacemaker`,
      5: 'metallo superboy-prime parasite killer-croc',
      4: 'man-bat king-shark krypto',
      3: 'bizarro doomsday solomon-grundy',
    },
    Agility: {
      10: `nightwing cheetah cassandra-cain wonder-woman catwoman flash lady-shiva mister-miracle
          flash-barry-allen harley-quinn plastic-man robin reverse-flash`,
      9: `deadman batgirl ravager cheshire vixen beast-boy red-robin donna-troy black-canary batman
          deathstroke batman-beyond bronze-tiger mister-terrific nubia grail katana huntress red-hood
          batwoman arsenal signal starfire supergirl wonder-girl bumblebee man-bat hawkgirl hawkman
          mera superman zoom white-lantern green-lantern-hal-jordan animal-man black-racer amazo
          superboy-prime`,
      8: `aquaman mary-marvel big-barda martian-manhunter ras-al-ghul talia-al-ghul green-arrow
          black-adam superboy static blue-beetle stargirl aqualad lucifer-morningstar power-girl
          shazam krypto general-zod cyborg-superman orion sinestro miss-martian maxima green-lantern
          lobo icon parallax red-tornado eradicator firestorm atrocitus star-sapphire jessica-cruz
          green-lantern-guy-gardner simon-baz saint-walker ion rocket ares the-question ocean-master
          black-lightning etrigan mister-mxyzptlk`,
      7: `new-super-man michael-demiurgos captain-atom metamorpho the-darkest-knight deadshot bane
          terra joker booster-gold fire raven doctor-fate atom peacemaker cyborg gorilla-grodd firefly
          rorschach black-manta doctor-light captain-boomerang larfleeze zatanna circe poison-ivy
          hardware barbatos despero doomsday`,
      6: `eclipso livewire killer-frost vandal-savage king-shark killer-croc mongul naomi the-shade
          enchantress steel equinox mirror-master clayface spectre bizarro zeus elaine-belloc
          black-mask`,
      5: `darkseid trigon lex-luthor brainiac metallo highfather anti-monitor perpetua
          doctor-manhattan world-forger monitor nekron death-of-the-endless hecate dream
          phantom-stranger metron two-face captain-cold parasite scarecrow riddler john-constantine
          swamp-thing`,
      4: 'solomon-grundy mister-freeze starro penguin amanda-waller',
      3: 'destiny imperiex',
    },
  },
}

export function assignAbilityRanks(axes, bySlug) {
  // Rank is ordinal within this publisher. Grade is the shared 1–10 scale
  // used for comparison bars, sums and a handful of matchup interactions.
  for (const c of bySlug.values()) {
    c.stats = []
    c.abilityRanks = []
  }
  for (const [publisher, bands] of Object.entries(abilityBands)) {
    for (const [i, axis] of axes.entries()) {
      let rank = 0
      for (let grade = 10; grade > 0; grade--) {
        const group = bands[axis][grade]
        if (!group) continue
        for (const slug of group.trim().split(/\s+/)) {
          const c = bySlug.get(slug)
          if (c?.publisher !== publisher || c.abilityRanks[i])
            throw new Error('Unknown, misplaced or repeated ' + slug + ' in ' + publisher + ' ' + axis)
          c.stats[i] = grade
          c.abilityRanks[i] = ++rank
        }
      }
    }
  }
  for (const c of bySlug.values()) {
    for (const [i, axis] of axes.entries())
      if (!c.abilityRanks[i]) throw new Error('Missing ' + axis + ' rank for ' + c.slug)
  }
}
