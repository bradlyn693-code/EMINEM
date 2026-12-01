const CAT_API_KEY = "live_PaA0XuGjhvPCepwdAIHk8LXkDJHjUT6tEjfNzOZTufFWUOeaLMQd9CXkVhTx2gVO";
function toggleSidePanel(){
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('panelOverlay');
  const menuButton = document.getElementById('menuBtn');
  if(!window.matchMedia('(max-width: 1024px)').matches) return;
  const isOpen = sidebar.classList.toggle('open');
  if(overlay) overlay.classList.toggle('active', isOpen);
  if(menuButton) menuButton.setAttribute('aria-expanded', String(isOpen));
}
function toggleMenu(){ toggleSidePanel(); }

function closeSidePanel(){
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('panelOverlay');
  const menuButton = document.getElementById('menuBtn');
  sidebar.classList.remove('open');
  if(overlay) overlay.classList.remove('active');
  if(menuButton) menuButton.setAttribute('aria-expanded', 'false');
}

let allPets = [];

const ORIGIN_MAP = {
  "German Shepherd":"Germany", "Labrador":"Canada", "Golden Retriever":"Scotland",
  "Bulldog":"England", "Poodle":"France", "Beagle":"England", "Rottweiler":"Germany",
  "Husky":"Siberia", "Pug":"China", "Chihuahua":"Mexico", "Boxer":"Germany",
  "Dachshund":"Germany", "Shiba Inu":"Japan", "Corgi":"Wales", "Dalmatian":"Croatia",
  "Great Dane":"Germany", "Border Collie":"Scotland", "Australian Shepherd":"USA",
  "Akita":"Japan", "Maltese":"Malta", "Shih Tzu":"China", "Yorkshire Terrier":"England",
  "Schnauzer":"Germany", "Cocker Spaniel":"England", "Pomeranian":"Germany",
  "French Bulldog":"France", "Samoyed":"Siberia", "Chow Chow":"China",
  "Doberman":"Germany", "Pitbull":"USA", "Saint Bernard":"Switzerland",
  "Basset Hound":"France", "Bloodhound":"Belgium", "Afghan Hound":"Afghanistan",
  "Greyhound":"Egypt", "Whippet":"England", "Belgian Malinois":"Belgium"
};

function getOrigin(breed){
  for(let k in ORIGIN_MAP){
    if(breed.includes(k)) return ORIGIN_MAP[k];
  }
  return "Unknown";
}

let dogList = [
  {breed:"German Shepherd", api:"german/shepherd", desc:"Loyal guard dog, very smart.", price: 432},
  {breed:"Labrador", api:"labrador", desc:"Friendly family dog, loves water.", price: 512},
  {breed:"Golden Retriever", api:"retriever/golden", desc:"Gentle golden coat, great with kids.", price: 678},
  {breed:"Bulldog", api:"bulldog/english", desc:"Calm, stocky, loves sleeping.", price: 310},
  {breed:"Poodle", api:"poodle", desc:"Smart, curly coat, hypoallergenic.", price: 455},
  {breed:"Beagle", api:"beagle", desc:"Small, curious, great nose.", price: 389},
  {breed:"Rottweiler", api:"rottweiler", desc:"Strong confident guard dog.", price: 599},
  {breed:"Husky", api:"husky", desc:"Blue eyes, thick fur, loves running.", price: 640},
  {breed:"Pug", api:"pug", desc:"Small funny wrinkly face.", price: 289},
  {breed:"Chihuahua", api:"chihuahua", desc:"Tiny, big eyes, very loyal.", price: 245},
  {breed:"Boxer", api:"boxer", desc:"Playful, muscular, loves jumping.", price: 520},
  {breed:"Dachshund", api:"dachshund", desc:"Long body, short legs, brave.", price: 350},
  {breed:"Shiba Inu", api:"shiba", desc:"Fox-like, independent, clean.", price: 615},
  {breed:"Corgi", api:"corgi", desc:"Short legs, big smile, herding dog.", price: 480},
  {breed:"Dalmatian", api:"dalmatian", desc:"White with black spots.", price: 530},
  {breed:"Great Dane", api:"dane/great", desc:"Giant gentle dog.", price: 670},
  {breed:"Border Collie", api:"collie/border", desc:"Smartest dog, loves herding.", price: 590},
  {breed:"Australian Shepherd", api:"australian/shepherd", desc:"Blue merle, very active.", price: 610},
  {breed:"Akita", api:"akita", desc:"Loyal Japanese dog.", price: 660},
  {breed:"Maltese", api:"maltese", desc:"Small white fluffy lap dog.", price: 420},
  {breed:"Shih Tzu", api:"shihtzu", desc:"Long hair, sweet face.", price: 375},
  {breed:"Yorkshire Terrier", api:"terrier/yorkshire", desc:"Tiny, silky hair.", price: 495},
  {breed:"Schnauzer", api:"schnauzer/miniature", desc:"Bearded, smart.", price: 365},
  {breed:"Cocker Spaniel", api:"spaniel/cocker", desc:"Long ears, happy.", price: 445},
  {breed:"Pomeranian", api:"pomeranian", desc:"Fluffy orange ball.", price: 560},
  {breed:"French Bulldog", api:"bulldog/french", desc:"Bat ears, funny.", price: 645},
  {breed:"Samoyed", api:"samoyed", desc:"White smiling cloud.", price: 655},
  {breed:"Chow Chow", api:"chow", desc:"Lion-like, blue tongue.", price: 575},
  {breed:"Doberman", api:"doberman", desc:"Sleek black guard dog.", price: 625},
  {breed:"Pitbull", api:"pitbull", desc:"Muscular, loving.", price: 480},
  {breed:"Saint Bernard", api:"stbernard", desc:"Giant rescue dog.", price: 640},
  {breed:"Basset Hound", api:"hound/basset", desc:"Long ears, droopy eyes.", price: 300},
  {breed:"Bloodhound", api:"hound/blood", desc:"Best nose in dogs.", price: 410},
  {breed:"Afghan Hound", api:"hound/afghan", desc:"Long silky hair, elegant.", price: 665},
  {breed:"Greyhound", api:"greyhound/italian", desc:"Fastest dog, slim.", price: 540},
  {breed:"Whippet", api:"whippet", desc:"Small greyhound.", price: 390},
  {breed:"Bull Terrier", api:"terrier/bull", desc:"Egg head, playful.", price: 475},
  {breed:"Fox Terrier", api:"terrier/fox", desc:"Wiry, energetic.", price: 360},
  {breed:"Jack Russell", api:"terrier/russell", desc:"Tiny, hyper, smart.", price: 330},
  {breed:"Scottish Terrier", api:"terrier/scottish", desc:"Black beard dog.", price: 410},
  {breed:"Westie", api:"terrier/westhighland", desc:"White fluffy terrier.", price: 520},
  {breed:"Lhasa Apso", api:"lhasa", desc:"Long hair, royal dog.", price: 440},
  {breed:"Pekingese", api:"pekinese", desc:"Lion dog, flat face.", price: 295},
  {breed:"Bichon Frise", api:"bichon/frise", desc:"White curly cloud.", price: 510},
  {breed:"Cavalier King Charles", api:"cavalier", desc:"Royal companion.", price: 580},
  {breed:"Papillon", api:"papillon", desc:"Butterfly ears.", price: 355},
  {breed:"Basenji", api:"basenji", desc:"Doesn't bark, yodels.", price: 470},
  {breed:"Weimaraner", api:"weimaraner", desc:"Silver grey hunter.", price: 600},
  {breed:"Vizsla", api:"vizsla", desc:"Golden hunter.", price: 505},
  {breed:"Brittany", api:"spaniel/brittany", desc:"Orange hunting dog.", price: 465},
  {breed:"Bernese Mountain Dog", api:"mountain/bernese", desc:"Big fluffy mountain dog.", price: 648},
  {breed:"Newfoundland", api:"newfoundland", desc:"Giant gentle water dog.", price: 632},
  {breed:"Alaskan Malamute", api:"malamute", desc:"Strong sled dog.", price: 618},
  {breed:"Cane Corso", api:"cane/corso", desc:"Powerful Italian guard dog.", price: 590},
  {breed:"Belgian Malinois", api:"malinois", desc:"Smart police dog.", price: 605},
  {breed:"German Shorthaired Pointer", api:"pointer/german", desc:"Active hunting dog.", price: 475},
  {breed:"English Springer Spaniel", api:"spaniel/english", desc:"Happy spaniel hunter.", price: 425},
  {breed:"Irish Setter", api:"setter/irish", desc:"Red silky coat.", price: 545},
  {breed:"Gordon Setter", api:"setter/gordon", desc:"Black and tan setter.", price: 560},
  {breed:"English Setter", api:"setter/english", desc:"Elegant white setter.", price: 535},
  {breed:"Australian Cattle Dog", api:"cattledog/australian", desc:"Tough herding dog.", price: 398},
  {breed:"Shetland Sheepdog", api:"sheepdog/shetland", desc:"Mini collie, smart.", price: 415},
  {breed:"Old English Sheepdog", api:"sheepdog/english", desc:"Shaggy fluffy dog.", price: 570},
  {breed:"Border Terrier", api:"terrier/border", desc:"Small scruffy terrier.", price: 315},
  {breed:"Airedale Terrier", api:"terrier/airedale", desc:"King of terriers.", price: 485},
  {breed:"Irish Terrier", api:"terrier/irish", desc:"Red bearded terrier.", price: 375},
  {breed:"Kerry Blue Terrier", api:"terrier/kerryblue", desc:"Blue curly terrier.", price: 455},
  {breed:"Miniature Pinscher", api:"pinscher/miniature", desc:"Tiny fearless dog.", price: 268},
  {breed:"Boston Terrier", api:"terrier/boston", desc:"Tuxedo dog, friendly.", price: 340},
  {breed:"Havanese", api:"havanese", desc:"Silky Cuban lap dog.", price: 395},
  {breed:"Toy Poodle", api:"poodle/toy", desc:"Tiny smart poodle.", price: 430},
  {breed:"Miniature Schnauzer", api:"schnauzer/miniature", desc:"Bearded mini dog.", price: 385},
  {breed:"Keeshond", api:"keeshond", desc:"Fluffy smiling dog.", price: 445},
  {breed:"Norwegian Elkhound", api:"elkhound/norwegian", desc:"Grey hunting dog.", price: 520},
  {breed:"Finnish Spitz", api:"spitz/finnish", desc:"Fox-like barking dog.", price: 360},
  {breed:"Japanese Spitz", api:"spitz/japanese", desc:"White fluffy spitz.", price: 405},
  {breed:"American Eskimo Dog", api:"eskimo", desc:"White fluffy smart dog.", price: 465},
  {breed:"Leonberger", api:"leonberger", desc:"Giant gentle lion dog.", price: 670},
  {breed:"Tibetan Mastiff", api:"mastiff/tibetan", desc:"Giant fluffy guard dog.", price: 678},
  {breed:"Bullmastiff", api:"mastiff/bull", desc:"Big calm guard dog.", price: 585},
];
let puppyNames = ["Max","Bella","Luna","Rocky","Daisy","Cooper","Milo","Lola","Buddy","Ruby","Teddy","Rosie","Bear","Molly","Leo","Poppy","Zeus","Willow","Duke","Ivy","Archie","Nala","Oscar","Coco"];
let puppyPrices = [780,965,1380,490,1350,480,1780,650,1460,1370,1500,1360,790,1280,1510,380,1490,350,430,1320,680,1660,1440,980];

