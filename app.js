/* Site LMOH v2 : les galeries, le teaser d'accueil et la mise en page se renouvellent chaque mois.
   Les nouvelles photos arrivent du Drive via le robot (media.json). */
(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var now=new Date(),SEED=now.getFullYear()*12+now.getMonth();
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(arr,salt){var r=rng(SEED*97+(salt||0)),a=arr.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
var LEGER=["photos/nb/64bf6664-505a-4935-849b-6a08b3877ab7-1-102-o.jpg", "photos/nb/901f549d-6f63-4e5a-ad3b-0af036aecb11-1-102-o.jpg", "photos/nb/p1001909.jpg", "photos/nb/p1005149.jpg", "photos/nb/p1005264.jpg", "photos/nb/p1005523.jpg", "photos/nb/p1005727.jpg", "photos/nb/p1010082.jpg", "photos/nb/p1010213.jpg", "photos/nb/p1010481.jpg", "photos/nb/p1010781.jpg", "photos/nb/p1010798.jpg", "photos/nb/p1019149.jpg", "photos/nb/p1019856.jpg", "photos/nb/p1020047.jpg", "photos/nb/p1020416.jpg", "photos/nb/p1043230.jpg", "photos/nb/p1046584.jpg", "photos/nb/p1066154.jpg", "photos/nb/p1086222.jpg", "photos/nb/p1086260.jpg", "photos/nb/p1288301.jpg", "photos/nb/p1347947.jpg", "photos/nb/p1505331.jpg", "photos/nb/p1631680.jpg", "photos/nb/p1631705.jpg", "photos/nb/p1632337.jpg", "photos/details/p1001652.jpg", "photos/details/p1005069.jpg", "photos/details/p1005105.jpg", "photos/details/p1005266.jpg", "photos/details/p1005441.jpg", "photos/details/p1005608.jpg", "photos/details/p1005692.jpg", "photos/details/p1005820.jpg", "photos/details/p1010509.jpg", "photos/details/p1010584-modifier.jpg", "photos/details/p1010982.jpg", "photos/details/p1019788.jpg", "photos/details/p1019968.jpg", "photos/details/p1021477.jpg", "photos/details/p1023714.jpg", "photos/details/p1023792.jpg", "photos/details/p1023795.jpg", "photos/details/p1024129-modifier.jpg", "photos/details/p1048334.jpg", "photos/details/p1048369-modifier.jpg", "photos/details/p1048379-modifier.jpg", "photos/details/p1048405-modifier.jpg", "photos/details/p1048523.jpg", "photos/details/p1071809.jpg", "photos/details/p1091438.jpg", "photos/details/p1114038.jpg", "photos/details/p1114206.jpg", "photos/details/p1114669.jpg", "photos/details/p1256531.jpg", "photos/details/p1256533.jpg", "photos/details/p1256682.jpg", "photos/details/p1256685.jpg", "photos/details/p1256689.jpg", "photos/details/p1256696.jpg", "photos/details/p1256702.jpg", "photos/details/p1256711.jpg", "photos/details/p1304579.jpg", "photos/details/p1304580.jpg", "photos/details/p1304589.jpg", "photos/details/p1305161.jpg", "photos/details/p1305172.jpg", "photos/details/p1305180.jpg", "photos/details/p1305353.jpg", "photos/details/p1349925.jpg", "photos/details/p1349927.jpg", "photos/details/p1349936.jpg", "photos/details/p1350030.jpg", "photos/details/p1350034.jpg", "photos/details/p1350035.jpg", "photos/details/p1352040.jpg", "photos/details/p1352057.jpg", "photos/details/p1352063.jpg", "photos/details/p1352066.jpg", "photos/details/p1352067.jpg", "photos/details/p1352125.jpg", "photos/details/p1631683.jpg", "photos/couple/1634765a-eb14-4fe8-af1e-39e98759a1e0-1-102-o.jpg", "photos/couple/6778ca23-7acd-4a91-bd35-9efcdb12ec55-1-102-o.jpg", "photos/couple/6f0363ca-8fdd-46e1-af87-b63ed61e9748-1-102-o.jpg", "photos/couple/cf3fd479-6435-4b7b-aaea-a9452c2b8364-1-102-o.jpg", "photos/couple/p1005185.jpg", "photos/couple/p1010262.jpg", "photos/couple/p1019976.jpg", "photos/couple/p1020153.jpg", "photos/couple/p1020199-modifier.jpg", "photos/couple/p1020205.jpg", "photos/couple/p1020416.jpg", "photos/couple/p1032941-modifier.jpg", "photos/couple/p1032947.jpg", "photos/couple/p1043138.jpg", "photos/couple/p1043156.jpg", "photos/couple/p1046455.jpg", "photos/couple/p1046462.jpg", "photos/couple/p1046585.jpg", "photos/couple/p1046590.jpg", "photos/couple/p1048188-modifier.jpg", "photos/couple/p1051373.jpg", "photos/couple/p1057396.jpg", "photos/couple/p1077148.jpg", "photos/couple/p1085129.jpg", "photos/couple/p1103825.jpg", "photos/couple/p1114280.jpg", "photos/couple/p1288184.jpg", "photos/couple/p1350242.jpg", "photos/couple/p1350436.jpg", "photos/couple/p1350458.jpg", "photos/couple/p1350529.jpg", "photos/couple/p1350591.jpg", "photos/couple/p1350600.jpg", "photos/couple/p1350623.jpg", "photos/couple/p1350632.jpg", "photos/couple/p1350692.jpg", "photos/couple/p1350698.jpg", "photos/couple/p1351901.jpg", "photos/couple/p1351997.jpg", "photos/couple/p1352036.jpg", "photos/couple/p1352919.jpg", "photos/couple/p1352972.jpg", "photos/couple/p1352982.jpg", "photos/couple/p1353034.jpg", "photos/couple/p1353067.jpg", "photos/couple/p1353084.jpg", "photos/couple/p1353101.jpg", "photos/couple/p1353145.jpg", "photos/couple/p1353204.jpg", "photos/couple/p1353224.jpg", "photos/couple/p1353229.jpg", "photos/couple/p1353260.jpg", "photos/couple/p1353314.jpg", "photos/couple/p1505330.jpg", "photos/couple/p1631740.jpg", "photos/couple/p1631780.jpg", "photos/couple/p1632081.jpg", "photos/mariage2/n01.jpg", "photos/mariage2/n02.jpg", "photos/mariage2/n03.jpg", "photos/mariage2/n04.jpg", "photos/mariage2/n11.jpg", "photos/mariage2/n14.jpg", "photos/mariage2/n22.jpg", "photos/mariage2/n24.jpg", "photos/mariage2/n25.jpg", "photos/mariage2/n26.jpg", "photos/mariage2/n27.jpg", "photos/chateau/h03.jpg", "photos/chateau/h04.jpg", "photos/chateau/h06.jpg", "photos/chateau/h07.jpg", "photos/chateau/h08.jpg", "photos/chateau/h09.jpg", "photos/chateau/h11.jpg", "photos/chateau/h12.jpg", "photos/chateau/h13.jpg", "photos/chateau/h14.jpg", "photos/chateau/h15.jpg", "photos/soiree/p1058774.jpg", "photos/soiree/p1077286.jpg", "photos/soiree/p1114477.jpg", "photos/soiree/p1114485.jpg", "photos/soiree/p1114861.jpg", "photos/soiree/p1352128.jpg", "photos/soiree/p1352177.jpg", "photos/soiree/p1352181.jpg", "photos/soiree/p1352186.jpg", "photos/soiree/p1352221.jpg", "photos/soiree/p1352238.jpg", "photos/cannes/c01.jpg", "photos/cannes/c02.jpg", "photos/cannes/c04.jpg", "photos/cannes/c06.jpg", "photos/cannes/c07.jpg", "photos/cannes/c09.jpg", "photos/cannes/c10.jpg", "photos/cannes/c11.jpg", "photos/cannes/c12.jpg", "photos/cannes/c13.jpg", "photos/cannes/c14.jpg", "photos/mariage/m01.jpg", "photos/mariage/m02.jpg", "photos/mariage/m03.jpg", "photos/mariage/m04.jpg", "photos/mariage/m05.jpg", "photos/mariage/m06.jpg", "photos/mariage/m07.jpg", "photos/mariage/m08.jpg", "photos/mariage/m09.jpg", "photos/mariage/m09b.jpg", "photos/mariage/m10.jpg", "photos/mariage/m11.jpg", "photos/mariage/m12.jpg", "photos/mariage/m13.jpg", "photos/mariage/m14.jpg", "photos/mariage/m15.jpg", "photos/mariage/m16.jpg", "photos/mariage/m17.jpg", "photos/mariage/m19.jpg", "photos/mariage/m20.jpg", "photos/mariage/m21.jpg", "photos/mariage/m22.jpg", "photos/mariage/m23.jpg", "photos/mariage/m24.jpg", "photos/mariage/m25.jpg", "photos/mariage/m26.jpg", "photos/mariage/m27.jpg", "photos/mariage/m28.jpg", "photos/mariage/m29.jpg", "photos/mariage/m30.jpg", "photos/mariage/m31.jpg", "photos/mariage/m32.jpg", "photos/portrait/p1077179.jpg"],DESC={"photos/couple/p1010262.jpg": "Couple devant un portail en pierre", "photos/couple/p1020205.jpg": "Couple au bout d’une allée d’arbres", "photos/couple/p1020416.jpg": "Couple sous un kiosque au coucher du soleil", "photos/couple/p1032947.jpg": "Mariée face au ciel au crépuscule", "photos/couple/p1043156.jpg": "Mariée aux chandelles", "photos/couple/p1046462.jpg": "Couple sous une pergola", "photos/couple/p1057396.jpg": "Étreinte dans un jardin", "photos/couple/p1077148.jpg": "Silhouettes d’un couple sous des arcades", "photos/couple/p1103825.jpg": "Détail de la robe en dentelle", "photos/couple/p1114280.jpg": "Couple joue contre joue dans les fleurs", "photos/couple/p1288184.jpg": "Couple dans une rue de Lyon", "photos/couple/p1350242.jpg": "Baiser dans un jardin ensoleillé", "photos/couple/p1350529.jpg": "Le marié porte la mariée", "photos/couple/p1350698.jpg": "Baiser sous le voile en forêt", "photos/couple/p1351997.jpg": "Mariés dans une voiture ancienne", "photos/couple/p1352972.jpg": "Mains et bague de fiançailles", "photos/couple/p1353145.jpg": "Couple marchant dans une rue animée", "photos/couple/p1353260.jpg": "Couple sous un parapluie, en noir et blanc", "photos/couple/p1505330.jpg": "Couple au milieu d’un envol de pigeons", "photos/couple/p1632081.jpg": "Mariée à la fenêtre d’une maison", "photos/culinaire/p1114665.jpg": "Plat gastronomique dressé", "photos/culinaire/p1114669.jpg": "Assiette de gastronomie et couverts", "photos/details/p1001652.jpg": "Détail sombre : parapluie et chaussures, ambiance intimiste", "photos/details/p1005069.jpg": "Horloge ancienne et décor vintage", "photos/details/p1005105.jpg": "Plateau avec carafe de whisky et verres en cristal, ambiance feutrée", "photos/details/p1005266.jpg": "Boutonnière fleurie et détails près d’une fenêtre", "photos/details/p1005441.jpg": "Invité en costume rétro sur un grand-bi, mariage à thème", "photos/details/p1005608.jpg": "Décoration de mariage", "photos/details/p1005692.jpg": "Enfant qui lit, détail noir et blanc", "photos/details/p1005820.jpg": "Bouquet de mariée tenu entre les mains", "photos/details/p1010509.jpg": "La robe suspendue", "photos/details/p1010982.jpg": "Écrin et accessoires de la mariée en rose", "photos/details/p1019788.jpg": "Fleurs blanches du bouquet", "photos/details/p1023714.jpg": "Composition florale aux baies rouges", "photos/details/p1048334.jpg": "Feuilles d’automne et bougies, décoration chaleureuse", "photos/details/p1048523.jpg": "Bougies sur la table", "photos/details/p1091438.jpg": "Les alliances", "photos/details/p1114669.jpg": "Assiette gastronomique dressée, vue de dessus", "photos/details/p1349925.jpg": "Panneau d’accueil des invités dans un jardin", "photos/details/p1350034.jpg": "Décoration de table aux bougies, ambiance chaude", "photos/details/p1352040.jpg": "Décoration de table", "photos/details/p1352125.jpg": "Salle de réception plongée dans la pénombre", "photos/grossesse/g01.jpg": "Petite fille assise avec des bulles, séance enfant", "photos/grossesse/g02.jpg": "Bébé entouré de ballons et de nuages, séance enfant", "photos/grossesse/g03.jpg": "Nouveau-né dans un bain de lait et de fleurs", "photos/grossesse/g04.jpg": "Nouveau-né endormi dans un bain, lumière douce", "photos/grossesse/g05.jpg": "Nouveau-né endormi avec un petit bonnet", "photos/grossesse/g06.jpg": "Nouveau-né en noir et blanc", "photos/grossesse/g07.jpg": "Mains d’un parent tenant un nouveau-né", "photos/grossesse/g08.jpg": "Bain de fleurs et feuillages, détail", "photos/grossesse/g09.jpg": "Nouveau-né dans un bain de fleurs, vue de dessus", "photos/grossesse/g10.jpg": "Pieds de bébé et décor de feuilles", "photos/grossesse/g11.jpg": "Nouveau-né dans un bain de lait, gros plan", "photos/grossesse/g12.jpg": "Nouveau-né dans un bain avec feuillages", "photos/grossesse/g13.jpg": "Nouveau-né souriant dans un bain de fleurs", "photos/grossesse/g14.jpg": "Nouveau-né endormi, séance naissance", "photos/mariage/m01.jpg": "Détail végétal, feuillage en gros plan", "photos/mariage/m02.jpg": "Le marié ajuste son nœud papillon avec un proche", "photos/mariage/m03.jpg": "Le marié marche dans un jardin, vu à travers les feuillages", "photos/mariage/m04.jpg": "Le marié entouré de ses témoins", "photos/mariage/m05.jpg": "La mariée devant sa robe", "photos/mariage/m06.jpg": "Terrasse et piscine du lieu de réception, préparatifs", "photos/mariage/m07.jpg": "La mariée et son voile au vent", "photos/mariage/m08.jpg": "La mariée et son bouquet, en noir et blanc", "photos/mariage/m09.jpg": "La mariée avec son bouquet sur une colline, ciel bleu", "photos/mariage/m10.jpg": "Dos de la robe en dentelle et bouquet", "photos/mariage/m11.jpg": "La mariée en noir et blanc dans l’encadrement d’une porte, bouquet", "photos/mariage/m12.jpg": "La mariée sur un ancien pont ferroviaire", "photos/mariage/m13.jpg": "Le premier regard des mariés", "photos/mariage/m14.jpg": "Les mariés au loin sur un pont", "photos/mariage/m15.jpg": "Les mariés marchent sur les rails", "photos/mariage/m16.jpg": "Les mariés au bord de la rivière", "photos/mariage/m17.jpg": "Les mariés au loin sur une passerelle en forêt", "photos/mariage/m18.jpg": "Les mariés près des voitures avant la mairie", "photos/mariage/m19.jpg": "Le marié et sa famille assis pendant la cérémonie civile", "photos/mariage/m20.jpg": "Entrée des mariés à la mairie", "photos/mariage/m21.jpg": "Signature du registre à la mairie", "photos/mariage/m22.jpg": "Les invités sous la tente de réception", "photos/mariage/m23.jpg": "Les invités arrivent à la cérémonie laïque en plein air", "photos/mariage/m24.jpg": "Les mariés pendant la cérémonie laïque, en noir et blanc", "photos/mariage/m25.jpg": "L’officiant prononce un discours pendant la cérémonie laïque", "photos/mariage/m26.jpg": "Accolade entre le marié et un proche", "photos/mariage/m27.jpg": "Enfants et invités pendant la cérémonie en extérieur", "photos/mariage/m28.jpg": "Les mariés assis pendant la cérémonie", "photos/mariage/m29.jpg": "Sortie des mariés sous les applaudissements", "photos/mariage/m30.jpg": "Un enfant d’honneur marche parmi les invités", "photos/mariage/m31.jpg": "Les mains du marié sur la taille de la mariée", "photos/mariage/m32.jpg": "Baiser sous l’arche fleurie", "photos/mariage2/n01.jpg": "Lac alpin turquoise et montagnes, vue aérienne", "photos/mariage2/n02.jpg": "Les mariés et leur témoin pendant la cérémonie civile", "photos/mariage2/n03.jpg": "Le marié devant un hôtel aux allures de palace", "photos/mariage2/n04.jpg": "Couple qui s’enlace, bouquet de fleurs blanches, extérieur", "photos/mariage2/n05.jpg": "Salle de réception décorée de bougies, ambiance sombre", "photos/mariage2/n11.jpg": "Portrait de la mariée au voile de dentelle, noir et blanc", "photos/mariage2/n12.jpg": "Le marié arrive en voiture, vitre baissée", "photos/mariage2/n13.jpg": "Le marié fait un baisemain à la mariée assise dans un salon", "photos/mariage2/n14.jpg": "Accolade émue entre la mariée et un proche", "photos/mariage2/n15.jpg": "Amies de la mariée émues, noir et blanc", "photos/mariage2/n18.jpg": "Entrée de la mariée à la mairie", "photos/mariage2/n19.jpg": "Cérémonie civile à la mairie, famille réunie", "photos/mariage2/n20.jpg": "Échange des alliances, gros plan sur les mains", "photos/mariage2/n21.jpg": "Signature du registre à la mairie", "photos/mariage2/n22.jpg": "Sortie de la mairie en fête, invités qui applaudissent", "photos/mariage2/n23.jpg": "Joie des mariés à la sortie, famille autour", "photos/mariage2/n24.jpg": "Main du marié au-dessus de l’eau, balade en bateau", "photos/mariage2/n25.jpg": "Les mariés en bateau sur le lac", "photos/mariage2/n26.jpg": "Baiser des mariés sous le voile, sur un bateau", "photos/mariage2/n27.jpg": "Détail de dentelle de la robe de mariée", "photos/nb/p1001909.jpg": "Mariée et invités", "photos/nb/p1005149.jpg": "Gâteau de mariage", "photos/nb/p1005264.jpg": "Alliances en noir et blanc", "photos/nb/p1005523.jpg": "Sortie d’église en noir et blanc", "photos/nb/p1005727.jpg": "Panneau d’accueil des invités", "photos/nb/p1010082.jpg": "Lancer de pétales", "photos/nb/p1010481.jpg": "Texture d’écorce", "photos/nb/p1019149.jpg": "Mariée à la fenêtre", "photos/nb/p1020047.jpg": "Mariée en forêt", "photos/nb/p1020416.jpg": "Kiosque en noir et blanc", "photos/nb/p1043230.jpg": "Danse des mariés", "photos/nb/p1066154.jpg": "Mariée de dos", "photos/nb/p1288301.jpg": "Couple dans une rue de Lyon", "photos/nb/p1347947.jpg": "Mariée près d’une fenêtre", "photos/nb/p1505331.jpg": "Couple et envol de pigeons", "photos/nb/p1632337.jpg": "Danse dans la cour", "photos/portrait/p1005204.jpg": "Portrait d’homme au chapeau", "photos/portrait/p1006272.jpg": "Repas entre amis", "photos/portrait/p1019082.jpg": "Mariée dans un salon ancien", "photos/portrait/p1032357.jpg": "Mariée dans un salon", "photos/portrait/p1050328.jpg": "Mariée près d’un château", "photos/portrait/p1066260.jpg": "Mariée qui ajuste sa coiffure", "photos/portrait/p1077179.jpg": "Mariée sous une arche", "photos/portrait/p1084061.jpg": "Mariée en robe bleu nuit sur une terrasse", "photos/portrait/p1117317.jpg": "Mariée et bouquet au soleil", "photos/portrait/p1287706.jpg": "Mariée dans une forêt", "photos/portrait/p1329201.jpg": "Femme en robe verte au crépuscule", "photos/portrait/p1482355.jpg": "Portrait d’un enfant en costume", "photos/soiree/p1058774.jpg": "Château illuminé de nuit, extérieur", "photos/soiree/p1077286.jpg": "Table de réception aux chandelles", "photos/soiree/p1114477.jpg": "Grande salle de bal avec lustres, en soirée", "photos/soiree/p1114485.jpg": "Salle de réception avec lustres, vue large", "photos/soiree/p1114861.jpg": "Façade de château éclairée la nuit", "photos/soiree/p1352128.jpg": "La mariée sur la piste de danse", "photos/soiree/p1352177.jpg": "Danse des mariés sous les lumières", "photos/soiree/p1352181.jpg": "Invités qui dansent", "photos/soiree/p1352186.jpg": "Piste de danse animée, lumières de soirée", "photos/soiree/p1352221.jpg": "Mouvement sur la piste de danse", "photos/soiree/p1352238.jpg": "Fête sur la piste"};
function LG(s){return LEGER.indexOf(s)>-1?"leger/"+s.slice(7).replace("/","-").replace(".jpg",".webp"):s}
window.LMOH_LG=LG;
/* Descriptions : chaque photo recoit la sienne, sinon celle de sa categorie */
var CATD={mariage:'Mariage',mariage2:'Mariage au bord du lac',couple:'Séance couple',nb:'Mariage en noir et blanc',details:'Détail de mariage',soiree:'Soirée de mariage',portrait:'Portrait',culinaire:'Photographie culinaire',grossesse:'Séance naissance',pro:'Photo professionnelle',chateau:'Mariage au château',cannes:'Mariage à Cannes',orthodoxe:'Mariage orthodoxe',famille:'Séance famille',monde:'Demande en mariage à Dubaï',seminaire:'Soirée d’entreprise'};
function alts(){document.querySelectorAll('main img').forEach(function(i){
 var s=i.dataset.full||i.dataset.src||i.getAttribute('src')||'',m=s.match(/^(?:photos|thumbs)\/([^\/]+)\/(.+)$/),b=i.closest('.film-grid button'),d='';
 if(b){var l=b.querySelector('.lbl');d='Extrait du film « '+(l?l.textContent:'mariage')+' »'}
 else if(m){d=DESC['photos/'+m[1]+'/'+m[2]];if(!d&&!i.alt)d=(CATD[m[1]]||'Photo')+', LMOH Photography'}
 if(d&&i.alt!==d)i.alt=d;else if(!i.alt)i.alt='Photographie LMOH Photography';
})}
/* Un seul titre principal par ecran */
function swap(e,t){var n=document.createElement(t);n.innerHTML=e.innerHTML;if(t==='h2')n.setAttribute('data-h1','');e.replaceWith(n)}
var READY=false;
function oneH1(hit){hit.querySelectorAll('h2[data-h1]').forEach(function(e){swap(e,'h1')});
 if(READY)document.querySelectorAll('.page').forEach(function(p){if(p!==hit)p.querySelectorAll('h1:not(.tag)').forEach(function(e){swap(e,'h2')})});}
var CFG={
 labels:{'teaser-court':'Le grand jour','teaser-camille':'Château et bougies','teaser-1mn':'Au bord de l’eau','teaser-reseau':'Élégance','teaser-black':'Les détails'},
 heroExclude:['teaser-black'],
 proFilms:['teaser-black'],
 mariage2:['n01','n02','n03','n04','n05','n11','n12','n13','n14','n15','n18','n19','n20','n21','n22','n23','n24','n25','n26','n27'],
 pages:{couple:'/couple',nb:'/noir-et-blanc',portrait:'/portrait',culinaire:'/culinaire',grossesse:'/naissance'}
};
document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="v2.css">');
document.body.classList.add('lay-'+['a','b','c'][SEED%3]);
var tag=document.querySelector('.hero .tag');if(tag)tag.textContent='Photographe & vidéaste professionnel';
var sj=document.createElement('script');sj.src='selection.js';document.body.appendChild(sj);
var fj=document.createElement('script');fj.src='films.js';document.body.appendChild(fj);
var fo=document.createElement('script');fo.src='forms.js';document.body.appendChild(fo);
var ga=document.createElement('script');ga.src='galeries.js';document.body.appendChild(ga);

/* --- Structure ajoutée : onglet Naissance, section Films, mariage au bord du lac --- */
var ddList=document.querySelector('#dd ul');
ddList.insertAdjacentHTML('beforeend','<li><a href="#/naissance">Naissance</a></li>');
var cul=document.querySelector('[data-page="/culinaire"]');
cul.insertAdjacentHTML('beforebegin','<section class="page top-space pad" data-page="/naissance"><div class="wrap"><div class="title rv"><span class="kicker">Portfolio</span><h1>Naissance</h1><p>Les premiers jours, la douceur d’une peau neuve, les petites mains : des images tendres et lumineuses à garder pour toujours.</p></div><div class="grid" data-cat="grossesse"></div><div class="cta-band rv"><a class="btn" href="#/contact">Réserver une séance</a></div></div></section>');
var quote=document.querySelector('[data-page="/"] .quote');
quote.insertAdjacentHTML('beforebegin','<div class="wrap films" id="films"><div class="title rv"><span class="kicker">Films</span><h2>Vos images, en mouvement</h2><p>Quelques teasers de mariages, à regarder avec le son.</p></div><div class="film-grid" id="filmGrid"></div></div>');
var mcta=document.querySelector('[data-page="/mariage"] .cta-band');
mcta.insertAdjacentHTML('beforebegin','<section class="chap" id="c6"><div class="chap-head rv"><span class="num">Et aussi</span><h2>Un mariage au bord du lac</h2><p>Une autre histoire, entre mairie, palace et balade en bateau.</p></div><div class="grid" id="lac"></div></section><section class="chap" id="c7" hidden><div class="chap-head rv"><span class="num">Nouveau</span><h2>Derniers mariages</h2><p>Les images les plus récentes, ajoutées ce mois-ci.</p></div><div class="grid" id="newMariage"></div></section>');
var cn=document.querySelector('.chap-nav');if(cn)cn.insertAdjacentHTML('beforeend','<a href="#/mariage" data-to="c6">Au bord du lac</a>');

/* Miniatures légères (900 px) pour l'affichage, photo HD pour le plein écran */
function T(s){return s.replace(/^photos\//,'thumbs/')}
var FB=' onerror="this.onerror=null;this.src=this.dataset.full"';
function thumbify(img){var s=img.getAttribute('src');if(!s||!/^photos\//.test(s)||img.dataset.full)return;img.dataset.full=s;img.onerror=function(){img.onerror=null;img.src=img.dataset.full};img.setAttribute('src',T(s))}
document.querySelectorAll('main .grid img, .cats img, .posts img, .article .cover img, .about img').forEach(thumbify);

var pages=[].slice.call(document.querySelectorAll('.page'));
var links=[].slice.call(document.querySelectorAll('nav.main a'));
var hdr=document.getElementById('hdr'),nav=document.getElementById('nav'),burger=document.getElementById('burger'),dd=document.getElementById('dd'),ddBtn=document.getElementById('ddBtn');
var folio=['/mariage','/couple','/noir-et-blanc','/portrait','/naissance','/pro','/culinaire','/films'];
var current=null;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:.05});
function watch(p){p.querySelectorAll('.rv,.rvi').forEach(function(el){if(reduce){el.classList.add('in')}else if(!el.classList.contains('in')){io.observe(el)}})}
function fig(src,w,h,alt){var f=document.createElement('figure');f.className='rv';f.innerHTML='<div class="box rvi"><img src="'+T(src)+'" data-full="'+src+'"'+FB+' width="'+w+'" height="'+h+'" alt="'+(alt||'Photo LMOH Photography')+'" loading="lazy" decoding="async"></div>';return f}

/* --- Bandeau qui défile --- */
var track=document.getElementById('track');
/* Bandeau : des séquences de photos cohérentes (même ambiance, même preset couleur) */
var STRIP=[
 ['Blanc & lumière',['mariage/m05','mariage/m07','mariage/m09','portrait/p1117317','portrait/p1066260','couple/p1103825','mariage2/n27']],
 ['Vert & nature',['couple/p1057396','couple/p1350242','details/p1010509','mariage/m12','mariage/m13','mariage/m15','mariage2/n04']],
 ['Lumière dorée',['couple/p1077148','portrait/p1077179','portrait/p1287706','couple/p1350698','couple/p1114280','mariage/m10','mariage/m31']],
 ['Détails intimistes',['couple/p1352972','details/p1091438','details/p1048523','details/p1048334','details/p1005105']],
 ['Soirée',['soiree/p1352128','soiree/p1352177','soiree/p1352181','soiree/p1352186','soiree/p1352238','soiree/p1077286']],
 ['Noir & blanc',['nb/p1066154','mariage2/n11','nb/p1347947','mariage/m24','nb/p1632337','nb/p1505331','nb/p1020416']]
];
function buildStrip(){
 var start=SEED%STRIP.length,seq=[];
 for(var k=0;k<STRIP.length;k++){var g=STRIP[(start+k)%STRIP.length];seq.push({label:g[0]});shuffle(g[1],31+k).forEach(function(s){seq.push({src:'photos/'+s+'.jpg'})})}
 track.innerHTML='';
 seq.concat(seq).forEach(function(it,n){
  if(it.label){var d=document.createElement('div');d.className='strip-label';d.innerHTML='<span>'+it.label+'</span>';track.appendChild(d)}
  else{var a=document.createElement('a');a.className='strip-item';a.href='#'+(PAGE_OF[it.src.split('/')[1]]||'/mariage');a.dataset.photo=it.src;a.setAttribute('aria-label','Voir la galerie');
   var i=document.createElement('img');i.dataset.full=it.src;i.onerror=function(){this.onerror=null;this.src=this.dataset.full};i.decoding='async';i.alt='';i.dataset.src=T(it.src);a.appendChild(i);track.appendChild(a)}
 });
 track.style.animationDuration=(seq.length*3.2)+'s';
}
var PAGE_OF={mariage:'/mariage',mariage2:'/mariage',details:'/mariage',soiree:'/mariage',couple:'/couple',nb:'/noir-et-blanc',portrait:'/portrait',grossesse:'/naissance',culinaire:'/culinaire',pro:'/pro'};
buildStrip();
/* Le bandeau ne charge ses photos qu'a l'approche */
new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();track.querySelectorAll('img').forEach(function(i){i.src=i.dataset.src})}},{rootMargin:'700px'}).observe(track.parentNode);
/* Clic sur une photo du bandeau : ouverture de la galerie, centrée sur cette photo */
track.addEventListener('click',function(e){var a=e.target.closest('.strip-item');if(!a)return;var ph=a.dataset.photo;
 setTimeout(function(){var im=document.querySelector('.page.show img[data-full="'+ph+'"]');if(im){var f=im.closest('figure')||im;f.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});f.classList.add('flash');setTimeout(function(){f.classList.remove('flash')},1800)}},450)});

