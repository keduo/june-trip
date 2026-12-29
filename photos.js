/* Real photos from Wikimedia Commons, cropped and resized. For each trip: 0 is the place, 1 to 3 are the things to see. */
const PHOTOS = {
  "algarve": [
    {"f": "algarve-0", "w": 1080, "name": "Praia da Marinha", "alt": "Golden cliffs and a small beach by turquoise water", "by": "Klugschnacker", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Praia_da_Marinha_(2012-09-27),_by_Klugschnacker_in_Wikipedia_(1).JPG"},
    {"f": "algarve-1", "w": 1200, "name": "Benagil sea caves", "alt": "Golden sea cave arch with boats inside", "by": "Joseolgon", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Benagil_Cave_(3).jpg"},
    {"f": "algarve-2", "w": 1200, "name": "Slide & Splash", "alt": "Water playground with small slides and palm trees", "by": "Joseolgon", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Slide_%26_Splash.jpg"},
    {"f": "algarve-3", "w": 1200, "name": "Alvor boardwalk", "alt": "Wooden boardwalk over the dunes", "by": "Notafly", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:BoardwalkAlvor_(17).JPG"},
  ],
  "curacao": [
    {"f": "curacao-0", "w": 1080, "name": "Willemstad waterfront", "alt": "Turquoise bay, floating bridge and painted houses", "by": "Celerik", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Willemstad_(Curacao).jpg"},
    {"f": "curacao-1", "w": 1080, "name": "Willemstad", "alt": "Row of brightly painted Dutch houses", "by": "Fraganda", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Handelskade_Willemstad_-_Curacao.jpg"},
    {"f": "curacao-2", "w": 864, "name": "Playa Grandi", "alt": "Sea turtle swimming over sand", "by": "-JvL-", "lic": "CC BY 2.0", "page": "https://www.flickr.com/photos/32051524@N08/50024046747"},
    {"f": "curacao-3", "w": 1155, "name": "Klein Knip", "alt": "Small white beach with very blue water", "by": "HdeK", "lic": "CC BY 3.0", "page": "https://commons.wikimedia.org/wiki/File:View_towards_Kleine_Knip.jpg"},
  ],
  "crete": [
    {"f": "crete-0", "w": 1200, "name": "Elafonissi bay", "alt": "Clear shallow sea with rocks", "by": "Seghene", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Elafonissi_bay.JPG"},
    {"f": "crete-1", "w": 1200, "name": "Chania old harbour", "alt": "Colourful houses along the old harbour", "by": "Pedro Szekely", "lic": "CC BY-SA 2.0", "page": "https://commons.wikimedia.org/wiki/File:Chania,_Crete_(49548445511).jpg"},
    {"f": "crete-2", "w": 1200, "name": "Elafonissi", "alt": "Pink-tinted sand beside calm water", "by": "Josep M. Gracia", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:ELA_-_Pink_sand_beach_at_Elafonisi,_Crete,_Greece,_2015.jpg"},
    {"f": "crete-3", "w": 1200, "name": "Lake Kournas", "alt": "Pedal boats at a wooden dock under a hill", "by": "Tanya Dedyukhina", "lic": "CC BY 3.0", "page": "https://commons.wikimedia.org/wiki/File:Lake_Kournas_-_panoramio.jpg"},
  ],
  "puglia": [
    {"f": "puglia-0", "w": 1200, "name": "Trulli in Alberobello", "alt": "White stone houses with pointed roofs and pink flowers", "by": "Maksimsokolov", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:A_view_in_Alberobello_03.jpg"},
    {"f": "puglia-1", "w": 1116, "name": "Alberobello", "alt": "Hundreds of pointed roofs in the old town", "by": "Holger Uwe Schmitt", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:%22Einfach_drollig_sind_die_Trulli%22._06.jpg"},
    {"f": "puglia-2", "w": 1200, "name": "Zoosafari Fasano", "alt": "Lioness resting on red ground", "by": "Michael Paraskevas", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Zoosafari_-_panoramio.jpg"},
    {"f": "puglia-3", "w": 1200, "name": "Polignano a Mare", "alt": "White town on a cliff above green water", "by": "Carlo Pelagalli", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Dall%27affaccio_su_Lama_Monachile_guardando_verso_il_Covo_dei_Saraceni_e_il_lungomare_Domenico_Modugno_-_panoramio.jpg"},
  ],
  "mexico": [
    {"f": "mexico-0", "w": 1200, "name": "Playa del Carmen", "alt": "White beach with palm trees and blue sea", "by": "Scott S Bateman", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Playa-del-carmen-beach.jpg"},
    {"f": "mexico-1", "w": 1200, "name": "Cenote Azul", "alt": "Clear natural pool with palms and rocks", "by": "Gen. BaTBaiLeyS", "lic": "CC BY 4.0", "page": "https://commons.wikimedia.org/wiki/File:Cenote_azul_mirror.jpg"},
    {"f": "mexico-2", "w": 1080, "name": "Akumal", "alt": "Sea turtle on the reef at Akumal", "by": "Serge Melki", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Akumal_Scuba_Diving_(4317781062).jpg"},
    {"f": "mexico-3", "w": 1200, "name": "Tulum ruins", "alt": "Maya temple on a cliff above a turquoise beach", "by": "Matthias Bethke", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:2006-07-28_castillo_de_tulum.jpg"},
  ],
  "sls": [
    {"f": "sls-0", "w": 1078, "name": "Isla Mujeres, across from the resort", "alt": "White beach and turquoise sea seen from above", "by": "dronepicr", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Playa_Norte,_Isla_Mujeres_(42695470885).jpg"},
    {"f": "sls-1", "w": 1080, "name": "Playa Norte", "alt": "Small wave on white sand and very clear shallow water", "by": "Rayttc", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Playa_Norte_Isla_Mujeres_2.jpg"},
    {"f": "sls-2", "w": 1200, "name": "Isla Mujeres by golf cart", "alt": "Row of golf carts to rent in front of a colourful building", "by": "Larry D. Moore", "lic": "CC BY 4.0", "page": "https://commons.wikimedia.org/wiki/File:Golf_Cart_Rental_Business_Isla_Mujeres_2022.jpg"},
    {"f": "sls-3", "w": 1200, "name": "El Meco", "alt": "Small Maya pyramid with stone stairs on green grass", "by": "Rodrigo Pérez González", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:The_Castle_at_El_Meco_2.jpg"},
  ],
  "mallorca": [
    {"f": "mallorca-0", "w": 1200, "name": "Playa de Muro", "alt": "Long pale beach and turquoise sea seen from above", "by": "YarosSyubayev", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Platja_de_Muro_Beach,_Mallorca.jpg"},
    {"f": "mallorca-1", "w": 1200, "name": "Caves of Drach", "alt": "Cave full of stalactites above a lit blue lake", "by": "Steffen Mokosch", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Martel_Lake_Coves_del_Drac_Porto_Cristo_Mallorca.jpg"},
    {"f": "mallorca-2", "w": 1182, "name": "Sóller tram", "alt": "Orange wooden tram beside palm trees and a beach", "by": "Marc Ryckaert (MJJR)", "lic": "CC BY 3.0", "page": "https://commons.wikimedia.org/wiki/File:Tranvia_de_Soller_R04.jpg"},
    {"f": "mallorca-3", "w": 1200, "name": "Alcúdia old town", "alt": "Families at café tables under parasols on a stone square", "by": "Sergiy Galyonkin from Raleigh, USA", "lic": "CC BY-SA 2.0", "page": "https://commons.wikimedia.org/wiki/File:Alcudia,_the_old_town_(35812214521).jpg"},
  ],
  "bali": [
    {"f": "bali-0", "w": 1200, "name": "Sanur beach", "alt": "Outrigger boats on calm water at sunrise", "by": "Danangtrihartanto", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Morning_in_Sanur_Beach,_Bali.jpg"},
    {"f": "bali-1", "w": 1134, "name": "Bali Safari", "alt": "Colourful carousel under palm trees", "by": "William Cho", "lic": "CC BY-SA 2.0", "page": "https://commons.wikimedia.org/wiki/File:Bali_Safari_%26_Marine_Park_(2689718786).jpg"},
    {"f": "bali-2", "w": 1200, "name": "Tegallalang rice terraces", "alt": "Green rice terraces dotted with palm trees", "by": "Vyacheslav Argenberg", "lic": "CC BY 4.0", "page": "https://commons.wikimedia.org/wiki/File:Rice_terraces,_Bali.jpg"},
    {"f": "bali-3", "w": 1200, "name": "Bali Bird Park", "alt": "Pelicans fishing in a dark pond", "by": "Christophe95", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Pelicans_at_Bali_Bird_Park.jpg"},
  ],
  "kefalonia": [
    {"f": "kefalonia-0", "w": 1200, "name": "Myrtos beach", "alt": "Long white beach and bright blue bay below green cliffs", "by": "Tony Hisgett", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Myrtos_Beach_5_(9344634826).jpg"},
    {"f": "kefalonia-1", "w": 1200, "name": "Melissani cave", "alt": "Small boat on a turquoise lake inside a cave", "by": "Matt Sims", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Melissani_Cave,_Kefalonia_1.jpg"},
    {"f": "kefalonia-2", "w": 1200, "name": "Antisamos beach", "alt": "Deep blue bay with sailboats under a green hill", "by": "Sztudva Gyöngyi", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Antisamos_-_panoramio_(1).jpg"},
    {"f": "kefalonia-3", "w": 1200, "name": "Myrtos viewpoint", "alt": "Turquoise bay seen from the cliff road", "by": "Matt Sims", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Myrtos_Beach,_Kefalonia.jpg"},
  ],
  "agadir": [
    {"f": "agadir-0", "w": 1200, "name": "Agadir beach", "alt": "Wide golden beach with a hill at the end of the bay", "by": "Abderrahman Ait Ali", "lic": "CC BY-SA 2.0", "page": "https://commons.wikimedia.org/wiki/File:Agadir_beach.jpeg"},
    {"f": "agadir-1", "w": 1197, "name": "Crocoparc", "alt": "Young crocodiles resting on red sand", "by": "Veronik80000", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Crocoparc-Agadir-crocodiles-min.JPG"},
    {"f": "agadir-2", "w": 1200, "name": "Taghazout", "alt": "Blue fishing boats on a village beach", "by": "Heather Cowper from Bristol, UK", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Fishing_Boats_in_Taghazout_(8628238001).jpg"},
    {"f": "agadir-3", "w": 1200, "name": "Agadir Oufella", "alt": "The whole bay seen from the old hilltop fort", "by": "Abdeaitali", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Beach_of_Agadir_from_Kasbah_of_Agadir_Oufella.jpg"},
  ],
  "hammamet": [
    {"f": "hammamet-0", "w": 1200, "name": "Hammamet beach", "alt": "Colourful fishing boats by a turquoise bay", "by": "Habib M'henni", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Plage_de_Hammamet,_septembre_2013.jpg"},
    {"f": "hammamet-1", "w": 1200, "name": "Friguia Park", "alt": "Yellow towers with painted animals at the zoo gate", "by": "Wakowlk", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:%D0%97%D0%BE%D0%BE%D0%BF%D0%B0%D1%80%D0%BA_Friguia.JPG"},
    {"f": "hammamet-2", "w": 1200, "name": "Hammamet kasbah", "alt": "Fort walls and white houses beside the sea", "by": "Marc Ryckaert (MJJR)", "lic": "CC BY 3.0", "page": "https://commons.wikimedia.org/wiki/File:Hammamet_Kasba_R03.jpg"},
    {"f": "hammamet-3", "w": 1200, "name": "Sidi Bou Said", "alt": "Blue terraces high above the sea", "by": "سليم ابراهمي", "lic": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Sidi_Bousaid_2023.jpg"},
  ],
  "prague": [
    {"f": "prague-0", "w": 1200, "name": "Prague", "alt": "Prague Castle above red rooftops, seen from the air", "by": "Tim Adams", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Bird_mode_Prague_Castle.jpg"},
    {"f": "prague-1", "w": 1200, "name": "Prague Zoo", "alt": "Baby elephant beside its mother", "by": "A.Savin", "lic": "FAL", "page": "https://commons.wikimedia.org/wiki/File:Prague_07-2016_Zoo_img04_Elephas_maximus.jpg"},
    {"f": "prague-2", "w": 1200, "name": "Petřín hill", "alt": "Little castle that holds the mirror maze", "by": "MedaBleda, Prague City Tourism", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Bludi%C5%A1t%C4%9B.jpg"},
    {"f": "prague-3", "w": 966, "name": "Old Town Square", "alt": "Colourful old houses around a big square", "by": "Jakub Hałun", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:20190816_Rynek_Staromiejski_w_Pradze_1143_5231.jpg"},
  ],
  "provence": [
    {"f": "provence-0", "w": 1023, "name": "La Ciotat old port", "alt": "Wooden fishing boat in front of colourful houses", "by": "Kartiste", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:La_Ciotat_(13).jpg"},
    {"f": "provence-1", "w": 1200, "name": "The Calanques", "alt": "Kayak on turquoise water between pine-covered cliffs", "by": "Michal Osmenda from Brussels, Belgium", "lic": "CC BY-SA 2.0", "page": "https://commons.wikimedia.org/wiki/File:Calanque_near_Cassis,_Provence,_France_(6052994386).jpg"},
    {"f": "provence-2", "w": 1200, "name": "Cassis", "alt": "Busy small beach on a calm blue bay", "by": "Chabe01", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Anse_Grande_Mer_Cassis_6.jpg"},
    {"f": "provence-3", "w": 1200, "name": "Île Verte", "alt": "Small green island just off the coast", "by": "Thérèse Gaigé", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Le_parc_du_Mugel_(La_Ciotat,_13)_-_21.jpg"},
  ],
  "split": [
    {"f": "split-0", "w": 897, "name": "Valladolid", "alt": "Old convent in Valladolid under a blue sky", "by": "Michael McCullough", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Monastery_of_San_Bernardino_de_Siena,_Valladolid,_Mexico.jpg"},
    {"f": "split-1", "w": 1200, "name": "Cenote Zací", "alt": "Swimmers in a deep round pool with hanging plants", "by": "Álvaro de la Paz Franco", "lic": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Cenote_Zaci_11.jpg"},
    {"f": "split-2", "w": 1200, "name": "Ek Balam", "alt": "Maya pyramid with thatched roofs", "by": "Carlos Delgado", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Ek%27_balam_-_09.jpg"},
    {"f": "split-3", "w": 1200, "name": "Río Lagartos", "alt": "Pink flamingos wading in a lagoon", "by": "Adam Baker", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Phoenicopterus_ruber_R%C3%ADo_Lagartos_1.jpg"},
  ],
  "samui": [
    {"f": "samui-0", "w": 1200, "name": "Chaweng Noi beach", "alt": "Beach with smooth rocks and a green hill", "by": "Roma Neus", "lic": "CC BY 3.0", "page": "https://commons.wikimedia.org/wiki/File:Chaweng-Noi_Samui_2013_may_-_panoramio_(7).jpg"},
    {"f": "samui-1", "w": 1200, "name": "Elephants on Koh Samui", "alt": "Elephant under a wooden roof", "by": "Traged", "lic": "CC BY 3.0", "page": "https://commons.wikimedia.org/wiki/File:Elephants_on_a_farm_of_Ko_Samui_-_panoramio.jpg"},
    {"f": "samui-2", "w": 1200, "name": "Ang Thong islands", "alt": "Green islands in a calm blue sea", "by": "Vyacheslav Argenberg", "lic": "CC BY 4.0", "page": "https://commons.wikimedia.org/wiki/File:Mu_Ko_Ang_Thong,_Islands_in_the_sea_3,_Thailand.jpg"},
    {"f": "samui-3", "w": 1200, "name": "Fisherman’s Village pier", "alt": "Wooden pier with boats on green water", "by": "Ruta Badina", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Pier_in_Bophut_village_in_Ko_Samui.jpg"},
  ],
  "martinique": [
    {"f": "martinique-0", "w": 1200, "name": "Les Anses-d’Arlet", "alt": "Wooden pier leading to a village church and green hills", "by": "AronMSzabo", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Les_Anses-d%27Arlet,_Martinique.jpg"},
    {"f": "martinique-1", "w": 1200, "name": "Grande Anse d’Arlet", "alt": "Swimmers in a calm bay with sailboats", "by": "www.sklepik-maja.com", "lic": "CC BY 3.0", "page": "https://commons.wikimedia.org/wiki/File:Grand_Anse_martinique_-_panoramio.jpg"},
    {"f": "martinique-2", "w": 1200, "name": "Jardin de Balata", "alt": "Tropical garden with bright red and purple flowers", "by": "GraphicosJ-C G", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Balata.JPG"},
    {"f": "martinique-3", "w": 960, "name": "Anse Dufour", "alt": "Small cove with sand, boats and palm leaves", "by": "Patrice78500", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Plage_de_Anse_Dufour.jpg"},
  ],
  "guadeloupe": [
    {"f": "guadeloupe-0", "w": 1200, "name": "Sainte-Anne lagoon", "alt": "Turquoise lagoon and a line of palm trees", "by": "KoS", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Plage_Sainte_Anne.JPG"},
    {"f": "guadeloupe-1", "w": 1200, "name": "Zoo de Guadeloupe", "alt": "Rainbow parrot on a branch", "by": "Gligli44", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Parc_des_Mamelles.jpg"},
    {"f": "guadeloupe-2", "w": 864, "name": "Aquarium de la Guadeloupe", "alt": "Shark tank at the aquarium", "by": "Grook Da Oger", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Bassin_aux_requins_-_Aquarium_de_Guadeloupe.jpg"},
    {"f": "guadeloupe-3", "w": 1200, "name": "Îlet du Gosier", "alt": "Tiny green island in a turquoise sea", "by": "LPLT", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:%C3%8Elet_du_Gosier_2.JPG"},
  ],
  "costa": [
    {"f": "costa-0", "w": 954, "name": "Cambrils beach", "alt": "Long sandy beach and blue sea", "by": "Mika Auramo", "lic": "CC BY 3.0", "page": "https://commons.wikimedia.org/wiki/File:Cambrils,_Tarragona,_Spain_-_panoramio_(1).jpg"},
    {"f": "costa-1", "w": 1077, "name": "PortAventura", "alt": "Colourful gate of the Sesame Street area", "by": "Artistosteles", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Entrada_de_S%C3%A9samo_Aventura.jpg"},
    {"f": "costa-2", "w": 1200, "name": "Roman amphitheatre, Tarragona", "alt": "Roman arena with the sea behind it", "by": "ほっきー", "lic": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Amfiteatre_rom%C3%A0_de_Tarragona_2026.jpg"},
    {"f": "costa-3", "w": 1200, "name": "Park Güell, Barcelona", "alt": "Mosaic dragon on the park stairs", "by": "Isiwal", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Barcelona_Parc_G%C3%BCell_el_drac.jpg"},
  ],
  "custom": [
    {"f": "custom-0", "w": 1200, "name": "Your own trip", "alt": "Two old suitcases, green and red", "by": "Martin Fisch", "lic": "CC BY-SA 2.0", "page": "https://commons.wikimedia.org/wiki/File:Adaka.jpg"},
  ],
};