let catList = [
  {breed:"Persian", code:"pers", desc:"Long fluffy fur, calm.", price: 385},
  {breed:"Siamese", code:"siam", desc:"Blue eyes, talkative.", price: 320},
  {breed:"Maine Coon", code:"mcoo", desc:"Big gentle giant.", price: 425},
  {breed:"British Shorthair", code:"bsho", desc:"Round grey face.", price: 360},
  {breed:"Bengal", code:"beng", desc:"Leopard spots.", price: 410},
  {breed:"Ragdoll", code:"ragd", desc:"Floppy, blue eyes.", price: 395},
  {breed:"Sphynx", code:"sphy", desc:"Hairless, warm.", price: 400},
  {breed:"Scottish Fold", code:"sfol", desc:"Folded ears.", price: 375},
  {breed:"Russian Blue", code:"rblu", desc:"Silver blue fur.", price: 340},
  {breed:"Abyssinian", code:"abys", desc:"Ticked coat, active.", price: 295},
  {breed:"Birman", code:"birm", desc:"White gloves, blue eyes.", price: 310},
  {breed:"Bombay", code:"bomb", desc:"Black panther look.", price: 285},
  {breed:"Devon Rex", code:"drex", desc:"Big ears, curly.", price: 330},
  {breed:"Cornish Rex", code:"crex", desc:"Wavy coat.", price: 275},
  {breed:"American Shorthair", code:"asho", desc:"Classic tabby.", price: 240},
  {breed:"Oriental", code:"orie", desc:"Slim, big ears.", price: 260},
  {breed:"Turkish Angora", code:"tang", desc:"White silky.", price: 365},
  {breed:"Norwegian Forest", code:"norw", desc:"Fluffy forest cat.", price: 390},
  {breed:"Siberian", code:"sibe", desc:"Thick triple coat.", price: 405},
  {breed:"Manx", code:"manx", desc:"No tail.", price: 225},
  {breed:"Burmese", code:"burm", desc:"Golden eyes, loving.", price: 305},
  {breed:"Tonkinese", code:"tonk", desc:"Mink coat, playful.", price: 315},
  {breed:"Balinese", code:"bali", desc:"Long hair Siamese.", price: 345},
  {breed:"Himalayan", code:"hima", desc:"Persian + Siamese mix.", price: 380},
  {breed:"Exotic Shorthair", code:"esho", desc:"Short hair Persian.", price: 350},
  {breed:"Munchkin", code:"munc", desc:"Short legs, cute.", price: 415},
  {breed:"Savannah", code:"sava", desc:"Tall wild hybrid cat.", price: 430},
  {breed:"Chartreux", code:"char", desc:"Blue grey, smiling cat.", price: 325},
  {breed:"Egyptian Mau", code:"emau", desc:"Spotted, fast cat.", price: 335},
  {breed:"Japanese Bobtail", code:"jbob", desc:"Short pom tail.", price: 210},
  {breed:"Korat", code:"kora", desc:"Silver blue, lucky cat.", price: 250},
  {breed:"Singapura", code:"sing", desc:"Tiny, big eyes.", price: 195},
  {breed:"Somali", code:"soma", desc:"Long hair Abyssinian.", price: 290},
  {breed:"American Curl", code:"acur", desc:"Curled ears.", price: 270},
  {breed:"Havana Brown", code:"hbro", desc:"Brown, green eyes.", price: 300},
  {breed:"LaPerm", code:"lperm", desc:"Curly coat cat.", price: 235},
  {breed:"Ocicat", code:"ocic", desc:"Spotted wild look.", price: 355},
  {breed:"Snowshoe", code:"snow", desc:"White feet, Siamese.", price: 265},
  {breed:"Toyger", code:"toyg", desc:"Mini tiger cat.", price: 420},
  {breed:"Turkish Van", code:"tvan", desc:"Loves water, white.", price: 370},
  {breed:"Javanese", code:"java", desc:"Long hair Oriental.", price: 280},
  {breed:"Nebelung", code:"nebe", desc:"Long blue coat.", price: 320},
  {breed:"Ragamuffin", code:"raga", desc:"Big cuddly cat.", price: 400},
  {breed:"Peterbald", code:"peter", desc:"Slim hairless cat.", price: 360},
];
// === LOAD REAL CAT IMAGES WITH API KEY ===
async function loadCatImagesFromAPI() {
  for (const cat of catList) {
    try {
      const res = await fetch(`https://api.thecatapi.com/v1/images/search?breed_ids=${cat.code}&limit=5`, {
        headers: { "x-api-key": CAT_API_KEY }
      });
      const data = await res.json();
      if (data && data.length > 0) {
        cat.images = data.map(d => d.url);
        cat.image = cat.images[0];
      }
    } catch(e) { console.log("fail", cat.breed); }
  }
}
loadCatImagesFromAPI();

let kittenNames = ["Mochi","Simba","Oliver","Lily","Milo","Zoe","Felix","Nala","Oreo","Ginger","Shadow","Pepper","Smokey","Angel","Tiger","Snow","Bella","Lucky","Cleo","Jasper","Misty","Pumpkin","Cookie","Midnight","Chloe","Ash"];
let kittenPrices = [780,1220,1200,1160,1190,1140,1210,670,1150,1180,990,1700,1990,1600,1220,1250,1240,1700,1190,1210,1160,1180,1200,170,1190,1150];