/* --- Hero : diaporama, remplacé par le teaser du mois --- */
var hero=document.getElementById('hero'),slides=[].slice.call(document.querySelectorAll('#slides .slide')),si=0,timer=null;
function prep(n){var im=slides[n].querySelector('img');if(im.dataset.src&&!im.getAttribute('src'))im.src=LG(im.dataset.src)}
slides[0].classList.add('on');
if(!reduce)timer=setInterval(function(){slides[si].classList.remove('on');si=(si+1)%slides.length;prep(si);slides[si].classList.add('on');prep((si+1)%slides.length)},6500);
/* Thème photo du mois : les photos qui défilent changent de thème chaque mois, puis le film du mois prend le relais */
var T0=Date.now(),INTRO=11000;
var THEMES=[['nb','Noir et blanc'],['details','Les détails'],['couple','Couples'],['mariage2','Au bord du lac'],['chateau','Château'],['soiree','La soirée'],['cannes','Sur la Côte'],['mariage','Le grand jour']];
function heroTheme(P){
 var th=THEMES[SEED%THEMES.length],pool=(P[th[0]]||[]).slice(),best=(CFG.heroPhotos||{})[th[0]];
 if(best&&best.length){var bp=pool.filter(function(it){return best.indexOf(it[0].split('/').pop().replace('.jpg',''))>-1});if(bp.length>=4)pool=bp}
 if(pool.length<4)return;
 var land=innerWidth>=innerHeight,fit=pool.filter(function(it){return land?it[1]>=it[2]*1.2:it[2]>it[1]*1.1});
 var pick=shuffle(fit.length>=4?fit:pool,41).slice(0,5);
 var box=document.getElementById('slides');if(!box)return;
 var first=new Image();first.onload=function(){
  if(!document.getElementById('slides'))return;
  if(timer){clearInterval(timer);timer=null}
  pick.forEach(function(it,i){var d=document.createElement('div');d.className='slide';d.innerHTML='<img alt="">';var im=d.querySelector('img');if(i===0)im.src=LG(it[0]);else im.dataset.src=it[0];box.appendChild(d)});
  var old=slides;slides=[].slice.call(box.querySelectorAll('.slide')).slice(old.length);
  old.forEach(function(o){o.classList.remove('on')});si=0;slides[0].classList.add('on');setTimeout(function(){prep(1)},1500);
  setTimeout(function(){old.forEach(function(o){o.remove()})},2000);
  if(!reduce)timer=setInterval(function(){slides[si].classList.remove('on');si=(si+1)%slides.length;prep(si);slides[si].classList.add('on');prep((si+1)%slides.length)},5000);
  if(!document.getElementById('themeLbl'))hero.insertAdjacentHTML('beforeend','<span class="theme-lbl" id="themeLbl">Ce mois-ci · '+th[1]+'</span>');
 };first.src=LG(pick[0][0]);
}
function heroVideo(src,poster){
 var c=navigator.connection||{};if(reduce||c.saveData||/2g/.test(c.effectiveType||''))return;
 var v=document.createElement('video');v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.src=src;v.style.opacity='0';v.style.transition='opacity 1.2s ease';
 v.addEventListener('playing',function(){setTimeout(function(){v.style.opacity='1';if(timer){clearInterval(timer);timer=null}setTimeout(function(){var sl=document.getElementById('slides');if(sl)sl.remove();var tl=document.getElementById('themeLbl');if(tl)tl.remove()},1400);var s=document.getElementById('sound');s.style.display='block'},Math.max(0,INTRO-(Date.now()-T0)))},{once:true});
 hero.insertBefore(v,hero.querySelector('.center'));
 var p=v.play();if(p&&p.catch)p.catch(function(){});
 var s=document.getElementById('sound');s.onclick=function(){v.muted=!v.muted;s.textContent=v.muted?'Activer le son':'Couper le son'};
}
document.getElementById('cue').addEventListener('click',function(e){e.preventDefault();document.getElementById('intro').scrollIntoView({behavior:reduce?'auto':'smooth'})});
document.addEventListener('click',function(e){var a=e.target.closest('[data-to]');if(!a)return;e.preventDefault();var t=document.getElementById(a.dataset.to);if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth'})});

/* --- Films --- */
var vm=document.createElement('div');vm.className='vm';vm.innerHTML='<video controls playsinline preload="none"></video><button type="button">Fermer</button>';document.body.appendChild(vm);
var vmv=vm.querySelector('video');
function closeVm(){vm.classList.remove('open');vmv.pause()}
vm.querySelector('button').onclick=closeVm;vm.addEventListener('click',function(e){if(e.target===vm)closeVm()});
function label(src){var k=src.split('/').pop().replace('.mp4','');return CFG.labels[k]||k.replace(/^teaser-/,'').replace(/-/g,' ').replace(/^./,function(c){return c.toUpperCase()})}
function isPro(v){var k=v[0].split('/').pop().replace('.mp4','');return /^pro-/.test(k)||CFG.proFilms.indexOf(k)>-1}
function fillFilms(videos){
 var g=document.getElementById('filmGrid');g.innerHTML='';
 videos=videos.filter(function(v){var k=v[0].split('/').pop().replace('.mp4','');return !isPro(v)&&(CFG.hide||[]).indexOf(k)<0&&(!(CFG.filmsOnly||[]).length||CFG.filmsOnly.indexOf(k)>-1)});
 shuffle(videos,3).slice(0,6).forEach(function(v){
  var b=document.createElement('button');b.type='button';b.className='rv';
  b.innerHTML='<div class="poster"><img src="'+v[1]+'" alt="" loading="lazy"><span class="play"><span><svg viewBox="0 0 20 24" aria-hidden="true"><path d="M0 0l20 12L0 24z"/></svg></span></span></div><span class="lbl">'+label(v[0])+'</span>';
  b.onclick=function(){vmv.src=v[0];vmv.poster=v[1];vm.classList.add('open');vmv.muted=false;var p=vmv.play();if(p&&p.catch)p.catch(function(){})};
  g.appendChild(b);
 });
 if(!videos.length)document.getElementById('films').hidden=true;
 if(!document.getElementById('allFilms'))g.insertAdjacentHTML('afterend','<div class="cta-band" id="allFilms"><a class="btn line" href="#/films">Voir tous les films</a></div>');
}

/* --- Galeries : ordre renouvelé chaque mois + nouvelles photos du Drive --- */
function present(){var s={};document.querySelectorAll('.page img').forEach(function(i){var a=i.dataset.full||i.getAttribute('src')||i.dataset.src;if(a)s[a]=1});return s}
function refreshGrid(grid,items,salt){
 var have=present();
 (items||[]).forEach(function(it){if(!have[it[0]])grid.appendChild(fig(it[0],it[1],it[2]))});
 var figs=[].slice.call(grid.children);shuffle(figs,salt).forEach(function(f){grid.appendChild(f)});
}
function applyMedia(m){
 var P=m.photos||{},HID=CFG.photoHide||[];
 if(HID.length)Object.keys(P).forEach(function(c){P[c]=P[c].filter(function(it){return HID.indexOf(it[0].replace(/^photos\//,'').replace(/\.jpg$/,''))<0})});
 Object.keys(CFG.pages).forEach(function(cat,k){
  var page=document.querySelector('[data-page="'+CFG.pages[cat]+'"]');if(!page)return;
  var grid=page.querySelector('.grid');if(grid)refreshGrid(grid,P[cat],11+k);
 });
 var lac=document.getElementById('lac');
 (P.mariage2||[]).forEach(function(it){var n=it[0].split('/').pop().replace('.jpg','');if(CFG.mariage2.indexOf(n)>-1)lac.appendChild(fig(it[0],it[1],it[2],'Mariage au bord du lac'))});
 var fresh=(P.mariage||[]).filter(function(it){return !/\/m\d+b?\.jpg$/.test(it[0])});
 if(fresh.length){document.getElementById('c7').hidden=false;refreshGrid(document.getElementById('newMariage'),fresh,5)}
 var c2=document.querySelector('#c2 .grid'),c5=document.querySelector('#c5 .grid'),have=present();
 (P.details||[]).forEach(function(it){if(!have[it[0]]&&c2.children.length<9)c2.appendChild(fig(it[0],it[1],it[2],'Détail de mariage'))});
 (P.soiree||[]).forEach(function(it){if(!have[it[0]]&&c5.children.length<9)c5.appendChild(fig(it[0],it[1],it[2],'Soirée de mariage'))});
 /* Couvertures de l'accueil et bandeau du mois */
 var covers={'/mariage':P.mariage,'/couple':P.couple,'/noir-et-blanc':P.nb,'/portrait':P.portrait};
 document.querySelectorAll('.cats a').forEach(function(a,k){var pool=(covers[a.getAttribute('href').slice(1)]||[]).filter(function(it){return it[2]>=it[1]*1.2||k===0});if(pool.length){var pick=shuffle(pool,21+k)[0],im=a.querySelector('img');im.dataset.full=pick[0];im.src=T(pick[0])}});
 var vids=m.videos||[];fillFilms(vids);
 var heroes=(m.hero&&m.hero.length?m.hero:vids).filter(function(v){var k=v[0].split('/').pop().replace('.mp4','');return !isPro(v)&&CFG.heroExclude.indexOf(k)<0&&(!(CFG.heroOnly||[]).length||CFG.heroOnly.indexOf(k)>-1)});
 if(heroes.length){var h=heroes[SEED%heroes.length];heroTheme(P);var hv=function(){setTimeout(function(){if(current==='/')heroVideo(h[0],h[1])},2500)};if(document.readyState==='complete')hv();else window.addEventListener('load',hv,{once:true})}
 if(current)watch(document.querySelector('.page.show'));
}
Promise.all([fetch('media.json',{cache:'no-cache'}).then(function(r){return r.json()}),fetch('films.json',{cache:'no-cache'}).then(function(r){return r.json()}).catch(function(){return {}})]).then(function(a){var c=a[1]||{};Object.keys(c.labels||{}).forEach(function(k){CFG.labels[k]=c.labels[k]});CFG.proFilms=CFG.proFilms.concat(c.proFilms||[]);CFG.heroExclude=CFG.heroExclude.concat(c.hide||[],c.heroExclude||[]);CFG.heroOnly=c.heroOnly||[];CFG.photoHide=c.photoHide||[];CFG.heroPhotos=c.heroPhotos||{};CFG.filmsOnly=c.onlyOrder?(c.order||[]):[];CFG.hide=c.hide||[];applyMedia(a[0])}).catch(function(){});

/* --- Navigation --- */
function onScroll(){var y=window.scrollY;hdr.classList.toggle('compact',y>40);document.body.classList.toggle('onhero',current==='/'&&y<hero.offsetHeight-90)}
window.addEventListener('scroll',onScroll,{passive:true});
function route(){
 var r=(location.hash.replace(/^#/,'')||'/');
 pages=[].slice.call(document.querySelectorAll('.page'));
 var hit=pages.filter(function(p){return p.dataset.page===r})[0]||pages[0];
 current=hit.dataset.page;
 pages.forEach(function(p){p.classList.toggle('show',p===hit)});
 oneH1(hit);watch(hit);
 links=[].slice.call(document.querySelectorAll('nav.main a'));
 links.forEach(function(a){var h=a.getAttribute('href');a.classList.toggle('on',h==='#'+current||(h==='#/blog'&&current.indexOf('/blog')===0))});
 ddBtn.classList.toggle('on',folio.indexOf(current)>-1);
 nav.classList.remove('open');burger.setAttribute('aria-expanded','false');dd.classList.remove('open');ddBtn.setAttribute('aria-expanded','false');
 window.scrollTo(0,0);onScroll();
 var h1=hit.querySelector('h1');document.title=(h1&&current!=='/'?h1.textContent+' | ':'')+'LMOH Photography, photographe & vidéaste professionnel';
}
window.addEventListener('hashchange',route);route();
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
ddBtn.addEventListener('click',function(){var o=dd.classList.toggle('open');ddBtn.setAttribute('aria-expanded',o)});
document.addEventListener('click',function(e){if(!dd.contains(e.target)){dd.classList.remove('open');ddBtn.setAttribute('aria-expanded','false')}});

[900,2500,5000].forEach(function(t){setTimeout(alts,t)});
setTimeout(function(){READY=true;var p=document.querySelector('.page.show');if(p)oneH1(p)},3500);
window.addEventListener('hashchange',function(){setTimeout(alts,300)});

/* --- Visionneuse photo --- */
var lb=document.getElementById('lb'),lbImg=document.getElementById('lbImg'),list=[],idx=0;
function show(i){idx=(i+list.length)%list.length;lbImg.src=list[idx].dataset.full||list[idx].src;lbImg.alt=list[idx].alt}
document.addEventListener('click',function(e){var f=e.target.closest('.grid figure');if(!f)return;var im=f.querySelector('img');if(!im)return;list=[].slice.call(f.closest('.page').querySelectorAll('.grid img'));show(list.indexOf(im));lb.classList.add('open')});
function close(){lb.classList.remove('open')}
document.getElementById('lbX').addEventListener('click',close);
document.getElementById('lbP').addEventListener('click',function(){show(idx-1)});
document.getElementById('lbN').addEventListener('click',function(){show(idx+1)});
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();closeVm()}if(!lb.classList.contains('open'))return;if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
var tx=null;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)show(idx+(dx<0?1:-1));tx=null});

/* --- Contact --- */
document.getElementById('contactForm').addEventListener('submit',function(ev){
 ev.preventDefault();var g=function(i){return document.getElementById(i).value.trim()};var m=document.getElementById('msg');
 if(!g('n')||!/^\S+@\S+\.\S+$/.test(g('e'))){m.textContent='Indiquez votre nom et un e-mail valide.';return}
 var body='Nom : '+g('n')+'\nE-mail : '+g('e')+'\nProjet : '+g('t')+'\nDate : '+(g('d')||'à définir')+'\nLieu : '+(g('l')||'à définir')+'\nBudget : '+g('b')+'\n\n'+g('m');
 location.href='mailto:contact@lmohphotography.com?subject='+encodeURIComponent('Demande '+g('t')+' – '+g('n'))+'&body='+encodeURIComponent(body);
 m.textContent='Votre messagerie s\u2019ouvre avec la demande pré-remplie.';
});
})();
