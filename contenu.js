// Textes des projets, compétences et parcours, en français puis en anglais.
const P=[
{
"id": "observatoire-foncier",
"img": ["observatoire-1","observatoire-1","Mutations par type de bien. Capture de l’application, noms des communes masqués.","Transactions by property type. Application screenshot, municipality names masked.",1434,945],
"img2": ["observatoire-2","observatoire-2","Évolution des valeurs foncières depuis 2010. Capture de l’application, noms des communes masqués.","Property values since 2010. Application screenshot, municipality names masked.",1431,941],
"img3": ["observatoire-fr","observatoire-en","Des sources foncières à l’application SIG.","From property data sources to the GIS application.",1520,2260],
"client": ["Paris La Défense", "Paris La Défense"],
"role": ["Consultant SIG senior et référent technique, OMÉA", "Senior GIS consultant and technical lead, OMÉA"],
"categories": [
"web",
"data"
],
"year": "2025",
"tools": [
"ArcGIS Experience Builder",
"Web Map",
"MAJIC",
"DV3F",
"BDNB"
],
"fr": [
"Mise en place de l’observatoire foncier",
"Paris La Défense",
"Application livrée",
"Consulter une parcelle, ses bâtiments et l’historique de ses transactions sur une même carte.",
"Comment retrouver les informations sur une copropriété quand le cadastre, les lots, les bâtiments et les ventes sont décrits dans des fichiers distincts ?",
"J’ai rapproché les données cadastrales, les fichiers fonciers et les mutations immobilières sur quatre communes de l’ouest parisien. J’ai construit les relations entre parcelles, bâtiments et lots, puis préparé des indicateurs de consultation.",
"Une carte web et une application ArcGIS Experience Builder pour le pôle géomètre. L’équipe peut passer de la vue du quartier à la fiche d’une parcelle et consulter les informations foncières associées."
],
"en": [
"Setting up the land and property observatory",
"Paris La Défense",
"Delivered application",
"Explore a plot, its buildings and past transactions on a single map.",
"How can a surveyor study a condominium when plots, units, buildings and sales are recorded in separate datasets?",
"I linked cadastral records, property files and land transactions across four municipalities west of Paris. I modelled the relationships between plots, buildings and units and prepared indicators for the map.",
"A web map and an ArcGIS Experience Builder application. Surveyors can move from a neighbourhood view to the property records for a single plot."
]
},
{
"id": "e-cadastre",
"role": ["Géomaticien et topographe", "GIS and surveying technician"],
"categories": [
"topo"
],
"year": "2017",
"tools": [
"Google Sheets",
"GNSS",
"Suivi terrain / Fieldwork"
],
"fr": [
"e-Cadastre en Côte d’Ivoire",
"Côte d’Ivoire",
"Cabinet de géomètre-expert",
"Suivre la matérialisation des bornes et préparer les enquêtes cadastrales dans neuf localités.",
"Les équipes réparties entre neuf localités devaient partager l’avancement des travaux et pouvoir identifier chaque borne sans ambiguïté.",
"En cabinet de géomètre-expert, j’ai créé un tableau commun de suivi des bornes et précisé les consignes de terrain. Avant implantation, les équipes vérifiaient que deux bornes à viser étaient bien visibles l’une depuis l’autre. Une vue rapprochée et une vue d’ensemble documentaient chaque point.",
"Le tableau centralisait les observations au fur et à mesure des saisies. Il servait à préparer le rapport d’avancement et à repérer les informations à compléter pendant la campagne."
],
"en": [
"Digital cadastre in Côte d’Ivoire",
"Côte d’Ivoire",
"Licensed land surveying practice",
"Track survey markers and prepare cadastral fieldwork across nine towns.",
"Teams in nine towns needed to share their progress and identify each survey marker unambiguously.",
"Working for a licensed land surveying practice, I built a shared register and documented field procedures. Teams checked the line of sight between markers before setting them out. A close-up and a wider photograph documented each position.",
"The register consolidated field observations as teams submitted them. It supported progress reporting and highlighted missing information during the survey."
]
},
{
"id": "ztn-reseaux",
"client": ["Idex Énergies, Boulogne-Billancourt", "Idex Énergies, Boulogne-Billancourt"],
"role": ["Consultant SIG senior et référent technique, OMÉA", "Senior GIS consultant and technical lead, OMÉA"],
"categories": [
"data",
"net",
"topo"
],
"year": "2025",
"tools": [
"ArcGIS Pro",
"Python",
"ArcPy",
"LiDAR HD",
"RGE ALTI"
],
"fr": [
"Calcul topographique d’altitude ZTN Réseaux · Altimétrie LiDAR",
"Boulogne-Billancourt, France",
"Extension SIG, à l’échelle de la France",
"Calculer automatiquement l’altitude du terrain le long des réseaux enterrés.",
"Pour établir un profil, il faut connaître l’altitude du terrain naturel à intervalles réguliers. Relever chaque valeur à la main devient fastidieux sur un linéaire important.",
"J’ai développé une extension ArcGIS Pro qui génère des points le long des tronçons et leur attribue une altitude à partir d’un modèle numérique de terrain ou de données LiDAR. Le traitement peut s’exécuter par lots.",
"Une couche unique réunit l’identifiant du réseau, les coordonnées de chaque point et l’altitude du terrain. La profondeur de la conduite reste une mesure distincte."
],
"en": [
"Topographic elevation calculation ZTN Réseaux · LiDAR altimetry",
"Boulogne-Billancourt, France",
"GIS extension, covering all of France",
"Sample ground elevations automatically along underground utility routes.",
"Elevation profiles need regular ground measurements. Manually reading each value becomes impractical on long routes.",
"I built an ArcGIS Pro extension to generate points along line segments and sample heights from a digital terrain model or LiDAR dataset. The tool supports batch processing.",
"One layer contains the network ID, point coordinates and ground elevation. Pipe depth is a separate measurement."
]
},
{
"id": "terrains-solaires",
"client": ["Agence de gestion de l’immobilier de l’État français (AGILE)", "French State property management agency (AGILE)"],
"role": ["Ingénieur géomaticien et topographe, AGILE", "Geomatics and surveying engineer, AGILE"],
"categories": [
"energy",
"web"
],
"year": "2023",
"tools": [
"ArcGIS Pro",
"QGIS",
"PostGIS",
"FME",
"Python",
"ModelBuilder"
],
"fr": [
"Du foncier public au solaire",
"Paris, France",
"Étude et application",
"Repérer les terrains vacants de l’État qui se prêtent à une centrale photovoltaïque au sol.",
"Parmi les terrains publics disponibles, lesquels justifient une étude photovoltaïque plus détaillée ?",
"J’ai restauré les fichiers fonciers du Cerema dans PostGIS et croisé les parcelles avec les contraintes d’urbanisme, l’environnement et les infrastructures. J’ai automatisé les traitements pour comparer les sites selon les mêmes critères.",
"Une sélection hiérarchisée des terrains et une plateforme cartographique pour les consulter. Les équipes disposent d’un premier tri avant de lancer les études de faisabilité."
],
"en": [
"Public land for solar power",
"Paris, France",
"Study and application",
"Identify vacant state-owned land for ground-mounted solar farms.",
"Which public plots should be shortlisted for a more detailed photovoltaic assessment?",
"I restored Cerema land records in PostGIS, overlaid planning, environmental and infrastructure constraints and automated the workflow so every site could be assessed consistently.",
"A ranked shortlist and a web map for reviewing the selected sites before commissioning feasibility studies."
]
},
{
"id": "migration-geodatabase",
"img": ["migration-fr", "migration-en", "Schéma de la migration.", "Migration diagram.", 1920, 856],
"client": ["Niort Agglo", "Niort Agglo"],
"role": ["Consultant SIG senior et référent technique, OMÉA", "Senior GIS consultant and technical lead, OMÉA"],
"categories": [
"data"
],
"year": "2026",
"tools": [
"Oracle Spatial",
"PostgreSQL",
"PostGIS",
"ArcGIS Enterprise",
"SQL"
],
"fr": [
"Migration d’une géodatabase SIG",
"Niort Agglo, France",
"Migration et audit",
"Passer d’Oracle à PostgreSQL/PostGIS en préservant les relations, les droits et le versionnement.",
"Niort Agglo souhaitait transférer sa géodatabase d’entreprise tout en conservant les règles de gestion utilisées par les équipes SIG.",
"J’ai recensé les dépendances, organisé la copie en trois vagues et comparé les objets source et cible après chaque transfert. Les contrôles portaient notamment sur les domaines, les relations, le versionnement et les droits.",
"Un rapport de migration, des scripts et un dossier d’exploitation documentent les vérifications et les écarts. L’équipe de Niort Agglo a piloté la bascule des applications et assure le suivi des anomalies."
],
"en": [
"Enterprise geodatabase migration",
"Niort Agglo, France",
"Migration and audit",
"Migrate from Oracle to PostgreSQL/PostGIS while preserving relationships, permissions and versioning.",
"Niort Agglo needed to move its enterprise geodatabase and retain the data rules used by its GIS teams.",
"I inventoried dependencies, organised three migration waves and compared source and target objects after every transfer. I checked domains, relationships, versioning and privileges.",
"The migration report, scripts and operations guide document checks and discrepancies. The Niort Agglo team managed the application cutover and handles remaining issues."
]
},
{
"id": "potentiel-communes",
"img": ["etude-communale", "etude-communale", "Étude communale. Capture de l’application, éléments confidentiels masqués.", "Municipal study. Application screenshot, confidential items masked.", 1910, 865],
"client": ["Idex Énergies, Boulogne-Billancourt", "Idex Énergies, Boulogne-Billancourt"],
"role": ["Consultant SIG senior et référent technique, OMÉA", "Senior GIS consultant and technical lead, OMÉA"],
"categories": [
"energy",
"web",
"data"
],
"year": "2026",
"tools": [
"Leaflet",
"JavaScript",
"ArcPy",
"FME",
"ArcGIS Enterprise",
"Chart.js"
],
"fr": [
"Potentiel énergétique des communes",
"Boulogne-Billancourt, France",
"Application déployée",
"Comparer les communes d’une région selon leurs consommations, leurs bâtiments et leurs réseaux.",
"Les équipes de prospection avaient besoin d’examiner l’énergie, le bâti, la population et les activités industrielles à la même échelle.",
"J’ai harmonisé les sources et agrégé les indicateurs par commune. J’ai développé un tableau de bord cartographique et une boîte à outils ArcGIS Pro pour en générer les déclinaisons régionales.",
"Une application déployée dans ArcGIS Enterprise avec recherche de communes, cartes de densité, tableaux, graphiques et export PDF. Chaque région ne charge que les données utiles à sa consultation."
],
"en": [
"Municipal energy potential",
"Boulogne-Billancourt, France",
"Deployed application",
"Compare local energy use, building stock and utility networks within each region.",
"The prospecting team needed a common scale for energy, buildings, population and industrial activity.",
"I harmonised the sources, aggregated indicators by municipality and built a web dashboard with an ArcGIS Pro toolbox for generating regional editions.",
"The application runs in ArcGIS Enterprise. It combines place search, heatmaps, charts, tables and PDF export. Each region loads only the records it needs."
]
},
{
"id": "toitures",
"role": ["Consultant SIG senior et référent technique, OMÉA", "Senior GIS consultant and technical lead, OMÉA"],
"categories": [
"data",
"energy"
],
"year": "",
"tools": [
"PyTorch",
"Python",
"Imagerie aérienne / Aerial imagery"
],
"fr": [
"Détection des toitures en bac acier",
"France",
"Modèle de détection",
"Identifier les couvertures métalliques sur des photographies aériennes par apprentissage profond.",
"Comment cibler les bâtiments susceptibles de posséder une toiture en bac acier sans examiner toutes les photographies une à une ?",
"J’ai développé un modèle de détection sous PyTorch à partir d’images aériennes. Le travail porte sur la reconnaissance de ce type de couverture au milieu d’autres matériaux et formes de toitures.",
"Le modèle produit une première sélection pour l’analyse cartographique. Une vérification visuelle reste nécessaire pour confirmer le matériau sur les bâtiments retenus."
],
"en": [
"Steel roof detection",
"France",
"Detection model",
"Identify sheet-metal roofs in aerial imagery using deep learning.",
"How can analysts find likely steel roofs without inspecting every aerial image individually?",
"I developed a PyTorch model using aerial photographs. The task was to distinguish profiled steel roofs from other materials and roof forms.",
"The model produces candidates for mapping. An analyst still needs to confirm the material on the selected buildings."
]
},
{
"id": "bondoukou",
"client": ["CGE SOLAM", "CGE SOLAM"],
"role": ["Géomaticien et topographe, CGE SOLAM", "GIS and surveying technician, CGE SOLAM"],
"categories": [
"web",
"data",
"topo"
],
"year": "2017",
"tools": [
"QGIS",
"PyQGIS",
"Python",
"Overpass",
"OpenStreetMap"
],
"fr": [
"Adressage communal de Bondoukou",
"Bondoukou, Côte d’Ivoire",
"Adressage",
"Regrouper les tronçons d’une même rue avant de lui attribuer un nom et un identifiant.",
"Une rue peut apparaître comme plusieurs segments dans OpenStreetMap. Les traiter comme des voies indépendantes aurait rendu la numérotation incohérente.",
"Pour CGE SOLAM, j’ai préparé une extraction des voies, bâtiments, adresses et équipements avec Overpass. J’ai défini les règles de regroupement des tronçons et d’attribution des noms à partir d’une liste contrôlée dans QGIS.",
"Un script d’extraction des données et des règles d’adressage qui donnent un seul nom et un seul identifiant à chaque rue."
],
"en": [
"Street addressing in Bondoukou",
"Bondoukou, Côte d’Ivoire",
"Street addressing",
"Group road segments into streets before assigning names and stable identifiers.",
"A street may consist of several OpenStreetMap segments. Treating every segment as a separate street would have disrupted numbering.",
"For CGE SOLAM, I prepared an Overpass extraction of roads, buildings, addresses and facilities. I specified how to group segments and assign names from a controlled list in QGIS.",
"A data extraction script and addressing rules that give each street a single name and a single identifier."
]
},
{
"id": "plateforme-fonciere",
"categories": [
"web",
"topo"
],
"year": "2017",
"tools": [
"Web SIG / Web GIS",
"GeoJSON",
"Shapefile",
"KML",
"DXF"
],
"fr": [
"Plateforme de dossiers fonciers",
"Côte d’Ivoire",
"Application web",
"Passer d’un plan de lotissement à la carte des lots et à leurs dossiers techniques.",
"Les géomètres travaillent avec plusieurs formats de plans. Pour préparer les dossiers, il faut retrouver rapidement chaque lot et ses caractéristiques.",
"J’ai travaillé sur l’import de fichiers cartographiques et DAO et sur la liaison entre les objets de la carte, les indicateurs et les fiches de lots. Le périmètre visible sert à actualiser les indicateurs.",
"La plateforme réunit la consultation cartographique, les calculs par lot et la préparation de dossiers techniques dans une même interface."
],
"en": [
"Land survey case files",
"Côte d’Ivoire",
"Web application",
"Turn a subdivision plan into a map and individual technical files for each lot.",
"Surveyors receive plans in several formats. Preparing technical files requires quick access to each lot and its attributes.",
"I worked on importing GIS and CAD files and linking mapped features to indicators and lot records. Indicators update with the visible map extent.",
"The platform combines map exploration, per-lot calculations and technical file preparation in one interface."
]
},
{
"id": "valenciennes",
"img": ["bureaux-de-vote", "bureaux-de-vote", "Recherche d’une adresse. Capture de l’application, adresses masquées.", "Address search. Application screenshot, addresses masked.", 880, 1660],
"client": ["Ville de Valenciennes", "City of Valenciennes"],
"categories": [
"web",
"data"
],
"year": "2025",
"tools": [
"Python",
"pandas",
"GeoPy",
"JSON",
"Web SIG / Web GIS"
],
"fr": [
"Système d’information géographique des bureaux de vote",
"Valenciennes, France",
"Application cartographique",
"Relier une adresse au bon bureau de vote, puis afficher la destination sur la carte.",
"Un habitant saisit son adresse pour connaître le lieu où il doit se rendre. La carte doit donc afficher le bureau attribué à cette adresse.",
"Pour la ville de Valenciennes, j’ai géocodé les adresses et contrôlé les correspondances rue par rue sur 27 bureaux. J’ai signalé les voies absentes, les variantes de noms et les affectations ambiguës.",
"Une application de recherche cartographique et un relevé des incohérences à vérifier avec la ville avant la mise à jour des adresses."
],
"en": [
"Polling station geographic information system",
"Valenciennes, France",
"Mapping application",
"Match a home address to the correct polling station and map the destination.",
"Residents enter their home address to find where to vote. The map needs to show their assigned polling station.",
"For the city of Valenciennes, I geocoded addresses and checked street assignments across 27 polling stations. I flagged missing roads, alternative street names and ambiguous assignments.",
"A map search application and a record of discrepancies for the city to review before updating the address register."
]
},
{
"id": "clonage",
"categories": [
"data",
"web"
],
"year": "2025",
"tools": [
"ArcGIS Enterprise",
"Python",
"JSON",
"ArcGIS Pro"
],
"fr": [
"Smart Clone pour ArcGIS Enterprise",
"France",
"Automatisation",
"Transférer un dossier d’applications cartographiques entre deux portails ArcGIS.",
"Copier une application web ne suffit pas lorsque ses cartes et ses services dépendent d’autres éléments du portail.",
"J’ai développé un script de clonage qui recense les dépendances, rapproche les identifiants source et cible et adapte les références selon les capacités du portail de destination.",
"Des applications et fichiers copiés, ainsi qu’un rapport qui aide à distinguer les services effectivement dupliqués de ceux qui restent référencés."
],
"en": [
"Smart Clone for ArcGIS Enterprise",
"France",
"Automation",
"Transfer a folder of mapping applications between ArcGIS portals.",
"A web application depends on maps and services stored as separate portal items. Copying it alone leaves those links unresolved.",
"I developed a cloning script that inventories dependencies, maps source IDs to target IDs and adjusts references to match the destination portal’s capabilities.",
"Copied applications and files, plus a report to distinguish duplicated services from references to existing services."
]
},
{
"id": "extraction-parcelles",
"role": ["Consultant SIG senior et référent technique, OMÉA", "Senior GIS consultant and technical lead, OMÉA"],
"categories": [
"data",
"topo",
"energy"
],
"year": "2025",
"tools": [
"ArcGIS Pro",
"ArcPy",
"Python"
],
"fr": [
"Extraction des parcelles",
"France",
"Outils SIG",
"Extraire les parcelles d’un secteur et distinguer le foncier public du foncier privé.",
"Chaque étude de site commençait par les mêmes manipulations de sélection et de qualification cadastrale.",
"J’ai développé deux outils ArcGIS Pro. Le premier extrait les parcelles de l’emprise choisie. Le second distingue les propriétés publiques et privées à partir des informations disponibles.",
"Une boîte à outils réutilisable et une vidéo de prise en main pour rendre les équipes autonomes sur de nouvelles zones d’étude."
],
"en": [
"Parcel extraction",
"France",
"GIS tools",
"Extract plots within a study area and distinguish public from private ownership.",
"Site assessments began with the same manual selection and classification steps.",
"I developed two ArcGIS Pro tools. One extracts parcels for a chosen area and the other classifies public and private land based on available ownership information.",
"A reusable toolbox and a walkthrough video help the team apply the workflow to new areas."
]
},
{
"id": "zones-implantation",
"img": ["zones-implantation-fr", "zones-implantation-en", "Déroulé du traitement, de 338 zones de départ à 2 zones retenues.", "Processing steps, from 338 initial zones to 2 selected.", 1920, 1146],
"client": ["Tenergie", "Tenergie"],
"categories": [
"energy",
"data"
],
"year": "2026",
"tools": [
"FME",
"PostGIS",
"SQL"
],
"fr": [
"Données foncières pour les zones d’implantation",
"Fuveau, France",
"Traitement automatisé",
"Traiter les données foncières pour repérer les zones où un projet d’énergie peut s’implanter.",
"Quels terrains respectent le cahier des charges : pente, enjeux environnementaux, surface minimale et distance au réseau électrique ?",
"Pour Tenergie, producteur d’énergies renouvelables installé à Fuveau, j’ai construit quatre traitements enchaînés par un lanceur, du calcul des pentes au format de livraison attendu.",
"Une chaîne de traitement que l’équipe peut relancer, accompagnée d’un mode d’emploi."
],
"en": [
"Land data for energy site selection",
"Fuveau, France",
"Automated processing",
"Process land data to find areas where an energy project can be built.",
"Which plots meet the specification: slope, environmental constraints, minimum area and distance to the power grid?",
"For Tenergie, a renewable energy producer based in Fuveau, I built four processing steps chained by a launcher, from slope calculation to the required delivery format.",
"A processing chain the team can run again, with a user guide."
]
},
{
"id": "eau",
"client": ["Niort Agglo", "Niort Agglo"],
"role": ["Consultant SIG senior et référent technique, OMÉA", "Senior GIS consultant and technical lead, OMÉA"],
"categories": [
"net",
"data"
],
"year": "2026",
"tools": [
"ArcGIS Utility Network",
"ArcGIS Enterprise",
"Oracle",
"PostGIS"
],
"fr": [
"ArcGIS Utility Network : réseau d’eau potable",
"Niort Agglo, France",
"Étude pilote",
"Évaluer la migration des données d’un réseau d’eau dans ArcGIS Utility Network.",
"Une migration de base de données doit préserver les relations entre équipements et tronçons d’un réseau d’eau.",
"Pour Niort Agglo, j’ai étudié le modèle du réseau, ses dépendances et ses contraintes de versionnement. J’ai participé aux essais de migration sur un périmètre pilote.",
"Des points de contrôle pour la reprise du réseau et la vérification des relations. Cette étude pilote s’inscrit dans le chantier de migration de la géodatabase."
],
"en": [
"ArcGIS Utility Network: drinking water network",
"Niort Agglo, France",
"Pilot study",
"Assess an ArcGIS Utility Network migration for drinking water assets.",
"A database migration must preserve relationships between network segments and equipment.",
"For Niort Agglo, I reviewed the model, dependencies and versioning requirements and took part in a pilot migration.",
"The pilot identified checks for migrating assets and validating relationships within the wider geodatabase migration."
]
},
{
"id": "calepinage",
"categories": [
"energy"
],
"year": "",
"tools": [
"SIG / GIS",
"Données parcellaires / Parcel data"
],
"fr": [
"Calepinage photovoltaïque",
"France",
"Application métier",
"Étudier la disposition des panneaux solaires dans l’emprise d’un site.",
"Une fois le site repéré, quelle partie du terrain permet d’envisager une implantation ?",
"J’ai développé des outils SIG reliant l’analyse de la parcelle au dessin d’une première disposition des panneaux. La géométrie du site guide l’étude de la surface utilisable.",
"L’application fournit un support cartographique pour discuter de l’implantation en phase d’étude, avant le dimensionnement technique."
],
"en": [
"Photovoltaic layouts",
"France",
"Planning application",
"Explore panel layouts within a candidate site boundary.",
"Once a site is shortlisted, which part of it can accommodate solar panels?",
"I developed GIS tools connecting plot analysis to preliminary solar layouts. Site geometry informs the assessment of usable space.",
"The application supports early layout discussions before detailed engineering design."
]
},
{
"id": "geomarketing",
"categories": [
"web",
"data"
],
"year": "",
"tools": [
"Analyse spatiale / Spatial analysis",
"Cartographie / Mapping"
],
"fr": [
"Géomarketing et prospection",
"France",
"Analyse territoriale",
"Qualifier des opportunités locales et cibler les secteurs à prospecter.",
"Les équipes commerciales doivent savoir quels secteurs étudier en priorité et quels éléments justifient ce choix.",
"J’ai croisé des données territoriales avec les informations disponibles sur les prospects. J’ai mis au point des analyses spatiales et des indicateurs de comparaison.",
"Des cartes et des indicateurs pour passer d’une première lecture du territoire à une liste de secteurs à approfondir."
],
"en": [
"Location analysis for prospecting",
"France",
"Spatial analysis",
"Assess local opportunities and prioritise areas for further research.",
"Sales teams need to understand which locations to investigate first and why.",
"I combined local data with prospect information and developed spatial workflows and comparison indicators.",
"Maps and indicators help teams move from a regional overview to a shortlist of areas."
]
},
{
"id": "reseaux-enterres",
"role": ["Ingénieur stagiaire puis chargé d’études SIG, Groupe NAT", "Engineering intern, then GIS analyst, Groupe NAT"],
"categories": [
"net",
"topo"
],
"year": "2021–2022",
"tools": [
"ArcGIS Pro",
"PostgreSQL",
"AutoCAD",
"Covadis"
],
"fr": [
"Cartographie des réseaux enterrés",
"France",
"Cartographie",
"Structurer les levés de réseaux de gaz, de fibre, d’assainissement et d’électricité.",
"Un plan de réseau doit permettre de retrouver à la fois le tracé d’un ouvrage et son type.",
"J’ai géolocalisé les réseaux et intégré les levés topographiques dans des bases géographiques. J’ai également réalisé des analyses spatiales et statistiques sur ces données.",
"Les équipes d’études peuvent consulter les tracés dans le SIG et les exploiter par famille de réseau."
],
"en": [
"Underground utility mapping",
"France",
"Mapping",
"Structure survey data for gas, fibre, sewer and electricity networks.",
"A network plan must show both the route of an asset and the type of service it carries.",
"I geolocated utility routes, integrated survey data into geodatabases and carried out spatial and statistical analysis.",
"Engineering teams can query the mapped assets by utility type."
]
},
{
"id": "feux-tricolores",
"role": ["Ingénieur stagiaire, Groupe NAT", "Engineering intern, Groupe NAT"],
"categories": [
"net",
"topo",
"web"
],
"year": "2021",
"tools": [
"AutoCAD",
"ArcMap",
"ArcGIS Online"
],
"fr": [
"SIG des feux tricolores",
"Caen la mer, France",
"Projet de fin d’études",
"Relier chaque feu à son carrefour et à ses câbles dans un inventaire géographique.",
"Pour exploiter un réseau de signalisation, les équipes ont besoin de retrouver les équipements de chaque carrefour et leurs liaisons.",
"J’ai effectué des levés topographiques et structuré les données sur les feux, les carrefours et le câblage. J’ai ensuite intégré l’inventaire à une géodatabase.",
"Des cartes et des outils de consultation permettent de retrouver les équipements relevés sur le terrain."
],
"en": [
"Traffic signal GIS",
"Caen la mer, France",
"Graduation project",
"Connect each traffic signal to its junction and cables in a spatial inventory.",
"Operations teams need to identify the equipment and connections at each junction.",
"I surveyed traffic signals, junctions and cables in the field, modelled their relationships and integrated the inventory into a geodatabase.",
"Maps and lookup tools give the team access to the surveyed equipment."
]
},
{
"id": "plans-dao",
"categories": [
"data",
"net"
],
"year": "",
"tools": [
"AutoCAD",
"DAO / CAD",
"SIG / GIS"
],
"fr": [
"Des plans AutoCAD au SIG",
"France",
"Intégration de données",
"Traitement des données DAO : du contrôle des plans à leur intégration dans la base géographique.",
"Des plans produits au fil des années doivent pouvoir être consultés ensemble dans un SIG.",
["Audit du dessin et de la conformité des plans AutoCAD du patrimoine des réseaux de chaleur et de froid", "Intégration des plans AutoCAD, au format SIG, dans la base de données géographiques", "Production de cartes SIG à usage interne et externe"],
"Une base cartographique commune et des cartes adaptées à la consultation interne et à la diffusion externe."
],
"en": [
"From AutoCAD plans to GIS",
"France",
"Data integration",
"CAD data processing: from checking the plans to loading them into the geodatabase.",
"Plans drawn over many years needed to be consulted together in a GIS.",
["Audit of the drawing quality and compliance of AutoCAD plans for district heating and cooling networks", "Integration of the AutoCAD plans, in GIS format, into the geodatabase", "Production of GIS maps for internal and external use"],
"A shared mapping database and maps for internal and external audiences."
]
},
{
"id": "foncier-abidjan",
"role": ["Géomaticien et topographe, cabinet SOLAM", "GIS and surveying technician, SOLAM"],
"categories": [
"topo"
],
"year": "2015–2018",
"tools": [
"Topométrie / Surveying",
"DAO / CAD",
"Cadastre"
],
"fr": [
"Levés et dossiers de morcellement",
"Abidjan, Côte d’Ivoire",
"Travaux fonciers",
"Du levé de l’existant à la préparation des pièces techniques d’un dossier foncier.",
"Une division de terrain nécessite de rapprocher les limites observées sur place et les documents cadastraux.",
"Au sein d’un cabinet de géomètre-expert, j’ai effectué des levés, des calculs topométriques et des dessins de plans. J’ai aussi participé à des études de copropriété.",
"Des plans, des certificats de localisation et les pièces techniques de dossiers de morcellement et d’immatriculation foncière."
],
"en": [
"Land surveys and subdivision files",
"Abidjan, Côte d’Ivoire",
"Land surveying",
"From existing conditions surveys to the technical documents for land registration.",
"Subdividing a site requires reconciling boundaries observed on the ground with cadastral records.",
"I conducted field surveys, survey calculations and drafting at a land surveying practice. I also contributed to condominium studies.",
"Site plans, location certificates and technical documents for land subdivision and registration."
]
},
{
"id": "leves-tunis",
"role": ["Stagiaire en topographie, CET", "Surveying intern, CET"],
"categories": [
"topo"
],
"year": "2020",
"tools": [
"Topométrie / Surveying",
"DAO / CAD"
],
"fr": [
"Du levé au plan topographique",
"Tunis, Tunisie",
"Stage d’ingénieur",
"Transformer les mesures de terrain en un dessin topographique exploitable.",
"Comment passer du carnet de terrain à un plan sur lequel le bureau d’études peut travailler ?",
"En stage à Tunis, j’ai participé aux levés de terrain, réalisé les calculs topométriques et reporté les points dans un logiciel de dessin.",
"Des plans topographiques établis à partir des observations et des calculs effectués au cabinet."
],
"en": [
"From survey to site plan",
"Tunis, Tunisia",
"Engineering internship",
"Translate field measurements into usable topographic drawings.",
"How can field notes become a site plan that engineers can work with?",
"During an internship in Tunis, I carried out field surveys, processed survey measurements and plotted the points in CAD software.",
"Topographic drawings based on field observations and survey calculations."
]
},
{
"id": "infrastructures",
"categories": [
"net"
],
"year": "2026",
"tools": [
"SIG / GIS",
"Infrastructures / Infrastructure"
],
"fr": [
"SIG et infrastructures industrielles",
"France",
"Mission de conseil",
"Accompagner une équipe métier dans l’utilisation des données de réseaux industriels.",
"La consultation d’un site et l’analyse d’un réseau nécessitent deux niveaux de lecture cartographique.",
"J’interviens en conseil SIG sur les traitements liés aux infrastructures et à leurs réseaux. Mon rôle est de rapprocher les questions des équipes et les données géographiques qu’elles utilisent.",
"L’accompagnement porte sur les méthodes de travail cartographique. Les tracés et les informations d’exploitation restent confidentiels."
],
"en": [
"GIS for industrial infrastructure",
"France",
"Consulting assignment",
"Support an operations team working with industrial network data.",
"Reviewing an industrial site and analysing a network require different levels of map detail.",
"I provide GIS advice on workflows for infrastructure and networks, connecting operational questions with the geographic data used by the team.",
"The assignment focuses on mapping workflows. Asset locations and operations data remain confidential."
]
},
{
"id": "sentinel",
"categories": [
"data"
],
"year": "2025",
"tools": [
"Sentinel-2",
"QGIS",
"ArcGIS Pro"
],
"fr": [
"Exploration d’images Sentinel-2",
"Télédétection",
"Étude exploratoire",
"Étudier l’accès à l’imagerie satellite depuis les logiciels SIG de bureau.",
"Comment retrouver une scène utile sur une zone d’étude sans multiplier les outils de consultation ?",
"J’ai étudié les possibilités d’accès à l’imagerie Sentinel-2 depuis QGIS et ArcGIS Pro, notamment les extensions et les services d’imagerie.",
"L’étude porte sur les possibilités de consultation et d’extraction. Elle reste au stade exploratoire."
],
"en": [
"Exploring Sentinel-2 imagery",
"Remote sensing",
"Exploratory study",
"Explore ways to access satellite imagery from desktop GIS.",
"How can an analyst find scenes for a study area without switching between several viewers?",
"I explored Sentinel-2 access in QGIS and ArcGIS Pro, including plugins and image services.",
"The study covers options for viewing and extracting imagery. It remains exploratory."
]
},
{
"id": "worldcam",
"categories": [
"web"
],
"year": "2026",
"tools": [
"Leaflet",
"GeoJSON",
"JavaScript",
"MarkerCluster"
],
"fr": [
"WorldCam SIG",
"Monde",
"Prototype personnel",
"Explorer une sélection de webcams publiques depuis une carte.",
"Comment présenter des vues de paysages tout en indiquant clairement la source autorisée de chaque image ?",
"J’ai préparé une carte qui importe des points GeoJSON et regroupe les marqueurs proches. Chaque fiche peut présenter une image autorisée ou un lien vers la page du diffuseur.",
"Un prototype autonome avec un modèle de catalogue. Les sources publiques sont à renseigner par l’utilisateur, selon les conditions de chaque diffuseur."
],
"en": [
"WorldCam GIS",
"Worldwide",
"Personal prototype",
"Explore a curated collection of public landscape webcams on a map.",
"How can viewers explore places while retaining the authorised source for each image?",
"I prepared a map that imports GeoJSON points and clusters nearby markers. Each record can display a permitted image or a link to the broadcaster’s page.",
"A standalone prototype with a catalogue template. Users supply public sources according to each provider’s terms."
]
},
{
"id": "gaz",
"categories": [
"energy",
"net",
"data"
],
"year": "2026",
"tools": [
"Python",
"GeoPackage",
"GeoJSON",
"CRE"
],
"fr": [
"Cartographie des zones de livraison de gaz",
"France",
"Outil d’analyse",
"Représenter les points d’interface transport-distribution à l’échelle des communes desservies.",
"La table des communes rattachées à chaque point d’interface transport-distribution (PITD) renseigne sa desserte sans localiser précisément le poste.",
"J’ai préparé un traitement Python qui relie cette table aux centres communaux pour calculer des positions représentatives à l’échelle du territoire.",
"Le script produit des couches GeoPackage et GeoJSON et des tables CSV. Les positions sont approximatives et réservées à l’analyse territoriale."
],
"en": [
"Mapping gas delivery areas",
"France",
"Analysis tool",
"Represent gas transmission and distribution interfaces through the towns they serve.",
"The municipality-to-interface table describes service areas without giving exact delivery station locations.",
"I prepared a Python workflow that joins service areas to municipal centres and derives representative positions.",
"The script produces GeoPackage and GeoJSON layers and CSV tables. Locations are approximate and intended for regional analysis only."
]
},
{
"id": "capacite-reseau",
"categories": [
"energy",
"net",
"data"
],
"year": "2026",
"tools": [
"Python",
"JSON",
"CSV"
],
"fr": [
"Capacité de raccordement électrique",
"France",
"Prototype de traitement",
"Préparer les données de capacité des postes électriques pour une étude nationale.",
"Pour étudier des possibilités de raccordement, il faut d’abord pouvoir comparer les caractéristiques des postes sur un territoire.",
"J’ai travaillé sur un script Python de structuration des données de capacité disponibles dans les réponses JSON de l’outil Caparéseau.",
"Un prototype d’extraction et de préparation de tableaux pour l’analyse. Les données nécessitent une vérification à la date de chaque étude."
],
"en": [
"Power grid connection capacity",
"France",
"Processing prototype",
"Prepare substation capacity records for a national study.",
"Assessing possible grid connections starts with comparing substations across a region.",
"I worked on a Python script that structures capacity records from Caparéseau JSON responses.",
"A prototype for extracting and preparing tables for analysis. Values need checking at the time of each study."
]
},
{
"id": "cabinet",
"categories": [
"topo",
"web"
],
"year": "2026",
"tools": [
"Cadrage fonctionnel / Requirements",
"SaaS"
],
"fr": [
"Gestion d’un cabinet de géomètre",
"France",
"Conception",
"Définir un outil pour suivre les dossiers depuis la demande initiale jusqu’à l’archivage.",
"Entre les documents cadastraux, les plans et les échanges avec les clients, les pièces d’une même affaire sont souvent dispersées.",
"J’ai cadré les besoins d’une application de gestion et décrit le parcours du dossier, les opérations topographiques et la gestion documentaire.",
"Une première version du cahier des charges fonctionnel. La conception est à valider avec les professionnels du cabinet avant le développement."
],
"en": [
"Surveying practice management",
"France",
"Product design",
"Scope a tool for tracking survey files from initial enquiry through archiving.",
"Cadastral records, plans and client correspondence for one job are often spread across different systems.",
"I mapped the requirements for a practice management application, documenting case stages, surveying tasks and record management.",
"An initial functional specification for review with surveyors before development."
]
}
];
// Les six réalisations mises en avant après l'accueil : fiche, nom, accroche, résultat (français, anglais).
const M=[["observatoire-foncier", "Paris La Défense", "Paris La Défense", "Mise en place de l’observatoire foncier", "Setting up the land and property observatory", "Une carte web et une application ArcGIS Experience Builder pour passer du quartier à la fiche d’une parcelle.", "A web map and an ArcGIS Experience Builder application, from neighbourhood view to individual plot record."], ["migration-geodatabase", "Niort", "Niort", "Migration Oracle vers PostgreSQL/PostGIS", "Oracle to PostgreSQL/PostGIS migration", "Pour Niort Agglo, une copie en trois vagues, avec comparaison des objets après chaque transfert.", "For Niort Agglo, three migration waves, with objects compared after every transfer."], ["potentiel-communes", "IDEX", "IDEX", "Application d’analyse du potentiel énergétique", "Energy potential analysis application", "Une application déployée dans ArcGIS Enterprise, avec cartes, tableaux, graphiques et export PDF.", "An application deployed in ArcGIS Enterprise, with maps, tables, charts and PDF export."], ["ztn-reseaux", "ZTN Réseaux", "ZTN Réseaux", "Automatisation des traitements LiDAR", "Automated LiDAR processing", "Pour Idex Énergies, une extension ArcGIS Pro qui calcule l’altitude du terrain le long des réseaux enterrés.", "For Idex Énergies, an ArcGIS Pro extension that computes ground elevation along underground utilities."], ["clonage", "Smart Clone", "Smart Clone", "Automatisation ArcGIS Enterprise", "ArcGIS Enterprise automation", "Un script qui transfère un dossier d’applications entre deux portails et signale ce qui reste à relier.", "A script that transfers a folder of applications between two portals and reports what is still only referenced."], ["e-cadastre", "e-Cadastre", "e-Cadastre", "Projet cadastral dans neuf localités ivoiriennes", "Cadastral project in nine Ivorian towns", "Un registre commun des bornes pour toutes les équipes de terrain.", "A shared register of survey markers for all field teams."]];
const S=[["Topographie et cadastre", "Surveying and cadastre", "Levés, calculs de coordonnées, plans et pièces foncières, contrôles de terrain et règles de saisie. GNSS, station totale, AutoCAD, Covadis.", "Surveys, coordinate calculations, plans and property records, field checks and data entry rules. GNSS, total station, AutoCAD, Covadis."], ["SIG et cartographie web", "GIS and web mapping", "Applications qui relient les objets d’une carte aux dossiers qui les décrivent. ArcGIS Enterprise, Experience Builder, QGIS, Leaflet.", "Applications that link map features to their records. ArcGIS Enterprise, Experience Builder, QGIS, Leaflet."], ["Bases de données spatiales", "Spatial databases", "Migration de géodatabases, de l’inventaire des dépendances aux contrôles après transfert. PostgreSQL, PostGIS, Oracle Spatial, SQL.", "Geodatabase migration, from dependency inventory to post-transfer checks. PostgreSQL, PostGIS, Oracle Spatial, SQL."], ["Automatisation et imagerie", "Automation and imagery", "Scripts et extensions pour les opérations répétitives, apprentissage profond sur images aériennes. Python, ArcPy, FME, PyTorch, LiDAR.", "Scripts and extensions for repetitive work, deep learning on aerial imagery. Python, ArcPy, FME, PyTorch, LiDAR."]];
const X=[["Depuis 2024", "Since 2024", "Consultant SIG senior et référent technique", "Senior GIS consultant and technical lead", "OMÉA, Boulogne-Billancourt, France", "OMÉA, Boulogne-Billancourt, France"], ["2023", "2023", "Ingénieur géomaticien et topographe", "Geomatics and surveying engineer", "AGILE, Paris, France", "AGILE, Paris, France"], ["2021 – 2022", "2021 – 2022", "Ingénieur stagiaire puis chargé d’études SIG en alternance", "Engineering intern, then work-study GIS analyst", "Groupe NAT, Les Ulis, France", "Groupe NAT, Les Ulis, France"], ["2020", "2020", "Stage en topographie", "Surveying internship", "CET, Tunis, Tunisie", "CET, Tunis, Tunisia"], ["2015 – 2018", "2015 – 2018", "Géomaticien et topographe", "GIS and surveying technician", "Cabinet SOLAM, Abidjan, Côte d’Ivoire", "SOLAM, Abidjan, Côte d’Ivoire"]];
const D=[["2021 – 2022", "2021 – 2022", "Mastère spécialisé SILAT, en alternance au Groupe NAT", "Advanced Master’s degree in GIS (SILAT), work-study at Groupe NAT", "AgroParisTech, Paris-Saclay, France", "AgroParisTech, Paris-Saclay, France"], ["2018 – 2021", "2018 – 2021", "Diplôme d’ingénieur en géomatique et topographie", "Engineering degree in geomatics and surveying", "ESAT, Tunis, Tunisie", "ESAT, Tunis, Tunisia"], ["2013 – 2014", "2013 – 2014", "Licence de géographie", "Bachelor’s degree in geography", "Université Félix Houphouët-Boigny, Abidjan, Côte d’Ivoire", "Université Félix Houphouët-Boigny, Abidjan, Côte d’Ivoire"]];
const TH=[["","Tous","All"],["web","Web SIG","Web GIS"],["topo","Topographie","Surveying"],["data","Données et IA","Data and AI"],["energy","Énergie","Energy"],["net","Réseaux","Utilities"]];
const $=i=>document.getElementById(i);
let en=new URLSearchParams(location.search).get('lang')==='en';
const tool=s=>s.includes(' / ')?s.split(' / ')[+en]:s;
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const tx=p=>p[en?'en':'fr'];
const found=(p,th,q)=>(!th||p.categories.includes(th))&&norm(q).split(/\s+/).filter(Boolean).every(w=>norm([...p.fr,...p.en,...p.tools,...(p.role||[]),...(p.client||[]),p.year].join(' ')).includes(w));
const parts=p=>{const a=tx(p),L=en?['The need','My contribution','Outcome']:['Le besoin','Mon intervention','Le résultat'];return(p.role?`<h3>${en?'My role':'Mon poste'}</h3><p>${p.role[+en]}</p>`:'')+L.map((l,i)=>`<h3>${l}</h3>`+(Array.isArray(a[4+i])?`<ul>${a[4+i].map(x=>`<li>${x}</li>`).join('')}</ul>`:`<p>${a[4+i]}</p>`)).join('')+`<p class="tools">${p.tools.map(tool).join(', ')}</p>`};
const rows=A=>A.map(x=>`<li><span>${x[+en]}</span><div><b>${x[2+en]}</b>${x[4+en]}</div></li>`).join('');
function words(){document.documentElement.lang=en?'en':'fr';document.title=en?'Ibrah Soumahoro, senior GIS consultant and land surveyor':'Ibrah Soumahoro, consultant SIG senior et topographe';
for(const n of document.querySelectorAll('[data-en]')){n.dataset.fr??=n.textContent;n.textContent=en?n.dataset.en:n.dataset.fr}
for(const a of document.querySelectorAll('.cv'))a.href='cv/Ibrah-Soumahoro-CV-'+(en?'EN':'FR')+'.pdf';
$('lang').textContent=en?'FR':'EN';$('lang').setAttribute('aria-label',en?'Passer en français':'Switch to English');
$('q').placeholder=en?'Search a project, place or tool':'Rechercher un projet, un lieu, un outil';$('q').setAttribute('aria-label',$('q').placeholder);
$('s').innerHTML=S.map(s=>`<div><h3>${s[+en]}</h3><p>${s[2+en]}</p></div>`).join('');$('xp').innerHTML=rows(X);$('ed').innerHTML=rows(D)}