function parrotFallbackImage(bodyColor, accentColor){
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="#f3f3f3"/><ellipse cx="390" cy="340" rx="190" ry="145" fill="${bodyColor}"/><circle cx="520" cy="205" r="95" fill="${bodyColor}"/><path d="M600 200l130 45-130 40z" fill="${accentColor}"/><path d="M280 355l-170 145 240-65z" fill="${accentColor}"/><circle cx="550" cy="180" r="12" fill="#222"/></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// === PARROT IMAGES FIXED ONLY - real parrot photos, property renamed img -> image ===
let parrotList = [
  {breed:"African Grey Parrot", price:245, desc:"Intelligent talker, very social and loyal.", image:"https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&q=80", bodyColor:"#808080", accentColor:"#FF0000"},
  {breed:"Blue and Gold Macaw", price:256, desc:"Blue wings, gold chest, playful and loud.", image:"https://images.unsplash.com/photo-1552727451-6f5671e14d83?w=600&q=80", bodyColor:"#0066FF", accentColor:"#FFCC00"},
  {breed:"Budgerigar / Budgie", price:130, desc:"A small, lively and easy to train parrot.", image:"https://images.unsplash.com/photo-1549608276-5786777e6587?w=600&q=80", bodyColor:"#00CC66", accentColor:"#FFFF00"},
  {breed:"Cockatiel", price:145, desc:"Grey cockatiel with orange cheeks, gentle.", image:"https://images.unsplash.com/photo-1522858547137-f1dcec554f55?w=600&q=80", bodyColor:"#999999", accentColor:"#FF9900"},
  {breed:"Amazon Parrot", price:210, desc:"A sociable green parrot, great talker.", image:"https://images.unsplash.com/photo-1591198936750-16d8e15edb9e?w=600&q=80", bodyColor:"#009900", accentColor:"#FF0000"},
  {breed:"Sun Conure", price:198, desc:"A brilliant orange and yellow conure.", image:"https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=600&q=80", bodyColor:"#FF9900", accentColor:"#FFFF00"},
  {breed:"Lovebird", price:135, desc:"A small, affectionate and colourful parrot.", image:"https://images.unsplash.com/photo-1497206365907-f5e630693df0?w=600&q=80", bodyColor:"#FF3399", accentColor:"#00CCFF"},
  {breed:"White Cockatoo", price:220, desc:"An elegant all-white cockatoo, very cuddly.", image:"https://images.unsplash.com/photo-1500479694472-551d1fb6258d?w=600&q=80", bodyColor:"#FFFFFF", accentColor:"#FFCC00"},
  {breed:"Scarlet Macaw", price:250, desc:"Bright red, yellow and blue large macaw.", image:"https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=600&q=80", bodyColor:"#FF0000", accentColor:"#FFCC00"},
  {breed:"Green Cheeked Conure", price:155, desc:"Playful, quiet and great for families.", image:"https://images.unsplash.com/photo-1535083783855-76ae62b29070?w=600&q=80", bodyColor:"#009900", accentColor:"#FF6600"},
  {breed:"Eclectus Parrot", price:240, desc:"Male is green, female is red, very calm.", image:"https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&q=80", bodyColor:"#00AA00", accentColor:"#FF0000"},
  {breed:"Ringneck Parakeet", price:165, desc:"Green parakeet with a red ring, smart.", image:"https://images.unsplash.com/photo-1480044965905-02098d2cd6a8?w=600&q=80", bodyColor:"#00CC66", accentColor:"#FF0000"},
  {breed:"Quaker Parrot", price:140, desc:"Chatty, funny and loves attention.", image:"https://images.unsplash.com/photo-1470093851219-36c8d0f2a6b9?w=600&q=80", bodyColor:"#00AA00", accentColor:"#00CCFF"},
  {breed:"Caique Parrot", price:185, desc:"Clown of parrots, loves to play and bounce.", image:"https://images.unsplash.com/photo-1444464666168-49d633b86797?w=600&q=80", bodyColor:"#FF9900", accentColor:"#FFFFFF"},
  {breed:"Pionus Parrot", price:195, desc:"Quiet, gentle and easy to keep.", image:"https://images.unsplash.com/photo-1493962853295-0fd70327578a?w=600&q=80", bodyColor:"#0066CC", accentColor:"#FF0000"},
  {breed:"Senegal Parrot", price:170, desc:"Small, calm and good for apartments.", image:"https://images.unsplash.com/photo-1552728090-42d5d5d5d5d5?w=600&q=80", bodyColor:"#009900", accentColor:"#FFCC00"},
  {breed:"Jardine Parrot", price:190, desc:"Orange head, smart and active.", image:"https://images.unsplash.com/photo-1552727451-6f5671e14d83?w=600&q=80", bodyColor:"#FF6600", accentColor:"#009900"},
  {breed:"Meyers Parrot", price:175, desc:"Brown and green, quiet and friendly.", image:"https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&q=80", bodyColor:"#8B4513", accentColor:"#00CC66"},
  {breed:"Hahn's Macaw", price:230, desc:"Smallest macaw, big personality.", image:"https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=600&q=80", bodyColor:"#009900", accentColor:"#FF0000"},
  {breed:"Yellow Naped Amazon", price:225, desc:"Yellow head, excellent talker.", image:"https://images.unsplash.com/photo-1591198936750-16d8e15edb9e?w=600&q=80", bodyColor:"#009900", accentColor:"#FFFF00"},
  {breed:"Double Yellow Head Amazon", price:235, desc:"Bright yellow head, very social.", image:"https://images.unsplash.com/photo-1619468005516-1a8a0a0a0a0a?w=600&q=80", bodyColor:"#009900", accentColor:"#FFFF00"},
  {breed:"Blue Fronted Amazon", price:215, desc:"Blue forehead, playful and talkative.", image:"https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600&q=80", bodyColor:"#009900", accentColor:"#0066FF"},
  {breed:"Red Lored Amazon", price:205, desc:"Red forehead, gentle and funny.", image:"https://images.unsplash.com/photo-1574068468668-a05a11f871da?w=600&q=80", bodyColor:"#009900", accentColor:"#FF0000"},
  {breed:"Galah Cockatoo", price:200, desc:"Pink and grey, very affectionate.", image:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=80", bodyColor:"#FF99CC", accentColor:"#999999"},
  {breed:"Sulphur Crested Cockatoo", price:245, desc:"White with yellow crest, very loud.", image:"https://images.unsplash.com/photo-1444464666168-49d633b86797?w=600&q=80", bodyColor:"#FFFFFF", accentColor:"#FFCC00"},
  {breed:"Major Mitchell Cockatoo", price:252, desc:"Pink and white, beautiful and rare.", image:"https://images.unsplash.com/photo-1605092676920-8ac5ae40c0d8?w=600&q=80", bodyColor:"#FF99CC", accentColor:"#FFFFFF"},
  {breed:"Pineapple Conure", price:150, desc:"Colourful conure, cuddly and sweet.", image:"https://images.unsplash.com/photo-1552727451-6f5671e14d83?w=600&q=80", bodyColor:"#FF9900", accentColor:"#009900"},
  {breed:"Turquoise Conure", price:160, desc:"Blue-green conure, calm and loving.", image:"https://images.unsplash.com/photo-1522858547137-f1dcec554f55?w=600&q=80", bodyColor:"#00CCCC", accentColor:"#009900"},
];
async function fetchWithTimeout(url, timeoutMs = 8000){
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try{
    return await fetch(url, { signal: controller.signal });
  }finally{
    clearTimeout(timeout);
  }
}

const dogFallbackImages = [
  "https://images.dog.ceo/breeds/german-shepherd/n02106662_20711.jpg",
  "https://images.dog.ceo/breeds/german-shepherd/img_20200801_005827_704.jpg",
  "https://images.dog.ceo/breeds/german-shepherd/n02106662_1451.jpg",
  "https://images.dog.ceo/breeds/german-shepherd/n02106662_10858.jpg"
];
function getDogFallbackImages(index){
  return Array.from({length:4}, (_, photoIndex) =>
    `https://placedog.net/500/500?id=${index * 4 + photoIndex + 1}`);
}
const catFallbackImages = [
  "https://cdn2.thecatapi.com/images/avc.jpg",
  "https://cdn2.thecatapi.com/images/eda.jpg",
  "https://cdn2.thecatapi.com/images/77e.jpg",
  "https://cdn2.thecatapi.com/images/MTg5OTI0Ng.jpg"
];
const breedPhotos = new Map();

function getBreedPhotos(key, load){
  if(!breedPhotos.has(key)) breedPhotos.set(key, load());
  return breedPhotos.get(key);
}

async function getDogImages(api, fallbackImages){
  try{
    const response = await fetchWithTimeout(`https://dog.ceo/api/breed/${api}/images/random/4`);
    if(!response.ok) throw new Error(`Dog image API returned ${response.status} for ${api}`);
    const data = await response.json();
    const images = Array.isArray(data.message) ? [...new Set(data.message)] : [];
    if(data.status === "success" && images.length >= 4) return images.slice(0, 4);
    throw new Error(`Dog image API returned fewer than four photos for ${api}`);
  }catch(error){
    console.warn(`Using real-photo fallback for dog breed ${api}:`, error);
    return fallbackImages;
  }
}

async function getCatImages(code){
  try{
    const response = await fetchWithTimeout(`https://api.thecatapi.com/v1/images/search?breed_ids=${encodeURIComponent(code)}&limit=4&mime_types=jpg`);
    if(!response.ok) throw new Error(`Cat image API returned ${response.status} for ${code}`);
    const data = await response.json();
    const images = Array.isArray(data)
      ? [...new Set(data.map(item => item.url).filter(url => /^https:\/\/[^/]+\/.+\.jpg(?:\?.*)?$/i.test(url)))]
      : [];
    if(images.length >= 4) return images.slice(0, 4);
    throw new Error(`Cat image API returned fewer than four JPG photos for ${code}`);
  }catch(error){
    console.warn(`Using real-photo fallback for cat breed ${code}:`, error);
    return catFallbackImages;
  }
}

function handlePetImageError(image){
  if(image.dataset.fallbackApplied) return;
  image.dataset.fallbackApplied = "true";
  const index = Number(image.dataset.petIndex);
  const pet = allPets[index];
  if(pet && (pet.type === "cat" || pet.type === "kitten")){
    image.src = catFallbackImages[0];
  }else if(pet && pet.type === "parrot"){
    image.src = pet.fallbackImage;
  }else if(pet && pet.type === "dog"){
    image.src = pet.fallbackImage;
  }else{
    image.src = dogFallbackImages[0];
  }
}

function loadPets(){
  if(allPets.length) return;
  const imageTasks = [];
  const seenPets = new Set();
  function addPet(pet, getImages){
    const normalizedBreed = pet.breed.toLowerCase().trim() === "budgie"
      ? "budgerigar"
      : pet.breed.toLowerCase().trim();
    const duplicateKey = pet.type === "puppy" || pet.type === "kitten"
      ? `${pet.type}|${normalizedBreed}|${pet.name.toLowerCase().trim()}`
      : `${pet.type}|${normalizedBreed}`;
    if(seenPets.has(duplicateKey)) return;
    seenPets.add(duplicateKey);

    const index = allPets.length;
    allPets.push({...pet, id:`pet-${index + 1}`, images:pet.images.slice(0, 4)});
    if(getImages){
      imageTasks.push(async () => {
        const images = await getImages();
        if(images.length === 4){
          allPets[index].images = images;
          document.querySelectorAll(`[data-pet-index="${index}"]`).forEach((image) => {
            const photoIndex = Number(image.dataset.photoIndex || 0);
            image.dataset.fallbackApplied = "";
            image.src = images[photoIndex] || images[0];
          });
        }
      });
    }
  }

  for(let i=0; i<dogList.length; i++){
    const dog = dogList[i];
    const fallbackImages = getDogFallbackImages(i);
    addPet({
      type:'dog', name:dog.breed, breed:dog.breed, price:dog.price,
      age:(2 + (i%10))+" months", desc:dog.desc, images:fallbackImages,
      fallbackImage:fallbackImages[0]
    }, () => getBreedPhotos(`dog:${dog.api}`, () => getDogImages(dog.api, fallbackImages)));
  }
  for(let i=0; i<24; i++){
    const dog = dogList[i];
    addPet({
      type:'puppy', name:puppyNames[i], breed:dog.breed+" Puppy", price:puppyPrices[i],
      age:(2 + (i%4))+" months", desc:"Baby "+dog.breed+" puppy named "+puppyNames[i]+". "+dog.desc,
      images:dogFallbackImages
    }, () => getBreedPhotos(`dog:${dog.api}`, () => getDogImages(dog.api)));
  }
  for(let i=0; i<catList.length; i++){
    const cat = catList[i];
    addPet({
      type:'cat', name:cat.breed, breed:cat.breed, price:cat.price,
      age:(3 + (i%8))+" months", desc:cat.desc, images:catFallbackImages
    }, () => getBreedPhotos(`cat:${cat.code}`, () => getCatImages(cat.code)));
  }
  for(let i=0; i<26; i++){
    const cat = catList[i % catList.length];
    addPet({
      type:'kitten', name:kittenNames[i], breed:cat.breed+" Kitten", price:kittenPrices[i],
      age:(2 + (i%4))+" months", desc:"Kitten "+kittenNames[i]+" - "+cat.desc,
      images:catFallbackImages
    }, () => getBreedPhotos(`cat:${cat.code}`, () => getCatImages(cat.code)));
  }
  // === PARROT FIX ONLY - use parrot.image (not .img) and set fallbackImage ===
  for(let i=0; i<parrotList.length; i++){
    const parrot = parrotList[i];
    addPet({
      type:'parrot', name:parrot.breed, breed:parrot.breed, price:parrot.price,
      age:(4 + (i%10))+" months", desc:parrot.desc, images:[parrot.image, parrot.image, parrot.image, parrot.image],
      fallbackImage:parrotFallbackImage(parrot.bodyColor, parrot.accentColor)
    });
  }

  for(const type of ["dog", "cat", "kitten", "parrot", "puppy"]){
    const count = document.getElementById(`${type}Count`);
    if(count) count.textContent = allPets.filter(pet => pet.type === type).length;
  }
  showPets('all');

  let nextImageTask = 0;
  const workers = Array.from({length: 6}, async () => {
    while(nextImageTask < imageTasks.length){
      const task = imageTasks[nextImageTask++];
      await task();
    }
  });
  Promise.all(workers).catch((error) => console.error('Pet image loading failed:', error));
}

function showPets(type){
  const list = document.getElementById('petList');
  const title = document.getElementById('pageTitle');
  const filtered = type === 'all' ? allPets : allPets.filter(pet => pet.type === type);
  title.innerText = type === 'all' ? 'All Pets (' + allPets.length + ')' : type.charAt(0).toUpperCase() + type.slice(1) + ' (' + filtered.length + ')';
  list.innerHTML = filtered.map(pet => {
    const index = allPets.indexOf(pet);
    return `
      <div class="card">
        <img src="${pet.images[0]}" loading="lazy" alt="${pet.name}" data-pet-index="${index}" onerror="handlePetImageError(this)">
        <div class="card-body">
          <span class="health">✓ HEALTH CHECKED</span>
          <h3>${pet.name}</h3>
          <p class="age">${pet.age} • ${pet.breed}</p>
          <p class="desc">${pet.desc}</p>
          <div class="price">${formatUsd(pet.price)}</div>
          <button type="button" class="pet-photo-button" onclick="openPetDetails('${pet.id}')">View 4 Photos</button>
          <button type="button" onclick="addToCart('${pet.id}')">🛒 Add to Cart</button>
        </div>
      </div>
    `;
  }).join('');
}

function openPetDetails(petId){
  const pet = allPets.find(item => item.id === petId);
  if(!pet) return;
  let modal = document.getElementById("petDetailModal");
  if(!modal){
    modal = document.createElement("div");
    modal.id = "petDetailModal";
    modal.className = "pet-detail-overlay";
    modal.addEventListener("click", event => {
      if(event.target === modal) modal.remove();
    });
    document.body.appendChild(modal);
  }
  const index = allPets.indexOf(pet);
  modal.innerHTML = `
    <div class="pet-detail-panel" role="dialog" aria-modal="true" aria-label="${pet.name} photos">
      <button type="button" onclick="document.getElementById('petDetailModal').remove()" aria-label="Close photos" style="float:right">Close</button>
      <h2>${pet.name}</h2>
      <img id="petDetailMain" class="pet-detail-main" src="${pet.images[0]}" alt="${pet.name}" data-pet-index="${index}" data-photo-index="0" onerror="handlePetImageError(this)">
      <div class="pet-thumbnails">
        ${pet.images.slice(0, 4).map((image, photoIndex) => `
          <button type="button" class="${photoIndex === 0 ? 'active' : ''}" onclick="selectPetPhoto('${pet.id}', ${photoIndex})" aria-label="Show photo ${photoIndex + 1}">
            <img src="${image}" alt="${pet.name}, photo ${photoIndex + 1}" data-pet-index="${index}" data-photo-index="${photoIndex}" onerror="handlePetImageError(this)">
          </button>
        `).join('')}
      </div>
      <p>${pet.age} • ${pet.breed}</p>
      <div class="price">${formatUsd(pet.price)}</div>
      <button type="button" onclick="addToCart('${pet.id}')">🛒 Add to Cart</button>
    </div>
  `;
}

function selectPetPhoto(petId, photoIndex){
  const pet = allPets.find(item => item.id === petId);
  const modal = document.getElementById("petDetailModal");
  const mainImage = document.getElementById("petDetailMain");
  if(!pet || !modal || !mainImage || !pet.images[photoIndex]) return;
  mainImage.src = pet.images[photoIndex];
  mainImage.dataset.photoIndex = String(photoIndex);
  modal.querySelectorAll(".pet-thumbnails button").forEach((button, index) => {
    button.classList.toggle("active", index === photoIndex);
  });
}

loadPets();

// ===== GOOGLE STYLE SEARCH - MADE FOR YOUR FILE =====

function displaySearchResults(list) {
  let el = document.getElementById("petList");
  let title = document.getElementById("pageTitle");
  title.innerText = "Search Results (" + list.length + ")";
  el.innerHTML = list.map(p => {
    const index = allPets.indexOf(p);
    return `
    <div class="card">
      <img src="${p.images[0]}" loading="lazy" alt="${p.name}" data-pet-index="${index}" onerror="handlePetImageError(this)">
      <div class="card-body">
        <span class="health">✓ HEALTH CHECKED</span>
        <h3>${p.name}</h3>
        <p class="age">${p.age} • ${p.breed}</p>
        <p class="desc">${p.desc}</p>
        <div class="price">${formatUsd(p.price)}</div>
        <button type="button" class="pet-photo-button" onclick="openPetDetails('${p.id}')">View 4 Photos</button>
        <button type="button" onclick="addToCart('${p.id}')">🛒 Add to Cart</button>
      </div>
    </div>
  `;
  }).join("");
}

function selectSuggestion(name){
  document.getElementById("searchInput").value = name;
  document.getElementById("suggestionsBox").innerHTML = "";
  googleSearch();
}
function clearSearch(){
  document.getElementById("searchInput").value = "";
  googleSearch();
}
function feelingLucky(){
  let random = allPets[Math.floor(Math.random()*allPets.length)];
  document.getElementById("searchInput").value = random.name;
  googleSearch();
}
// ===== STEP 2: FAST + ORIGIN + AGE + SMART SEARCH =====

// ===== STEP 4: FIX 0 PETS - WAIT FOR API =====
let _originalLoad = typeof loadPets === 'function' ? loadPets : null;

// Don't let showPets run when empty - wait a bit and retry
let _oldShow = showPets;
let parrotOutOfStockMessage = null;
let pageElementDisplays = new Map();
showPets = function(type){
  if(type === 'parrot'){
    if(!parrotOutOfStockMessage){
      parrotOutOfStockMessage = document.createElement('div');
      parrotOutOfStockMessage.textContent = "OUT OF STOCK!! We'll be back soon with more parrots 🦜🦜";
      parrotOutOfStockMessage.style.cssText = 'position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;background:#fff;font-size:24px;font-weight:bold;';
      parrotOutOfStockMessage.insertAdjacentHTML('afterbegin', '<button onclick="goBackToHome()" style="position:absolute;top:24px;left:24px;padding:10px 24px;background:#ff6b00;color:#fff;border:0;border-radius:8px;font-weight:bold;cursor:pointer;">← Back</button>');
      document.body.appendChild(parrotOutOfStockMessage);
    }
    history.pushState({page:'parrots'}, '', '#parrots');
    if(pageElementDisplays.size === 0){
      Array.from(document.body.children).forEach(element => {
        if(element !== parrotOutOfStockMessage){
          pageElementDisplays.set(element, element.style.display);
          element.style.display = 'none';
        }
      });
    }
    parrotOutOfStockMessage.style.display = 'flex';
    return;
  }
  if(parrotOutOfStockMessage){
    parrotOutOfStockMessage.style.display = 'none';
    pageElementDisplays.forEach((display, element) => { element.style.display = display; });
    pageElementDisplays.clear();
  }
  if(!allPets || allPets.length===0){
    setTimeout(()=>showPets(type), 500);
    let t=document.getElementById("pageTitle");
    if(t) t.innerText="Loading pets... please wait...";
    return;
  }
  _oldShow(type);
};

// After page loads, try again until pets appear
setTimeout(()=>{
  if(allPets && allPets.length>0){
    showPets('all');
  } else {
    // If API failed, reload pets
    if(_originalLoad) _originalLoad();
    setTimeout(()=>showPets('all'), 1500);
  }
}, 1200);

// Fix Home button - show banner again
function goHome(){
  let h=document.getElementById("homePage");
  if(h) h.style.display="block";
  showPets('all');
  window.scrollTo(0,0);
}

// ===== STEP 5: NO DUPLICATES + SMART SEARCH =====

// 1. Remove duplicates - keep only 1 of each pet name
function removeDuplicates(list){
  const seen = new Set();
  return list.filter(p=>{
    const key = `${p.type}|${(p.breed||"").toLowerCase().trim()}|${(p.name||"").toLowerCase().trim()}`;
    if(seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// Clean allPets every time we show
let _show5 = showPets;
showPets = function(type){
  if(allPets && allPets.length>0){

  }
  _show5(type);
};

// 2. Fix    allPets = removeDuplicates(allPets); loadPets - don't load twice
let _load5 = typeof loadPets === 'function' ? loadPets : null;
let _isLoading = false;
if(_load5){
  loadPets = function(){
    if(_isLoading) return;
    _isLoading = true;
    _load5();
    setTimeout(()=>{ _isLoading=false; }, 3000);
  };
}

// 3. NEW SMART SEARCH - searches name, breed, origin, type, description
function googleSearch(){
  let q = document.getElementById("searchInput").value.toLowerCase().trim();
  // also check home banner search if used
  let homeQ = document.getElementById("homeSearch");
  if(!q && homeQ) q = homeQ.value.toLowerCase().trim();
  if(!q){ showPets('all'); return; }

  let words = q.split(" ");
  let results = allPets.filter(p=>{
    let text = ((p.name||"")+" "+(p.breed||"")+" "+(p.origin||"")+" "+(p.type||"")+" "+(p.category||"")+" "+(p.description||"")).toLowerCase();
    return words.every(w=> text.includes(w));
  });

  results = removeDuplicates(results);

  // Show results using your existing display
  if(typeof displayPets === 'function'){
    displayPets(results);
  } else if(typeof renderPets === 'function'){
    renderPets(results);
  } else {
    // fallback - set currentList and call show
    currentList = results;
    let listDiv = document.getElementById("petList");
    if(listDiv) listDiv.innerHTML = "";
    // force showPets to use results
    let oldAll = allPets;
    allPets = results;
    _show5('all');
    allPets = oldAll;
  }

  let t = document.getElementById("pageTitle");
  if(t) t.innerText = `Results for "${q}" (${results.length})`;
  let h = document.getElementById("homePage");
  if(h) h.style.display="none";
  window.scrollTo(0,0);
}

function feelingLucky(){
  if(!allPets || allPets.length===0) return;
  let r = allPets[Math.floor(Math.random()*allPets.length)];
  // show just that one
  let oldAll = allPets;
  allPets = [r];
  _show5('all');
  allPets = oldAll;
}

function formatUsd(amount){
  return Number(amount).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

function getBalance(){
  const balance = Number(localStorage.getItem('userBalance'));
  return Number.isFinite(balance) && balance >= 0 ? balance : 0;
}

function setBalance(value){
  localStorage.setItem('userBalance', Number(value).toFixed(2));
  updateWalletUI();
}

let walletPaymentPending = false;
let cachedPaystackKeyPromise = null;

function getPaystackPublicKey(){
  if(!cachedPaystackKeyPromise){
    cachedPaystackKeyPromise = fetch('/api/config')
      .then(async response => {
        const config = await response.json();
        const key = typeof config.paystackPublicKey === 'string'
          ? config.paystackPublicKey.trim()
          : '';
        if(!response.ok || !/^pk_(test|live)_/.test(key)){
          throw new Error(config.message || 'Payment service is not configured.');
        }
        return key;
      })
      .catch(error => {
        cachedPaystackKeyPromise = null;
        throw error;
      });
  }
  return cachedPaystackKeyPromise;
}

function updateWalletUI(){
  const formattedBalance = formatUsd(getBalance());
  const balanceDisplay = document.getElementById('walletBalanceDisplay');
  if(balanceDisplay) balanceDisplay.textContent = formattedBalance;
  const navBalance = document.getElementById('walletNavBalance');
  if(navBalance) navBalance.textContent = formattedBalance;
}

function showWalletMessage(message, type){
  const element = document.getElementById('wallet-message');
  if(!element) return;
  element.textContent = message;
  element.style.color = type === 'success' ? '#198754' : '#c62828';
}

function openWallet(){
  let modal = document.getElementById('walletModal');
  if(!modal){
    modal = document.createElement('div');
    modal.id = 'walletModal';
    modal.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.6);z-index:999;display:flex;justify-content:center;align-items:center;';
    modal.innerHTML = '<div style="background:white;width:90%;max-width:380px;padding:20px;border-radius:15px;text-align:center;"><h2>💰 My Wallet</h2><p style="font-size:14px;color:#666;">Your USD balance to buy pets</p><div id="walletBalanceDisplay" style="background:#f0f8ff;padding:20px;border-radius:12px;font-size:32px;font-weight:bold;">$0.00</div><br><label for="topupAmount">Top Up Amount (USD)</label><br><input id="topupAmount" type="number" value="10.00" min="0.01" step="0.01" style="padding:12px;width:80%;border-radius:10px;border:1px solid #ccc;text-align:center;font-size:18px;"><br><br><button id="topupButton" type="button" onclick="topUpWallet()" style="width:100%;padding:14px;background:#0ba4db;color:white;border:none;border-radius:10px;font-size:16px;cursor:pointer;">💳 Top Up with Paystack</button><div id="wallet-message" role="status" aria-live="polite" style="min-height:20px;margin:12px 0;font-weight:bold;"></div><p style="font-size:12px;color:#888;">Visa • Mastercard • American Express • Apple Pay</p><button type="button" onclick="closeWallet()" style="background:none;border:none;color:red;cursor:pointer;">Close</button></div>';
    document.body.appendChild(modal);
  }
  updateWalletUI();
  modal.style.display = 'flex';
}

function closeWallet(){
  if(walletPaymentPending){
    showWalletMessage('Complete or cancel the Paystack payment before closing the wallet.', 'error');
    return;
  }
  const modal = document.getElementById('walletModal');
  if(modal) modal.style.display = 'none';
}

async function topUpWallet(){
  const button = document.getElementById('topupButton');
  const token = localStorage.getItem('token');
  const email = (localStorage.getItem('userEmail') || '').trim().toLowerCase();
  const amount = Number(document.getElementById('topupAmount').value);
  const amountInCents = Math.round(amount * 100);
  if(!token){
    showWalletMessage('Please log in before topping up your wallet.', 'error');
    return;
  }
  if(!Number.isFinite(amount) || amount <= 0 || !Number.isSafeInteger(amountInCents) || amountInCents < 1){
    showWalletMessage('Enter a USD amount greater than $0.00.', 'error');
    return;
  }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    showWalletMessage('Please log in with a valid email address.', 'error');
    return;
  }
  if(!window.PaystackPop || typeof window.PaystackPop.setup !== 'function'){
    showWalletMessage('Paystack failed to load. Check internet and refresh.', 'error');
    return;
  }

  button.disabled = true;
  walletPaymentPending = true;
  showWalletMessage('Preparing secure payment...', 'error');
  try{
    const paystackPublicKey = await getPaystackPublicKey();

    let paymentCompleted = false;
    const reference = window.crypto?.randomUUID
      ? `pets-${window.crypto.randomUUID()}`
      : `pets-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const handler = window.PaystackPop.setup({
      key: paystackPublicKey,
      email,
      amount: amountInCents,
      currency: 'USD',
      ref: reference,
      callback: function(response) {
        paymentCompleted = true;
        showWalletMessage('Verifying payment...', 'error');
        (async () => {
          try{
            const verifyResponse = await fetch('/api/wallet/verify', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
              },
              body: JSON.stringify({ reference: response.reference })
            });
            const data = await verifyResponse.json();
            if(!verifyResponse.ok || !data.success) {
              throw new Error(data.message || data.error || 'Payment verification failed.');
            }
            setBalance(data.balance);
            const user = JSON.parse(localStorage.getItem('user') || '{}');
            user.balance = Number(data.balance);
            localStorage.setItem('user', JSON.stringify(user));
            showWalletMessage(`Top-up successful! New balance: ${formatUsd(data.balance)}`, 'success');
          }catch(error){
            showWalletMessage(error.message || 'Payment verification failed.', 'error');
          }finally{
            walletPaymentPending = false;
            button.disabled = false;
          }
        })();

      },
      onClose: () => {
        if(!paymentCompleted){
          walletPaymentPending = false;
          showWalletMessage('Payment cancelled.', 'error');
          button.disabled = false;
        }
      }
    });
    showWalletMessage('', 'error');
    handler.openIframe();
  }catch(error){
    walletPaymentPending = false;
    showWalletMessage(error.message || 'Could not start payment.', 'error');
    button.disabled = false;
  }
}

let cart = [];
function addToCart(petId){
  const pet = allPets.find(p => p.id === petId);
  if(!pet) return alert("Pet not found");
  cart.push(pet);
  updateCartUI();
  openCart();
}
function updateCartUI(){
  document.getElementById('cartCount').innerText = cart.length;
  const total = cart.reduce((s,p)=> s + Number(p.price), 0);
  document.getElementById('cartTotal').innerText = formatUsd(total);
  document.getElementById('cartItems').innerHTML = cart.length===0 ? "<p>Cart is empty</p>" : cart.map((p,i)=>`<div style="display:flex;justify-content:space-between;padding:10px 0"><span>${p.name} - ${formatUsd(p.price)}</span><button onclick="removeFromCart(${i})">❌</button></div>`).join('');
  const btn = document.getElementById('checkoutBtn');
  const info = document.getElementById('balanceInfo');
  if(btn && info){
    if(cart.length===0){ btn.disabled=true; info.innerText=""; }
    else if(getBalance() < total){ btn.disabled=true; btn.style.background="#ccc"; info.innerText=`❌ Not enough balance. Need ${formatUsd(total)}, you have ${formatUsd(getBalance())}. Top up first.`; info.style.color="red"; }
    else { btn.disabled=false; btn.style.background="#ff6b00"; info.innerText=`✅ Enough balance. After paying you will remain with ${formatUsd(getBalance()-total)}`; info.style.color="green"; }
  }
}
function removeFromCart(i){ cart.splice(i,1); updateCartUI(); }
function openCart(){ document.getElementById('cartDrawer').style.display='block'; updateCartUI(); }
function closeCart(){ document.getElementById('cartDrawer').style.display='none'; }
function checkout(){
  const total = cart.reduce((s,p)=> s + Number(p.price), 0);
  if(cart.length===0) return alert("Cart empty");
  if(getBalance() < total){ alert(`❌ Cannot buy. Need ${formatUsd(total)}, you have ${formatUsd(getBalance())}. Top up first.`); closeCart(); openWallet(); return; }
  setBalance(getBalance() - total);
  updateWalletUI(); updateCartUI();
  alert(`🎉 Order successful! Paid ${formatUsd(total)} from wallet.`);
  cart=[]; updateCartUI(); closeCart();
}

  // ===== STEP 2: PAY NOW - CREATE ORDER =====
function payNow(country) {
  const name = document.getElementById("custName") ? document.getElementById("custName").value.trim() : "";
  const code = document.getElementById("phoneCode") ? document.getElementById("phoneCode").value : "";
  const phone = document.getElementById("custPhone") ? document.getElementById("custPhone").value.trim() : "";
  const email = document.getElementById("custEmail") ? document.getElementById("custEmail").value.trim() : "";const address = document.getElementById("custAddress") ? document.getElementById("custAddress").value : "";
  const msg = document.getElementById("orderMessage");
  country = country || document.getElementById("country")?.value || "";
  if(cart.length === 0){
    if(msg){ msg.style.color = "red"; msg.textContent = "Cart is empty"; }
    return;
  }
  const total = cart.reduce((s, p) => s + Number(p.price || 0), 0);
  if(getBalance() < total){
    if(msg){ msg.style.color = "red"; msg.textContent = "Top up wallet!"; }
    return;
  }
  if (!country || !address || !phone || !email) {
    if (msg) { msg.style.color = "red"; msg.innerText = "Please select a country and enter your address, phone, and email."; }
    return;
  }
  setBalance(getBalance() - total);
  if (typeof updateWalletUI === "function") updateWalletUI();
  const fullPhone = code + phone;

  if (msg) {
    msg.style.color = "green";
    msg.innerText = `Order Started for ${country}! We'll notify you on ${fullPhone}. Thank you!`;
  }

  // Clear cart if it exists
  try {
    if (typeof cart !== "undefined") { cart = []; }
    if (typeof updateCartUI === "function") updateCartUI();
    if (typeof renderCart === "function") renderCart();
    localStorage.removeItem("cart");
  } catch(e) {}

  alert(`Order Started for ${country}! We'll notify you on ${fullPhone}`);
}

// ===== COUNTRY SELECTOR =====
document.addEventListener("DOMContentLoaded", () => {

const countries = [
  // AFRICA
  {n:"Algeria", d:"+213", c:"DZ", r:"Africa"},
  {n:"Angola", d:"+244", c:"AO", r:"Africa"},
  {n:"Benin", d:"+229", c:"BJ", r:"Africa"},
  {n:"Botswana", d:"+267", c:"BW", r:"Africa"},
  {n:"Burkina Faso", d:"+226", c:"BF", r:"Africa"},
  {n:"Burundi", d:"+257", c:"BI", r:"Africa"},
  {n:"Cabo Verde", d:"+238", c:"CV", r:"Africa"},
  {n:"Cameroon", d:"+237", c:"CM", r:"Africa"},
  {n:"Central African Republic", d:"+236", c:"CF", r:"Africa"},
  {n:"Chad", d:"+235", c:"TD", r:"Africa"},
  {n:"Comoros", d:"+269", c:"KM", r:"Africa"},
  {n:"Congo", d:"+242", c:"CG", r:"Africa"},
  {n:"Congo, DR", d:"+243", c:"CD", r:"Africa"},
  {n:"Djibouti", d:"+253", c:"DJ", r:"Africa"},
  {n:"Egypt", d:"+20", c:"EG", r:"Africa"},
  {n:"Equatorial Guinea", d:"+240", c:"GQ", r:"Africa"},
  {n:"Eritrea", d:"+291", c:"ER", r:"Africa"},
  {n:"Eswatini", d:"+268", c:"SZ", r:"Africa"},
  {n:"Ethiopia", d:"+251", c:"ET", r:"Africa"},
  {n:"Gabon", d:"+241", c:"GA", r:"Africa"},
  {n:"Gambia", d:"+220", c:"GM", r:"Africa"},
  {n:"Ghana", d:"+233", c:"GH", r:"Africa"},
  {n:"Guinea", d:"+224", c:"GN", r:"Africa"},
  {n:"Guinea-Bissau", d:"+245", c:"GW", r:"Africa"},
  {n:"Ivory Coast", d:"+225", c:"CI", r:"Africa"},
  {n:"Kenya", d:"+254", c:"KE", r:"Africa"},
  {n:"Lesotho", d:"+266", c:"LS", r:"Africa"},
  {n:"Liberia", d:"+231", c:"LR", r:"Africa"},
  {n:"Libya", d:"+218", c:"LY", r:"Africa"},
  {n:"Madagascar", d:"+261", c:"MG", r:"Africa"},
  {n:"Malawi", d:"+265", c:"MW", r:"Africa"},
  {n:"Mali", d:"+223", c:"ML", r:"Africa"},
  {n:"Mauritania", d:"+222", c:"MR", r:"Africa"},
  {n:"Mauritius", d:"+230", c:"MU", r:"Africa"},
  {n:"Morocco", d:"+212", c:"MA", r:"Africa"},
  {n:"Mozambique", d:"+258", c:"MZ", r:"Africa"},
  {n:"Namibia", d:"+264", c:"NA", r:"Africa"},
  {n:"Niger", d:"+227", c:"NE", r:"Africa"},
  {n:"Nigeria", d:"+234", c:"NG", r:"Africa"},
  {n:"Rwanda", d:"+250", c:"RW", r:"Africa"},
  {n:"Sao Tome & Principe", d:"+239", c:"ST", r:"Africa"},
  {n:"Senegal", d:"+221", c:"SN", r:"Africa"},
  {n:"Seychelles", d:"+248", c:"SC", r:"Africa"},
  {n:"Sierra Leone", d:"+232", c:"SL", r:"Africa"},
  {n:"Somalia", d:"+252", c:"SO", r:"Africa"},
  {n:"South Africa", d:"+27", c:"ZA", r:"Africa"},
  {n:"South Sudan", d:"+211", c:"SS", r:"Africa"},
  {n:"Sudan", d:"+249", c:"SD", r:"Africa"},
  {n:"Tanzania", d:"+255", c:"TZ", r:"Africa"},
  {n:"Togo", d:"+228", c:"TG", r:"Africa"},
  {n:"Tunisia", d:"+216", c:"TN", r:"Africa"},
  {n:"Uganda", d:"+256", c:"UG", r:"Africa"},
  {n:"Zambia", d:"+260", c:"ZM", r:"Africa"},
  {n:"Zimbabwe", d:"+263", c:"ZW", r:"Africa"},
  // ASIA
  {n:"Afghanistan", d:"+93", c:"AF", r:"Asia"},
  {n:"Armenia", d:"+374", c:"AM", r:"Asia"},
  {n:"Azerbaijan", d:"+994", c:"AZ", r:"Asia"},
  {n:"Bahrain", d:"+973", c:"BH", r:"Asia"},
  {n:"Bangladesh", d:"+880", c:"BD", r:"Asia"},
  {n:"Bhutan", d:"+975", c:"BT", r:"Asia"},
  {n:"Brunei", d:"+673", c:"BN", r:"Asia"},
  {n:"Cambodia", d:"+855", c:"KH", r:"Asia"},
  {n:"China", d:"+86", c:"CN", r:"Asia"},
  {n:"Cyprus", d:"+357", c:"CY", r:"Asia"},
  {n:"Georgia", d:"+995", c:"GE", r:"Asia"},
  {n:"India", d:"+91", c:"IN", r:"Asia"},
  {n:"Indonesia", d:"+62", c:"ID", r:"Asia"},
  {n:"Iran", d:"+98", c:"IR", r:"Asia"},
  {n:"Iraq", d:"+964", c:"IQ", r:"Asia"},
  {n:"Israel", d:"+972", c:"IL", r:"Asia"},
  {n:"Japan", d:"+81", c:"JP", r:"Asia"},
  {n:"Jordan", d:"+962", c:"JO", r:"Asia"},
  {n:"Kazakhstan", d:"+7", c:"KZ", r:"Asia"},
  {n:"Kuwait", d:"+965", c:"KW", r:"Asia"},
  {n:"Kyrgyzstan", d:"+996", c:"KG", r:"Asia"},
  {n:"Laos", d:"+856", c:"LA", r:"Asia"},
  {n:"Lebanon", d:"+961", c:"LB", r:"Asia"},
  {n:"Malaysia", d:"+60", c:"MY", r:"Asia"},
  {n:"Maldives", d:"+960", c:"MV", r:"Asia"},
  {n:"Mongolia", d:"+976", c:"MN", r:"Asia"},
  {n:"Myanmar", d:"+95", c:"MM", r:"Asia"},
  {n:"Nepal", d:"+977", c:"NP", r:"Asia"},
  {n:"North Korea", d:"+850", c:"KP", r:"Asia"},
  {n:"Oman", d:"+968", c:"OM", r:"Asia"},
  {n:"Pakistan", d:"+92", c:"PK", r:"Asia"},
  {n:"Palestine", d:"+970", c:"PS", r:"Asia"},
  {n:"Philippines", d:"+63", c:"PH", r:"Asia"},
  {n:"Qatar", d:"+974", c:"QA", r:"Asia"},
  {n:"Saudi Arabia", d:"+966", c:"SA", r:"Asia"},
  {n:"Singapore", d:"+65", c:"SG", r:"Asia"},
  {n:"South Korea", d:"+82", c:"KR", r:"Asia"},
  {n:"Sri Lanka", d:"+94", c:"LK", r:"Asia"},
  {n:"Syria", d:"+963", c:"SY", r:"Asia"},
  {n:"Taiwan", d:"+886", c:"TW", r:"Asia"},
  {n:"Tajikistan", d:"+992", c:"TJ", r:"Asia"},
  {n:"Thailand", d:"+66", c:"TH", r:"Asia"},
  {n:"Timor-Leste", d:"+670", c:"TL", r:"Asia"},
  {n:"Turkey", d:"+90", c:"TR", r:"Asia"},
  {n:"Turkmenistan", d:"+993", c:"TM", r:"Asia"},
  {n:"UAE", d:"+971", c:"AE", r:"Asia"},
  {n:"Uzbekistan", d:"+998", c:"UZ", r:"Asia"},
  {n:"Vietnam", d:"+84", c:"VN", r:"Asia"},
  {n:"Yemen", d:"+967", c:"YE", r:"Asia"},
  // EUROPE
  {n:"Albania", d:"+355", c:"AL", r:"Europe"},
  {n:"Andorra", d:"+376", c:"AD", r:"Europe"},
  {n:"Austria", d:"+43", c:"AT", r:"Europe"},
  {n:"Belarus", d:"+375", c:"BY", r:"Europe"},
  {n:"Belgium", d:"+32", c:"BE", r:"Europe"},
  {n:"Bosnia & Herzegovina", d:"+387", c:"BA", r:"Europe"},
  {n:"Bulgaria", d:"+359", c:"BG", r:"Europe"},
  {n:"Croatia", d:"+385", c:"HR", r:"Europe"},
  {n:"Czech Republic", d:"+420", c:"CZ", r:"Europe"},
  {n:"Denmark", d:"+45", c:"DK", r:"Europe"},
  {n:"Estonia", d:"+372", c:"EE", r:"Europe"},
  {n:"Finland", d:"+358", c:"FI", r:"Europe"},
  {n:"France", d:"+33", c:"FR", r:"Europe"},
  {n:"Germany", d:"+49", c:"DE", r:"Europe"},
  {n:"Greece", d:"+30", c:"GR", r:"Europe"},
  {n:"Hungary", d:"+36", c:"HU", r:"Europe"},
  {n:"Iceland", d:"+354", c:"IS", r:"Europe"},
  {n:"Ireland", d:"+353", c:"IE", r:"Europe"},
  {n:"Italy", d:"+39", c:"IT", r:"Europe"},
  {n:"Kosovo", d:"+383", c:"XK", r:"Europe"},
  {n:"Latvia", d:"+371", c:"LV", r:"Europe"},
  {n:"Liechtenstein", d:"+423", c:"LI", r:"Europe"},
  {n:"Lithuania", d:"+370", c:"LT", r:"Europe"},
  {n:"Luxembourg", d:"+352", c:"LU", r:"Europe"},
  {n:"Malta", d:"+356", c:"MT", r:"Europe"},
  {n:"Moldova", d:"+373", c:"MD", r:"Europe"},
  {n:"Monaco", d:"+377", c:"MC", r:"Europe"},
  {n:"Montenegro", d:"+382", c:"ME", r:"Europe"},
  {n:"Netherlands", d:"+31", c:"NL", r:"Europe"},
  {n:"North Macedonia", d:"+389", c:"MK", r:"Europe"},
  {n:"Norway", d:"+47", c:"NO", r:"Europe"},
  {n:"Poland", d:"+48", c:"PL", r:"Europe"},
  {n:"Portugal", d:"+351", c:"PT", r:"Europe"},
  {n:"Romania", d:"+40", c:"RO", r:"Europe"},
  {n:"Russia", d:"+7", c:"RU", r:"Europe"},
  {n:"San Marino", d:"+378", c:"SM", r:"Europe"},
  {n:"Serbia", d:"+381", c:"RS", r:"Europe"},
  {n:"Slovakia", d:"+421", c:"SK", r:"Europe"},
  {n:"Slovenia", d:"+386", c:"SI", r:"Europe"},
  {n:"Spain", d:"+34", c:"ES", r:"Europe"},
  {n:"Sweden", d:"+46", c:"SE", r:"Europe"},
  {n:"Switzerland", d:"+41", c:"CH", r:"Europe"},
  {n:"Ukraine", d:"+380", c:"UA", r:"Europe"},
  {n:"United Kingdom", d:"+44", c:"GB", r:"Europe"},
  {n:"Vatican City", d:"+379", c:"VA", r:"Europe"},
  // NORTH AMERICA
  {n:"Antigua & Barbuda", d:"+1", c:"AG", r:"America"},
  {n:"Bahamas", d:"+1", c:"BS", r:"America"},
  {n:"Barbados", d:"+1", c:"BB", r:"America"},
  {n:"Belize", d:"+501", c:"BZ", r:"America"},
  {n:"Canada", d:"+1", c:"CA", r:"America"},
  {n:"Costa Rica", d:"+506", c:"CR", r:"America"},
  {n:"Cuba", d:"+53", c:"CU", r:"America"},
  {n:"Dominica", d:"+1", c:"DM", r:"America"},
  {n:"Dominican Republic", d:"+1", c:"DO", r:"America"},
  {n:"El Salvador", d:"+503", c:"SV", r:"America"},
  {n:"Grenada", d:"+1", c:"GD", r:"America"},
  {n:"Guatemala", d:"+502", c:"GT", r:"America"},
  {n:"Haiti", d:"+509", c:"HT", r:"America"},
  {n:"Honduras", d:"+504", c:"HN", r:"America"},
  {n:"Jamaica", d:"+1", c:"JM", r:"America"},
  {n:"Mexico", d:"+52", c:"MX", r:"America"},
  {n:"Nicaragua", d:"+505", c:"NI", r:"America"},
  {n:"Panama", d:"+507", c:"PA", r:"America"},
  {n:"St Kitts & Nevis", d:"+1", c:"KN", r:"America"},
  {n:"St Lucia", d:"+1", c:"LC", r:"America"},
  {n:"St Vincent & Grenadines", d:"+1", c:"VC", r:"America"},
  {n:"Trinidad & Tobago", d:"+1", c:"TT", r:"America"},
  {n:"USA", d:"+1", c:"US", r:"America"},
  // SOUTH AMERICA
  {n:"Argentina", d:"+54", c:"AR", r:"South America"},
  {n:"Bolivia", d:"+591", c:"BO", r:"South America"},
  {n:"Brazil", d:"+55", c:"BR", r:"South America"},
  {n:"Chile", d:"+56", c:"CL", r:"South America"},
  {n:"Colombia", d:"+57", c:"CO", r:"South America"},
  {n:"Ecuador", d:"+593", c:"EC", r:"South America"},
  {n:"Guyana", d:"+592", c:"GY", r:"South America"},
  {n:"Paraguay", d:"+595", c:"PY", r:"South America"},
  {n:"Peru", d:"+51", c:"PE", r:"South America"},
  {n:"Suriname", d:"+597", c:"SR", r:"South America"},
  {n:"Uruguay", d:"+598", c:"UY", r:"South America"},
  {n:"Venezuela", d:"+58", c:"VE", r:"South America"},
  // AUSTRALIA / OCEANIA
  {n:"Australia", d:"+61", c:"AU", r:"Australia"},
  {n:"Fiji", d:"+679", c:"FJ", r:"Australia"},
  {n:"Kiribati", d:"+686", c:"KI", r:"Australia"},
  {n:"Marshall Islands", d:"+692", c:"MH", r:"Australia"},
  {n:"Micronesia", d:"+691", c:"FM", r:"Australia"},
  {n:"Nauru", d:"+674", c:"NR", r:"Australia"},
  {n:"New Zealand", d:"+64", c:"NZ", r:"Australia"},
  {n:"Palau", d:"+680", c:"PW", r:"Australia"},
  {n:"Papua New Guinea", d:"+675", c:"PG", r:"Australia"},
  {n:"Samoa", d:"+685", c:"WS", r:"Australia"},
  {n:"Solomon Islands", d:"+677", c:"SB", r:"Australia"},
  {n:"Tonga", d:"+676", c:"TO", r:"Australia"},
  {n:"Tuvalu", d:"+688", c:"TV", r:"Australia"},
  {n:"Vanuatu", d:"+678", c:"VU", r:"Australia"},
  {n:"United States", d:"+1", c:"US", r:"America"},
  {n:"Anguilla", d:"+1 264", c:"AI", r:"America"},
  {n:"Aruba", d:"+297", c:"AW", r:"America"},
  {n:"Bermuda", d:"+1 441", c:"BM", r:"America"},
  {n:"Bonaire, Sint Eustatius and Saba", d:"+599", c:"BQ", r:"America"},
  {n:"British Indian Ocean Territory", d:"+246", c:"IO", r:"Africa"},
  {n:"British Virgin Islands", d:"+1 284", c:"VG", r:"America"},
  {n:"Cayman Islands", d:"+1 345", c:"KY", r:"America"},
  {n:"Christmas Island", d:"+61", c:"CX", r:"Australia"},
  {n:"Cocos (Keeling) Islands", d:"+61", c:"CC", r:"Australia"},
  {n:"Cook Islands", d:"+682", c:"CK", r:"Australia"},
  {n:"Curacao", d:"+599", c:"CW", r:"America"},
  {n:"Falkland Islands", d:"+500", c:"FK", r:"South America"},
  {n:"Faroe Islands", d:"+298", c:"FO", r:"Europe"},
  {n:"French Guiana", d:"+594", c:"GF", r:"South America"},
  {n:"French Polynesia", d:"+689", c:"PF", r:"Australia"},
  {n:"Gibraltar", d:"+350", c:"GI", r:"Europe"},
  {n:"Greenland", d:"+299", c:"GL", r:"America"},
  {n:"Guadeloupe", d:"+590", c:"GP", r:"America"},
  {n:"Guam", d:"+1 671", c:"GU", r:"Australia"},
  {n:"Guernsey", d:"+44 1481", c:"GG", r:"Europe"},
  {n:"Hong Kong", d:"+852", c:"HK", r:"Asia"},
  {n:"Isle of Man", d:"+44 1624", c:"IM", r:"Europe"},
  {n:"Jersey", d:"+44 1534", c:"JE", r:"Europe"},
  {n:"Macao", d:"+853", c:"MO", r:"Asia"},
  {n:"Martinique", d:"+596", c:"MQ", r:"America"},
  {n:"Mayotte", d:"+262", c:"YT", r:"Africa"},
  {n:"Montserrat", d:"+1 664", c:"MS", r:"America"},
  {n:"New Caledonia", d:"+687", c:"NC", r:"Australia"},
  {n:"Niue", d:"+683", c:"NU", r:"Australia"},
  {n:"Norfolk Island", d:"+672", c:"NF", r:"Australia"},
  {n:"Northern Mariana Islands", d:"+1 670", c:"MP", r:"Australia"},
  {n:"Puerto Rico", d:"+1 787", c:"PR", r:"America"},
  {n:"Reunion", d:"+262", c:"RE", r:"Africa"},
  {n:"Saint Barthelemy", d:"+590", c:"BL", r:"America"},
  {n:"Saint Helena", d:"+290", c:"SH", r:"Africa"},
  {n:"Saint Martin", d:"+590", c:"MF", r:"America"},
  {n:"Sint Maarten", d:"+1 721", c:"SX", r:"America"},
  {n:"Tokelau", d:"+690", c:"TK", r:"Australia"},
  {n:"Turks and Caicos Islands", d:"+1 649", c:"TC", r:"America"},
  {n:"US Virgin Islands", d:"+1 340", c:"VI", r:"America"},
  {n:"Wallis and Futuna", d:"+681", c:"WF", r:"Australia"},
  {n:"Western Sahara", d:"+212", c:"EH", r:"Africa"},
  {n:"Antarctica", d:"+672", c:"AQ", r:"Antarctica"}
];
countries.sort((a,b)=>a.n.localeCompare(b.n));
const countrySelect = document.getElementById("country");
if (countrySelect) {
  countries.forEach(country => {
    const option = document.createElement("option");
    option.value = country.n;
    option.textContent = country.n;
    countrySelect.appendChild(option);
  });

  const savedCountry = localStorage.getItem("selectedCountry");
  const initialCountry = savedCountry === "UK" ? "United Kingdom" : savedCountry;
  if (countries.some(country => country.n === initialCountry)) {
    countrySelect.value = initialCountry;
  }

  countrySelect.addEventListener("change", () => {
    const country = countries.find(item => item.n === countrySelect.value);
    if (!country) return;
    localStorage.setItem("selectedCountry", country.n);
    document.getElementById("phoneCode").value = country.d;
    document.getElementById("shippingCountry").textContent = country.n;
  });

  if (countrySelect.value) countrySelect.dispatchEvent(new Event("change"));
}
});

document.getElementById('menuBtn').addEventListener('click', toggleSidePanel);
document.getElementById('closeSidebarBtn').addEventListener('click', toggleSidePanel);
document.getElementById('panelOverlay').addEventListener('click', toggleSidePanel);
document.getElementById('sidebar').querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if(window.matchMedia('(max-width: 1024px)').matches) closeSidePanel();
  });
});
document.getElementById('signOutBtn').addEventListener('click', function() {
  localStorage.removeItem('token');
  localStorage.removeItem('userEmail');
  localStorage.removeItem('user');
  localStorage.removeItem('userBalance');
  localStorage.removeItem('loggedIn');
  localStorage.removeItem('isLoggedIn');
  window.location.href = 'index.html';
});

let installPromptEvent = null;
const installAppButton = document.getElementById("installAppBtn");
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPromptEvent = event;
});
installAppButton.addEventListener("click", async () => {
  if(!installPromptEvent){
    alert("To install manually, open the Chrome menu and choose Add to Home screen or Install app.");
    return;
  }
  const promptEvent = installPromptEvent;
  await promptEvent.prompt();
  await promptEvent.userChoice;
  installPromptEvent = null;
});
window.addEventListener("appinstalled", () => {
  installPromptEvent = null;
  installAppButton.hidden = true;
});

