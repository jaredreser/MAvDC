// Within each publisher and ability, read grades from 10 down to 1. Slugs
// run from strongest to weakest within each grade. When a slug changes
// grades, refresh the matchup totals with npm run standings.
const abilityBands = {
  Marvel: {
    Strength: {
      10: `hulk hercules mangog thor exitar knull galactus surtur juggernaut hyperion sentry
          gladiator thanos blue-marvel beta-ray-bill gorr red-hulk mighty-thor abomination odin
          the-thing she-hulk wonder-man arishem beyonder cyttorak`,
      9: `ego living-tribunal silver-surfer the-stranger onslaught apocalypse nova terrax colossus
          brawn namor rhino dormammu in-betweener shuma-gorath captain-marvel chthon eternity
          infinity mistress-death oblivion korvac`,
      8: `ultron ghost-rider robbie-reyes nimrod america-chavez black-bolt vision groot hela
          firelord valkyrie iron-man hank-pym war-machine heimdall drax-the-destroyer ronan rogue
          adam-warlock annihilus high-evolutionary loki ms-marvel warpath luke-cage sunspot sandman
          man-thing uatu mephisto`,
      7: `doctor-doom ironheart gamora kang-the-conqueror vulcan carnage venom the-lizard lockjaw
          exodus phoenix master-order lord-chaos spider-man kamala-khan`,
      6: `doctor-octopus scarlet-spider spider-man-2099 spider-woman miles-morales silk spider-gwen
          green-goblin jessica-jones beast squirrel-girl mister-sinister emma-frost nebula
          sabretooth lady-deathstrike kraven-the-hunter cable blade mister-negative clea grandmaster
          nightmare`,
      5: `iron-fist wolverine winter-soldier vulture deadpool mister-fantastic the-maker x-23
          quicksilver bishop iceman franklin-richards quasar`,
      4: `kingpin captain-america red-skull black-panther shuri mystique shang-chi moon-knight
          taskmaster silver-samurai gambit forge yondu star-lord nightcrawler electro wizard ant-man
          wasp`,
      3: `punisher cyclops domino daredevil falcon hawkeye sage nick-fury doctor-nemesis magneto
          bullseye psylocke prodigy elektra havok black-cat black-widow nathaniel-richards echo
          dagger magik invisible-woman storm hope-summers mysterio manifold shadowcat human-torch
          x-man doctor-strange legion gwenpool scarlet-witch polaris elixir jubilee spectrum
          morgan-le-fay molecule-man mad-thinker proteus mad-jim-jaspers`,
      2: `cloak professor-x alyssa-moy rocket-raccoon the-leader moon-girl valeria-richards`,
      1: `modok shadow-king supreme-intelligence`,
    },
    Speed: {
      10: `silver-surfer spectrum gladiator sentry quicksilver hyperion nova firelord`,
      9: `blue-marvel terrax thor beyonder quasar beta-ray-bill captain-marvel phoenix vulcan
          adam-warlock gorr knull mighty-thor korvac america-chavez galactus living-tribunal`,
      8: `black-bolt iron-man namor eternity infinity in-betweener odin the-stranger wonder-man
          ms-marvel dormammu annihilus mistress-death oblivion uatu franklin-richards thanos arishem
          exodus exitar mephisto chthon onslaught grandmaster master-order lord-chaos cyttorak
          shuma-gorath`,
      7: `nimrod ultron rogue sunspot human-torch war-machine hulk spider-man silk scarlet-spider
          miles-morales spider-gwen spider-man-2099 x-man apocalypse spider-woman vision doctor-doom
          ironheart magneto carnage hela ronan surtur venom electro ghost-rider warpath
          high-evolutionary gamora mangog molecule-man valkyrie hercules heimdall wasp
          mad-jim-jaspers nightmare abomination red-hulk brawn`,
      6: `she-hulk loki doctor-strange clea kang-the-conqueror falcon squirrel-girl green-goblin
          beast the-lizard nightcrawler iceman robbie-reyes star-lord the-maker magik x-23 storm
          wizard drax-the-destroyer morgan-le-fay domino polaris blade iron-fist vulture shang-chi
          lady-deathstrike sabretooth gambit nebula dagger deadpool psylocke legion black-panther
          doctor-octopus cloak juggernaut colossus rhino invisible-woman`,
      5: `taskmaster daredevil shuri captain-america sage wolverine prodigy elektra mystique
          red-skull black-widow kraven-the-hunter yondu bullseye cyclops havok cable bishop
          black-cat echo mister-negative winter-soldier silver-samurai moon-knight shadowcat
          hank-pym ant-man kamala-khan mister-fantastic hope-summers mister-sinister the-thing
          moon-girl nathaniel-richards jessica-jones gwenpool sandman scarlet-witch emma-frost
          proteus shadow-king ego`,
      4: `hawkeye punisher nick-fury doctor-nemesis jubilee kingpin rocket-raccoon luke-cage forge
          manifold lockjaw mysterio modok elixir groot`,
      3: `man-thing alyssa-moy the-leader valeria-richards mad-thinker professor-x`,
      1: `supreme-intelligence`,
    },
    Durability: {
      10: `beyonder living-tribunal oblivion eternity infinity mistress-death exitar arishem galactus
          master-order lord-chaos in-betweener cyttorak juggernaut chthon dormammu shuma-gorath
          knull surtur thanos mangog odin ultron gorr onslaught phoenix the-stranger silver-surfer
          korvac uatu hyperion blue-marvel gladiator thor hulk hercules beta-ray-bill sentry terrax
          wonder-man mighty-thor firelord ego ghost-rider`,
      9: `apocalypse red-hulk abomination the-thing colossus nova captain-marvel grandmaster
          she-hulk high-evolutionary namor brawn adam-warlock franklin-richards heimdall mephisto
          hela mad-jim-jaspers molecule-man nimrod vision robbie-reyes annihilus doctor-doom exodus
          vulcan quasar luke-cage black-bolt valkyrie ronan rhino emma-frost loki`,
      8: `rogue iron-man america-chavez war-machine ironheart sandman kang-the-conqueror the-maker
          mister-fantastic ms-marvel man-thing iceman spectrum drax-the-destroyer warpath gamora
          groot carnage venom invisible-woman magneto x-man doctor-strange clea shadow-king
          mister-sinister wolverine lady-deathstrike nightmare the-lizard sabretooth lockjaw
          mister-negative`,
      7: `magik legion morgan-le-fay cloak nebula modok polaris supreme-intelligence jessica-jones
          black-panther shuri beast hank-pym kamala-khan spider-woman spider-man scarlet-spider
          spider-man-2099 miles-morales spider-gwen bishop blade electro`,
      6: `cable silk captain-america deadpool x-23 green-goblin silver-samurai human-torch elixir
          sunspot proteus quicksilver iron-fist squirrel-girl kraven-the-hunter valeria-richards
          winter-soldier manifold mystique red-skull`,
      5: `moon-knight kingpin havok mysterio doctor-octopus yondu punisher domino star-lord
          doctor-nemesis ant-man wizard wasp nathaniel-richards forge gambit nightcrawler shadowcat
          scarlet-witch psylocke vulture dagger falcon`,
      4: `taskmaster shang-chi sage black-widow prodigy daredevil elektra bullseye nick-fury cyclops
          echo hope-summers mad-thinker storm jubilee moon-girl black-cat hawkeye gwenpool
          rocket-raccoon`,
      3: `the-leader alyssa-moy professor-x`,
    },
    Power: {
      10: `beyonder living-tribunal molecule-man phoenix eternity infinity oblivion franklin-richards
          mistress-death in-betweener master-order lord-chaos mad-jim-jaspers galactus chthon
          shuma-gorath dormammu cyttorak korvac exitar arishem odin mephisto legion knull onslaught
          the-stranger doctor-strange grandmaster surtur uatu hela ego gorr`,
      9: `nightmare silver-surfer adam-warlock clea loki morgan-le-fay high-evolutionary x-man
          proteus sentry thanos scarlet-witch thor vulcan magneto beta-ray-bill gwenpool mighty-thor
          quasar spectrum doctor-doom exodus blue-marvel shadow-king magik ghost-rider manifold
          black-bolt supreme-intelligence iceman invisible-woman storm annihilus professor-x
          apocalypse nimrod nova kang-the-conqueror captain-marvel firelord terrax ronan elixir
          hope-summers ultron`,
      8: `robbie-reyes human-torch cloak polaris emma-frost nathaniel-richards america-chavez
          the-maker vision havok modok lockjaw electro man-thing cyclops cable hyperion gladiator
          mister-sinister mangog red-hulk rogue psylocke sunspot shadowcat iron-man war-machine
          ironheart mister-negative bishop sandman carnage juggernaut wonder-man`,
      7: `hulk the-leader heimdall jubilee ant-man sage mister-fantastic nightcrawler miles-morales
          hank-pym gambit domino venom dagger groot iron-fist doctor-octopus wizard silver-samurai
          wasp mad-thinker mysterio spider-woman namor ms-marvel forge silk quicksilver valkyrie`,
      6: `rocket-raccoon star-lord moon-girl kamala-khan green-goblin valeria-richards shuri
          black-cat yondu wolverine doctor-nemesis abomination nebula black-panther brawn
          spider-man-2099 spider-man spider-gwen scarlet-spider mystique`,
      5: `lady-deathstrike gamora prodigy deadpool the-lizard squirrel-girl hercules
          drax-the-destroyer blade warpath falcon she-hulk the-thing vulture hawkeye colossus
          sabretooth x-23 daredevil winter-soldier black-widow taskmaster elektra`,
      4: `punisher luke-cage alyssa-moy nick-fury red-skull captain-america beast kraven-the-hunter
          moon-knight echo bullseye`,
      3: `shang-chi jessica-jones rhino kingpin`,
    },
    'Combat skill': {
      10: `shang-chi iron-fist gamora captain-america black-panther elektra daredevil wolverine
          taskmaster black-widow valkyrie thor hercules psylocke x-23 blade`,
      9: `cable winter-soldier deadpool silver-samurai moon-knight domino punisher heimdall echo
          beta-ray-bill bullseye hawkeye drax-the-destroyer spider-woman odin lady-deathstrike
          nick-fury thanos kraven-the-hunter warpath nebula mystique yondu gambit nightcrawler shuri
          sabretooth bishop gorr ronan magik namor black-bolt storm cyclops shadowcat`,
      8: `apocalypse knull falcon gladiator mister-negative kingpin the-thing kang-the-conqueror
          captain-marvel star-lord hela war-machine firelord terrax prodigy red-skull sage
          hope-summers rocket-raccoon blue-marvel red-hulk havok exodus ms-marvel she-hulk
          doctor-doom forge spider-man colossus luke-cage beast abomination squirrel-girl black-cat
          dagger surtur rogue doctor-strange nova mighty-thor loki ghost-rider hyperion annihilus
          spectrum quasar nimrod`,
      7: `vision adam-warlock silver-surfer wasp hank-pym invisible-woman wonder-man america-chavez
          iron-man the-maker scarlet-spider ultron clea miles-morales spider-man-2099 sunspot
          doctor-nemesis phoenix magneto polaris dormammu venom green-goblin silk jubilee
          scarlet-witch vulcan quicksilver robbie-reyes mister-fantastic professor-x gwenpool
          spider-gwen`,
      6: `hulk kamala-khan ant-man high-evolutionary juggernaut iceman doctor-octopus sentry
          human-torch emma-frost groot nathaniel-richards jessica-jones x-man franklin-richards
          mister-sinister wizard shadow-king cloak mysterio manifold vulture brawn ironheart carnage
          sandman mangog morgan-le-fay`,
      5: `chthon mephisto onslaught shuma-gorath nightmare the-stranger galactus korvac the-lizard
          modok electro rhino elixir the-leader legion`,
      4: `cyttorak grandmaster in-betweener arishem alyssa-moy exitar mad-thinker living-tribunal
          moon-girl uatu lockjaw`,
      3: `man-thing beyonder mad-jim-jaspers molecule-man supreme-intelligence proteus
          valeria-richards ego`,
      2: `eternity master-order infinity mistress-death lord-chaos`,
      1: `oblivion`,
    },
    Intelligence: {
      10: `galactus uatu thanos living-tribunal mister-fantastic the-maker doctor-doom
          supreme-intelligence moon-girl valeria-richards arishem eternity high-evolutionary
          kang-the-conqueror korvac infinity master-order grandmaster chthon odin hank-pym
          the-stranger ultron modok mad-thinker the-leader nathaniel-richards iron-man
          doctor-strange blue-marvel black-panther`,
      9: `brawn loki wizard apocalypse morgan-le-fay doctor-nemesis professor-x silver-surfer sage
          nimrod phoenix oblivion mister-sinister adam-warlock beyonder prodigy vision shuri
          alyssa-moy mephisto mistress-death lord-chaos in-betweener dormammu beast forge magneto
          spider-man-2099 ego franklin-richards spider-man onslaught shuma-gorath doctor-octopus
          ironheart rocket-raccoon`,
      8: `nick-fury exitar clea shadowcat green-goblin squirrel-girl emma-frost nightmare
          shadow-king annihilus cyttorak cable hela mighty-thor black-bolt cyclops mysterio quasar
          hyperion vulture heimdall storm kingpin captain-america red-hulk invisible-woman ant-man
          namor ronan spectrum she-hulk red-skull mad-jim-jaspers sunspot black-widow mystique
          polaris star-lord scarlet-spider daredevil surtur spider-woman beta-ray-bill nova psylocke
          taskmaster wasp wolverine punisher nebula gambit silk elixir bishop domino
          kraven-the-hunter manifold miles-morales winter-soldier`,
      7: `falcon mister-negative thor jessica-jones magik knull scarlet-witch captain-marvel
          ms-marvel gorr yondu x-23 elektra havok gamora iron-fist dagger shang-chi moon-knight
          war-machine nightcrawler echo gladiator iceman hope-summers wonder-man the-thing blade
          kamala-khan lady-deathstrike gwenpool quicksilver exodus legion vulcan valkyrie black-cat
          abomination human-torch spider-gwen luke-cage robbie-reyes hawkeye groot silver-samurai`,
      6: `ghost-rider bullseye cloak deadpool sentry warpath firelord terrax venom sabretooth rogue
          drax-the-destroyer jubilee x-man colossus molecule-man hercules proteus america-chavez
          electro`,
      5: `carnage juggernaut sandman`,
      4: `the-lizard hulk rhino`,
      3: `lockjaw mangog`,
      2: `man-thing`,
    },
    Agility: {
      10: `spider-man nightcrawler scarlet-spider spider-gwen miles-morales silk beast daredevil
          spider-man-2099 black-cat gamora shang-chi squirrel-girl elektra x-23 black-panther
          psylocke wasp quicksilver silver-surfer`,
      9: `gambit iron-fist spider-woman taskmaster mystique black-widow echo carnage domino venom
          shuri the-lizard falcon sabretooth nova dagger deadpool captain-america kraven-the-hunter
          green-goblin valkyrie spectrum namor gladiator nebula blade bullseye storm sentry magik
          hyperion wolverine iceman the-maker mister-fantastic`,
      8: `kamala-khan lady-deathstrike shadowcat jubilee hawkeye moon-knight winter-soldier
          star-lord mighty-thor thor drax-the-destroyer red-skull ghost-rider ant-man captain-marvel
          gorr rogue ms-marvel sage beta-ray-bill blue-marvel heimdall human-torch prodigy warpath
          quasar black-bolt hercules rocket-raccoon america-chavez knull she-hulk yondu adam-warlock
          firelord vulture wonder-man doctor-octopus silver-samurai loki gwenpool sunspot`,
      7: `mister-negative polaris cable robbie-reyes hank-pym iron-man invisible-woman ironheart
          hulk nick-fury magneto punisher wizard cyclops apocalypse vision doctor-strange havok clea
          exodus nimrod mister-sinister abomination phoenix hope-summers hela annihilus x-man
          moon-girl vulcan ultron war-machine mephisto nightmare terrax ronan beyonder bishop`,
      6: `franklin-richards kang-the-conqueror sandman thanos manifold forge electro odin
          jessica-jones doctor-nemesis red-hulk morgan-le-fay scarlet-witch emma-frost elixir
          proteus brawn high-evolutionary mysterio cloak shuma-gorath doctor-doom chthon korvac`,
      5: `the-thing colossus molecule-man nathaniel-richards mad-jim-jaspers shadow-king luke-cage
          valeria-richards groot mangog onslaught surtur grandmaster legion lockjaw in-betweener
          dormammu`,
      4: `uatu alyssa-moy kingpin living-tribunal the-stranger rhino modok mad-thinker man-thing
          juggernaut galactus`,
      3: `professor-x the-leader arishem exitar cyttorak mistress-death lord-chaos master-order`,
      2: `infinity eternity oblivion`,
      1: `ego supreme-intelligence`,
    },
  },
  DC: {
    Strength: {
      10: `superboy-prime superman doomsday darkseid amazo bizarro anti-monitor wonder-woman
          black-adam shazam spectre orion ion despero general-zod supergirl power-girl mongul lobo
          martian-manhunter ares trigon zeus barbatos imperiex world-forger`,
      9: `captain-atom cyborg-superman eradicator highfather superboy grail icon big-barda etrigan
          mary-marvel maxima eclipso krypto solomon-grundy donna-troy atrocitus swamp-thing
          michael-demiurgos lucifer-morningstar the-darkest-knight perpetua monitor nekron
          doctor-manhattan`,
      8: `aquaman nubia wonder-girl miss-martian starfire new-super-man mera ocean-master cheetah
          naomi starro metallo metamorpho king-shark steel lex-luthor clayface cyborg doctor-fate
          parallax gorilla-grodd hecate elaine-belloc`,
      7: `aqualad black-manta red-tornado blue-beetle hardware booster-gold beast-boy vixen
          animal-man hawkman hawkgirl mister-miracle krona killer-croc plastic-man brainiac
          firestorm ganthet metron black-racer`,
      6: `bane batman-beyond man-bat mister-freeze parasite larfleeze phantom-stranger circe`,
      5: `deathstroke vandal-savage azrael bumblebee flash zoom flash-barry-allen reverse-flash
          flash-jay-garrick green-lantern-hal-jordan green-lantern green-lantern-guy-gardner
          sinestro simon-baz alan-scott star-sapphire jessica-cruz white-lantern rocket saint-walker
          stargirl dream death-of-the-endless destiny`,
      4: `ravager ozymandias batman atom red-hood ted-kord peacemaker nightwing rip-hunter
          bronze-tiger ray-palmer mister-terrific impulse black-lightning jonah-hex doctor-light
          alexander-luthor-jr the-shade killer-frost equinox enchantress`,
      3: `arsenal green-arrow spoiler ras-al-ghul hush lady-shiva cassandra-cain brainiac-2 batwoman
          katana talia-al-ghul black-canary huntress red-robin batgirl harley-quinn catwoman
          cheshire the-question signal ice deadshot rorschach brainiac-5 fire black-mask two-face
          firefly robin captain-boomerang mirror-master captain-cold professor-ivo poison-ivy joker
          zatanna static terra raven livewire mister-mxyzptlk`,
      2: `riddler will-magnus scarecrow t-o-morrow mad-hatter john-constantine the-thinker penguin
          doctor-sivana amanda-waller toyman-hiro-okamura the-chief`,
      1: `deadman`,
    },
    Speed: {
      10: `flash flash-barry-allen reverse-flash superman black-racer zoom impulse amazo
          superboy-prime flash-jay-garrick supergirl cheetah wonder-woman black-adam shazam`,
      9: `martian-manhunter ion power-girl krypto general-zod cyborg-superman lucifer-morningstar
          michael-demiurgos mary-marvel donna-troy the-darkest-knight parallax
          green-lantern-hal-jordan eradicator starfire bizarro doctor-light white-lantern
          elaine-belloc spectre grail captain-atom zeus`,
      8: `doomsday new-super-man superboy sinestro green-lantern orion star-sapphire krona
          miss-martian atrocitus green-lantern-guy-gardner icon larfleeze alan-scott jessica-cruz
          ganthet simon-baz saint-walker darkseid doctor-fate booster-gold maxima mister-mxyzptlk
          perpetua anti-monitor doctor-manhattan world-forger eclipso trigon metron imperiex monitor
          ares mongul despero highfather lobo nekron death-of-the-endless hecate dream
          phantom-stranger barbatos destiny`,
      7: `aquaman mera ocean-master aqualad big-barda livewire brainiac blue-beetle red-tornado
          firestorm wonder-girl etrigan hardware stargirl naomi hawkgirl hawkman nubia circe vixen
          batman-beyond fire animal-man rocket beast-boy black-manta mister-miracle`,
      6: `deathstroke cassandra-cain ozymandias lady-shiva static ravager man-bat azrael bumblebee
          cyborg king-shark lex-luthor firefly gorilla-grodd steel deadman terra killer-frost
          equinox killer-croc metallo brainiac-5 the-shade raven enchantress mister-terrific
          metamorpho starro plastic-man black-lightning`,
      5: `nightwing batman bronze-tiger ted-kord black-canary jonah-hex robin cheshire catwoman
          spoiler batgirl red-robin ray-palmer red-hood batwoman rip-hunter huntress signal ice
          arsenal harley-quinn talia-al-ghul ras-al-ghul katana bane deadshot vandal-savage
          solomon-grundy alexander-luthor-jr swamp-thing`,
      4: `green-arrow hush peacemaker the-question rorschach brainiac-2 joker atom captain-boomerang
          clayface parasite poison-ivy zatanna captain-cold toyman-hiro-okamura two-face black-mask
          mirror-master scarecrow mister-freeze`,
      3: `john-constantine will-magnus riddler t-o-morrow the-thinker amanda-waller doctor-sivana
          mad-hatter penguin`,
      2: `the-chief professor-ivo`,
    },
    Durability: {
      10: `anti-monitor lucifer-morningstar spectre michael-demiurgos the-darkest-knight perpetua
          imperiex death-of-the-endless destiny elaine-belloc nekron barbatos world-forger hecate
          trigon monitor dream darkseid superboy-prime superman doomsday ion zeus amazo black-adam
          shazam orion ares highfather general-zod krona bizarro power-girl supergirl mongul
          captain-atom doctor-manhattan despero parallax black-racer icon`,
      9: `lobo etrigan cyborg-superman mary-marvel wonder-woman martian-manhunter eradicator
          big-barda krypto solomon-grundy ganthet grail donna-troy atrocitus maxima nubia
          plastic-man eclipso mister-mxyzptlk phantom-stranger white-lantern doctor-fate the-shade
          metamorpho alan-scott deadman metron green-lantern-hal-jordan green-lantern sinestro
          green-lantern-guy-gardner larfleeze starro swamp-thing circe`,
      8: `superboy wonder-girl aquaman ocean-master mera starfire miss-martian new-super-man
          brainiac-5 naomi cheetah king-shark metallo blue-beetle brainiac cyborg lex-luthor steel
          rocket hardware black-manta jessica-cruz simon-baz star-sapphire saint-walker
          professor-ivo booster-gold clayface red-tornado mister-miracle firestorm hawkman hawkgirl`,
      7: `deathstroke aqualad killer-croc vixen beast-boy animal-man gorilla-grodd mister-freeze
          parasite alexander-luthor-jr raven doctor-light reverse-flash flash flash-barry-allen zoom
          flash-jay-garrick fire livewire stargirl enchantress`,
      6: `bane azrael batman-beyond impulse vandal-savage man-bat killer-frost batman firefly
          bumblebee atom ravager ray-palmer red-hood ice peacemaker mister-terrific black-lightning`,
      5: `static equinox ozymandias terra poison-ivy rip-hunter mirror-master captain-cold batwoman
          brainiac-2 nightwing hush deadshot ted-kord robin red-robin batgirl signal huntress
          toyman-hiro-okamura katana ras-al-ghul`,
      4: `bronze-tiger cassandra-cain spoiler lady-shiva black-canary talia-al-ghul jonah-hex
          cheshire will-magnus the-question the-thinker arsenal green-arrow harley-quinn t-o-morrow
          catwoman rorschach joker two-face black-mask captain-boomerang zatanna`,
      3: `john-constantine riddler doctor-sivana scarecrow mad-hatter penguin the-chief
          amanda-waller`,
    },
    Power: {
      10: `michael-demiurgos lucifer-morningstar the-darkest-knight perpetua elaine-belloc
          anti-monitor world-forger spectre doctor-manhattan mister-mxyzptlk parallax imperiex
          monitor death-of-the-endless dream hecate barbatos nekron krona trigon darkseid zeus
          highfather white-lantern eclipso doctor-fate alexander-luthor-jr phantom-stranger ganthet
          zatanna`,
      9: `destiny amazo circe ares captain-atom firestorm larfleeze ion swamp-thing enchantress
          black-racer metron flash reverse-flash green-lantern-hal-jordan orion raven despero
          martian-manhunter sinestro brainiac alan-scott green-lantern flash-barry-allen atrocitus
          maxima star-sapphire green-lantern-guy-gardner etrigan the-shade starro shazam
          cyborg-superman black-adam eradicator superman mary-marvel zoom miss-martian jessica-cruz
          simon-baz`,
      8: `parasite mera doctor-light red-tornado icon killer-frost impulse general-zod wonder-woman
          bizarro grail superboy-prime flash-jay-garrick supergirl power-girl superboy gorilla-grodd
          metamorpho naomi animal-man mirror-master the-thinker big-barda plastic-man blue-beetle
          rip-hunter cyborg ice saint-walker john-constantine poison-ivy static starfire deadman
          black-lightning livewire krypto booster-gold captain-cold stargirl terra ocean-master
          lex-luthor aquaman`,
      7: `new-super-man ray-palmer equinox fire mister-miracle brainiac-5 hardware beast-boy
          doctor-sivana vixen rocket cheetah clayface t-o-morrow donna-troy wonder-girl atom
          toyman-hiro-okamura mister-freeze mongul aqualad black-canary mister-terrific hawkman
          hawkgirl black-manta lobo steel nubia`,
      6: `katana azrael doomsday brainiac-2 metallo mad-hatter batman-beyond bumblebee scarecrow
          firefly`,
      5: `deathstroke ravager ted-kord signal vandal-savage ozymandias batman joker will-magnus
          red-hood arsenal green-arrow hush deadshot peacemaker cheshire man-bat professor-ivo
          captain-boomerang king-shark`,
      4: `batgirl talia-al-ghul spoiler robin red-robin jonah-hex solomon-grundy the-chief bane
          ras-al-ghul riddler batwoman nightwing huntress penguin killer-croc harley-quinn catwoman`,
      3: `lady-shiva cassandra-cain bronze-tiger the-question amanda-waller two-face rorschach
          black-mask`,
    },
    'Combat skill': {
      10: `cassandra-cain lady-shiva black-canary wonder-woman batman bronze-tiger deathstroke katana
          nightwing ras-al-ghul ares ozymandias big-barda nubia orion talia-al-ghul
          the-darkest-knight donna-troy cheshire`,
      9: `red-hood bane grail hawkman jonah-hex robin azrael ravager starfire batwoman hawkgirl
          huntress arsenal green-arrow red-robin mera deadshot batgirl general-zod vandal-savage
          aquaman black-manta mister-terrific peacemaker highfather black-adam ocean-master maxima
          mongul black-lightning darkseid wonder-girl michael-demiurgos mister-miracle catwoman
          lucifer-morningstar cheetah sinestro vixen the-question green-lantern`,
      8: `martian-manhunter lobo etrigan batman-beyond ted-kord rorschach signal superman power-girl
          captain-atom fire green-lantern-hal-jordan green-lantern-guy-gardner parallax
          flash-jay-garrick supergirl harley-quinn captain-boomerang atrocitus ion rip-hunter icon
          deadman spoiler zeus black-racer despero metamorpho doctor-fate white-lantern killer-croc
          steel zoom flash amazo spectre jessica-cruz simon-baz red-tornado superboy gorilla-grodd`,
      7: `reverse-flash flash-barry-allen hush eradicator alan-scott star-sapphire cyborg
          cyborg-superman bumblebee hardware ray-palmer nekron metallo joker eclipso zatanna
          beast-boy blue-beetle captain-cold two-face brainiac the-shade plastic-man animal-man
          aqualad stargirl mary-marvel lex-luthor shazam world-forger booster-gold doomsday
          new-super-man terra`,
      6: `phantom-stranger john-constantine impulse swamp-thing ice raven ganthet miss-martian
          firestorm doctor-light rocket static black-mask king-shark circe trigon anti-monitor
          monitor superboy-prime atom firefly amanda-waller hecate dream`,
      5: `scarecrow penguin brainiac-2 mirror-master krona clayface parasite brainiac-5
          mister-freeze riddler krypto solomon-grundy bizarro killer-frost enchantress perpetua
          larfleeze barbatos imperiex`,
      4: `poison-ivy equinox the-thinker naomi alexander-luthor-jr livewire will-magnus man-bat
          saint-walker metron`,
      3: `starro doctor-manhattan doctor-sivana mad-hatter mister-mxyzptlk professor-ivo t-o-morrow
          the-chief toyman-hiro-okamura`,
      2: `elaine-belloc death-of-the-endless`,
      1: `destiny`,
    },
    Intelligence: {
      10: `metron brainiac brainiac-5 doctor-manhattan lucifer-morningstar the-darkest-knight krona
          perpetua world-forger destiny ganthet darkseid monitor anti-monitor brainiac-2 ozymandias
          lex-luthor alexander-luthor-jr batman mister-terrific doctor-sivana ray-palmer dream
          doctor-fate professor-ivo t-o-morrow rip-hunter reverse-flash will-magnus
          death-of-the-endless`,
      9: `hecate the-chief circe the-thinker phantom-stranger ted-kord martian-manhunter
          toyman-hiro-okamura highfather michael-demiurgos zeus john-constantine vandal-savage atom
          superman gorilla-grodd mister-miracle hardware steel ras-al-ghul firestorm cyborg-superman
          hush cyborg flash-jay-garrick flash-barry-allen mad-hatter red-robin riddler batgirl
          mister-mxyzptlk spectre swamp-thing trigon ares eclipso nekron imperiex barbatos sinestro
          starro`,
      8: `doctor-light killer-frost poison-ivy mister-freeze eradicator general-zod bumblebee
          red-tornado icon bane the-shade amanda-waller scarecrow joker deathstroke talia-al-ghul
          despero elaine-belloc aquaman cheetah amazo parallax shazam mary-marvel atrocitus zatanna
          black-lightning static zoom robin etrigan wonder-woman hawkman nightwing alan-scott
          penguin green-lantern maxima harley-quinn captain-cold lobo mirror-master the-question
          black-manta two-face orion black-racer miss-martian mongul power-girl raven donna-troy
          ocean-master saint-walker mera star-sapphire captain-atom azrael white-lantern`,
      7: `grail cheshire jonah-hex batwoman spoiler red-hood supergirl signal nubia vixen lady-shiva
          bronze-tiger black-mask rorschach enchantress green-lantern-hal-jordan flash black-adam
          katana batman-beyond animal-man black-canary green-arrow catwoman ice simon-baz metamorpho
          rocket fire blue-beetle cassandra-cain jessica-cruz hawkgirl deadman huntress plastic-man
          larfleeze big-barda ion impulse deadshot green-lantern-guy-gardner superboy ravager
          arsenal firefly`,
      6: `aqualad booster-gold stargirl naomi starfire new-super-man beast-boy wonder-girl equinox
          terra clayface captain-boomerang livewire peacemaker`,
      5: `metallo superboy-prime parasite killer-croc`,
      4: `man-bat king-shark krypto`,
      3: `bizarro doomsday solomon-grundy`,
    },
    Agility: {
      10: `nightwing cheetah cassandra-cain wonder-woman catwoman flash lady-shiva mister-miracle
          impulse flash-barry-allen ozymandias harley-quinn plastic-man robin reverse-flash`,
      9: `deadman batgirl ravager cheshire vixen beast-boy red-robin donna-troy black-canary batman
          deathstroke ted-kord batman-beyond bronze-tiger mister-terrific nubia grail katana
          huntress red-hood batwoman flash-jay-garrick arsenal signal starfire supergirl wonder-girl
          bumblebee man-bat hawkgirl hawkman mera superman zoom white-lantern
          green-lantern-hal-jordan animal-man black-racer amazo superboy-prime`,
      8: `aquaman mary-marvel azrael big-barda martian-manhunter spoiler ras-al-ghul talia-al-ghul
          green-arrow black-adam superboy ray-palmer static blue-beetle stargirl aqualad
          lucifer-morningstar power-girl shazam krypto general-zod cyborg-superman orion sinestro
          miss-martian maxima green-lantern lobo icon parallax red-tornado eradicator firestorm
          atrocitus star-sapphire jessica-cruz green-lantern-guy-gardner simon-baz saint-walker ion
          rocket ares the-question ocean-master black-lightning etrigan mister-mxyzptlk`,
      7: `new-super-man rip-hunter michael-demiurgos captain-atom metamorpho the-darkest-knight
          deadshot bane terra alan-scott joker booster-gold fire ice raven doctor-fate atom
          peacemaker cyborg gorilla-grodd firefly rorschach black-manta doctor-light
          captain-boomerang larfleeze zatanna circe poison-ivy hardware barbatos despero doomsday`,
      6: `eclipso hush livewire jonah-hex killer-frost vandal-savage brainiac-5 king-shark
          killer-croc mongul naomi the-shade enchantress steel equinox mirror-master clayface
          ganthet spectre bizarro krona zeus elaine-belloc black-mask`,
      5: `darkseid trigon lex-luthor brainiac metallo highfather anti-monitor perpetua
          doctor-manhattan brainiac-2 world-forger monitor nekron death-of-the-endless hecate
          alexander-luthor-jr dream phantom-stranger metron toyman-hiro-okamura two-face
          captain-cold parasite scarecrow riddler john-constantine swamp-thing`,
      4: `solomon-grundy will-magnus mister-freeze t-o-morrow starro the-thinker mad-hatter penguin
          doctor-sivana amanda-waller`,
      3: `destiny imperiex`,
      2: `professor-ivo the-chief`,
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