if("serviceWorker" in navigator){
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js")
      .catch(error => console.error("Service worker registration failed:", error));
  });
}

window.addEventListener("load", () => {
  getPaystackPublicKey().catch(error => console.warn("Paystack configuration prefetch failed:", error));
});
// --- INSTALL APP - LOGIN PAGE ---
let deferredPrompt = null;
const installWrap = document.getElementById('installWrap');
const installBtn = document.getElementById('installBtn');
const installHelp = document.getElementById('installHelp');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (installWrap) installWrap.style.display = 'block';
});

if (installBtn) {
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    if (installWrap) installWrap.style.display = 'none';
  });
}

window.addEventListener('appinstalled', () => {
  if (installWrap) installWrap.style.display = 'none';
});

const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
if (isIOS && installWrap && installHelp && installBtn) {
  installWrap.style.display = 'block';
  installBtn.style.display = 'none';
  installHelp.style.display = 'block';
}

// ===== BOOKED PETS - DEPOSIT 50% FEATURE - ADDED ONLY AT BOTTOM, NOTHING ABOVE TOUCHED =====
function getBookedPets(){ try{ return JSON.parse(localStorage.getItem('bookedPets')||'[]'); }catch(e){ return []; } }
function saveBookedPets(list){ localStorage.setItem('bookedPets', JSON.stringify(list)); }

function depositHalfToBook(){
  const msg = document.getElementById('orderMessage');
  if(!cart || cart.length === 0){
    if(msg){ msg.style.color='red'; msg.textContent='Cart is empty'; }
    return;
  }
  let total = 0;
  cart.forEach(item=>{ total += Number(item.price||0); });
  let totalDeposit = total * 0.5;
  let wallet = getBalance();
  if(wallet < totalDeposit){
    if(msg){ msg.style.color='red'; msg.textContent='Deposit 50% to book'; }
    return;
  }
  setBalance(wallet - totalDeposit);
  let booked = getBookedPets();
  let custName = document.getElementById('custName') ? document.getElementById('custName').value : '';
  let custAddress = document.getElementById('custAddress') ? document.getElementById('custAddress').value : '';
  let custPhone = document.getElementById('custPhone') ? document.getElementById('custPhone').value : '';
  let custEmail = document.getElementById('custEmail') ? document.getElementById('custEmail').value : '';
  cart.forEach(item=>{
    let price = Number(item.price||0);
    let deposit = price * 0.5;
    let img = '';
    if(item.images && item.images[0]) img = item.images[0];
    else if(item.image) img = item.image;
    booked.push({
      name: item.name || item.breed || 'Pet',
      breed: item.breed || item.name || 'Pet',
      price: price,
      image: img, img: img,
      amountPaid: deposit,
      paid: deposit,
      depositPaid: deposit,
      remaining: price - deposit,
      totalPaid: deposit,
      status: 'deposit',
      paymentType: 'deposit',
      custName: custName, custAddress: custAddress, custPhone: custPhone, custEmail: custEmail
    });
  });
  saveBookedPets(booked);
  cart = [];
  updateCartUI();
  if(msg){ msg.style.color='green'; msg.textContent='Pet Booked with 50% deposit! Pay remaining 50% in Booked Pets to complete.'; }
  showBookedPets();
}
function showBookedPets(){
  const page = document.getElementById('bookedPetsPage');
  if(page) page.style.display = 'block';
  // close sidebar using YOUR existing function
  if(typeof closeSidePanel === 'function') closeSidePanel();
  const ov = document.getElementById('panelOverlay'); if(ov) ov.classList.remove('show');
  const cd = document.getElementById('cartDrawer'); if(cd) cd.style.display='none';
  renderBookedPets();
}
function closeBookedPets(){ const page = document.getElementById('bookedPetsPage'); if(page) page.style.display = 'none'; }
function completeBookedPayment(){
  const booked = getBookedPets();
  const msg = document.getElementById('bookedMsg');
  if(!booked.length) return;
  const remaining = booked.reduce((sum, pet) => sum + Number(pet.price || 0) * 0.5, 0);
  if(getBalance() < remaining){
    if(msg){ msg.style.color='red'; msg.textContent='Top up to complete full payment'; }
    return;
  }
  setBalance(getBalance() - remaining);
  saveBookedPets([]);
  renderBookedPets();
  if(msg){ msg.style.color='green'; msg.textContent="Order shipped we'll notify you upon delivery ✅"; }
}
function renderBookedPets(){
  const listEl = document.getElementById('bookedList');
  if(!listEl) return;
  let booked = getBookedPets();
  let payFullPriceButton = document.getElementById('payFullPriceBtn');
  if(!payFullPriceButton){
    payFullPriceButton = document.createElement('button');
    payFullPriceButton.id = 'payFullPriceBtn';
    payFullPriceButton.type = 'button';
    payFullPriceButton.textContent = 'Pay Full Price';
    payFullPriceButton.style.cssText = 'display:none;margin:12px auto;padding:10px 24px;background:#ff6b00;color:#fff;border:0;border-radius:8px;font-weight:bold;cursor:pointer;';
    payFullPriceButton.onclick = completeBookedPayment;
    const page = document.getElementById('bookedPetsPage');
    if(page) page.insertBefore(payFullPriceButton, listEl);
  }
  payFullPriceButton.style.display = booked.length ? 'block' : 'none';
  if(!booked.length){ listEl.innerHTML = '<p style="text-align:center;">No booked pets yet.</p>'; return; }
  listEl.innerHTML = booked.map(p=>{
    let img = p.image ? '<img src="'+p.image+'" style="width:100%;height:150px;object-fit:cover;border-radius:10px;">' : '<div style="font-size:50px;text-align:center;">🐶</div>';
    return '<div style="background:#fff;padding:12px;border-radius:12px;box-shadow:0 2px 8px #ddd;">' + img + '<h3 style="margin:8px 0 4px;">'+p.name+'</h3>' + '<p style="margin:2px 0;">Total Price: '+formatUsd(Number(p.price))+'</p>' + '<p style="margin:2px 0;">Paid: '+formatUsd(Number(p.paid))+'</p>' + '<p style="margin:2px 0;font-weight:bold;">Remaining: '+formatUsd(Number(p.remaining))+'</p>' + '<p style="margin:2px 0;">Status: '+p.status+'</p></div>';
  }).join('');
}
  
// FIX ONLY: Your old updateCartUI disabled orange button when balance < FULL total.
// For deposit we only need 50%, so re-enable it after original function runs.
// This does NOT edit updateCartUI above, it just adds a wrapper at bottom.
(function(){
  const _origUpdateCartUI = updateCartUI;
  updateCartUI = function(){
    _origUpdateCartUI();
    try{
      const btn = document.getElementById('checkoutBtn');
      const info = document.getElementById('balanceInfo');
      if(btn) btn.disabled = false;
      if(btn && info && cart && cart.length){
        const total = cart.reduce((s,p)=> s + Number(p.price||0), 0);
        const need50 = total / 2;
        if(getBalance() >= need50){
          btn.disabled = false;
          btn.style.background = "#ff6b00";
          info.innerText = '✅ Deposit 50% to book: ' + formatUsd(need50) + ' | Your wallet: ' + formatUsd(getBalance());
          info.style.color = "green";
        } else {
          btn.disabled = false;
          btn.style.background = "#ccc";
          info.innerText = '❌ Not enough for deposit. Need ' + formatUsd(need50) + ', you have ' + formatUsd(getBalance()) + '. Top up first.';
          info.style.color = "red";
        }
      }
    }catch(e){}
  };
}
)();

function goBackToHome(){
  goHome();
}

window.addEventListener('popstate', goBackToHome);