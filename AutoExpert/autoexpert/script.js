// Catalogue de démonstration : caractéristiques indicatives, à vérifier selon la finition et le marché.
const cars = [
  // BMW
  ['BMW','Série 1','Compacte','Essence','1.5 L turbo',136,'Automatique','Traction',5.9,5,112000,2025],
  ['BMW','Série 3','Berline','Diesel','2.0 L',190,'Automatique','Propulsion',4.8,5,178000,2025],
  ['BMW','Série 5','Berline','Diesel','2.0 L',197,'Automatique','Propulsion',5.1,5,245000,2025],
  ['BMW','X1','SUV','Essence','1.5 L turbo',136,'Automatique','Traction',6.3,5,169000,2025],
  ['BMW','X3','SUV','Diesel','2.0 L',197,'Automatique','Transmission intégrale',5.8,5,235000,2025],
  // Mercedes-Benz
  ['Mercedes-Benz','Classe A','Compacte','Essence','1.3 L turbo',163,'Automatique','Traction',6.4,5,142000,2025],
  ['Mercedes-Benz','Classe C','Berline','Diesel','2.0 L',200,'Automatique','Propulsion',5.1,5,195000,2025],
  ['Mercedes-Benz','Classe E','Berline','Diesel','2.0 L',197,'Automatique','Propulsion',5.4,5,285000,2025],
  ['Mercedes-Benz','GLA','SUV','Essence','1.3 L turbo',163,'Automatique','Traction',6.7,5,179000,2025],
  ['Mercedes-Benz','GLC','SUV','Diesel','2.0 L',197,'Automatique','Transmission intégrale',5.9,5,245000,2025],
  // Audi
  ['Audi','A3','Compacte','Essence','1.5 L TFSI',150,'Automatique','Traction',5.7,5,145000,2025],
  ['Audi','A4','Berline','Diesel','2.0 L TDI',163,'Automatique','Traction',4.9,5,182000,2024],
  ['Audi','A5','Coupé','Essence','2.0 L TFSI',204,'Automatique','Transmission intégrale',6.5,4,210000,2025],
  ['Audi','Q3','SUV','Diesel','2.0 L TDI',150,'Automatique','Traction',5.6,5,185000,2025],
  ['Audi','Q5','SUV','Diesel','2.0 L TDI',204,'Automatique','Transmission intégrale',6.2,5,265000,2025],
  // Volkswagen
  ['Volkswagen','Polo','Citadine','Essence','1.0 L TSI',95,'Manuelle','Traction',5.4,5,78000,2025],
  ['Volkswagen','Golf 8','Compacte','Essence','1.5 L TSI',150,'Automatique','Traction',5.5,5,112000,2025],
  ['Volkswagen','T-Roc','SUV','Essence','1.5 L TSI',150,'Automatique','Traction',6.0,5,132000,2025],
  ['Volkswagen','Tiguan','SUV','Diesel','2.0 L TDI',150,'Automatique','Traction',5.7,5,158000,2025],
  ['Volkswagen','Passat','Berline','Hybride rechargeable','1.5 L eHybrid',204,'Automatique','Traction',1.0,5,205000,2025],
  // Peugeot
  ['Peugeot','208','Citadine','Essence','1.2 L PureTech',100,'Manuelle','Traction',5.2,5,79000,2025],
  ['Peugeot','2008','SUV','Essence','1.2 L PureTech',130,'Automatique','Traction',6.0,5,105000,2025],
  ['Peugeot','308','Compacte','Diesel','1.5 L BlueHDi',130,'Automatique','Traction',4.9,5,112000,2025],
  ['Peugeot','3008','SUV','Hybride','1.2 L Hybrid',136,'Automatique','Traction',5.6,5,139000,2025],
  ['Peugeot','5008','SUV','Hybride','1.2 L Hybrid',136,'Automatique','Traction',5.8,7,165000,2025],
  // Toyota
  ['Toyota','Yaris','Citadine','Hybride','1.5 L Hybrid',116,'Automatique','Traction',3.8,5,82000,2025],
  ['Toyota','Corolla','Berline','Hybride','1.8 L Hybrid',140,'Automatique','Traction',4.5,5,105000,2025],
  ['Toyota','C-HR','SUV','Hybride','1.8 L Hybrid',140,'Automatique','Traction',4.8,5,128000,2025],
  ['Toyota','RAV4','SUV','Hybride','2.5 L Hybrid',218,'Automatique','Transmission intégrale',5.8,5,169000,2025],
  ['Toyota','Land Cruiser','SUV','Diesel','2.8 L',204,'Automatique','Transmission intégrale',10.2,7,420000,2025],
  // Renault
  ['Renault','Clio','Citadine','Essence','1.0 L TCe',90,'Manuelle','Traction',5.2,5,69000,2025],
  ['Renault','Captur','SUV','Essence','1.3 L TCe',140,'Automatique','Traction',6.1,5,92000,2025],
  ['Renault','Arkana','SUV','Hybride','1.6 L E-Tech',145,'Automatique','Traction',4.8,5,119000,2025],
  ['Renault','Austral','SUV','Hybride','1.2 L E-Tech',200,'Automatique','Traction',4.7,5,155000,2025],
  ['Renault','Mégane E-Tech','Compacte','Électrique','Électrique',220,'Automatique','Traction',0,5,155000,2025],
  // Hyundai
  ['Hyundai','i20','Citadine','Essence','1.0 L T-GDi',100,'Manuelle','Traction',5.3,5,72000,2025],
  ['Hyundai','Kona','SUV','Hybride','1.6 L Hybrid',141,'Automatique','Traction',4.8,5,115000,2025],
  ['Hyundai','Tucson','SUV','Hybride','1.6 L T-GDi Hybrid',230,'Automatique','Traction',5.7,5,148000,2025],
  ['Hyundai','Santa Fe','SUV','Hybride','1.6 L T-GDi Hybrid',215,'Automatique','Transmission intégrale',6.5,7,235000,2025],
  // Kia
  ['Kia','Picanto','Citadine','Essence','1.0 L',67,'Manuelle','Traction',5.1,5,59000,2025],
  ['Kia','Stonic','SUV','Essence','1.0 L T-GDi',100,'Manuelle','Traction',5.7,5,79000,2025],
  ['Kia','Sportage','SUV','Hybride','1.6 L T-GDi Hybrid',230,'Automatique','Traction',5.5,5,145000,2025],
  ['Kia','Sorento','SUV','Hybride','1.6 L T-GDi Hybrid',230,'Automatique','Transmission intégrale',6.7,7,225000,2025],
  ['Kia','EV6','SUV','Électrique','Électrique',229,'Automatique','Propulsion',0,5,235000,2025],
  // Dacia
  ['Dacia','Sandero','Citadine','Essence','1.0 L TCe',90,'Manuelle','Traction',5.3,5,52000,2025],
  ['Dacia','Duster','SUV','Essence','1.3 L TCe',130,'Manuelle','Traction',6.5,5,79000,2025],
  ['Dacia','Jogger','Familiale','Essence','1.0 L TCe',110,'Manuelle','Traction',6.0,7,85000,2025],
  // Porsche
  ['Porsche','911','Coupé','Essence','3.0 L biturbo',388,'Automatique','Propulsion',10.5,4,650000,2025],
  ['Porsche','Macan','SUV','Essence','2.0 L turbo',265,'Automatique','Transmission intégrale',9.8,5,360000,2025],
  ['Porsche','Cayenne','SUV','Essence','3.0 L V6 turbo',353,'Automatique','Transmission intégrale',10.8,5,480000,2025],
  ['Porsche','Taycan','Berline','Électrique','Électrique',408,'Automatique','Propulsion',0,4,490000,2025],
  // Tesla
  ['Tesla','Model 3','Berline','Électrique','Électrique',283,'Automatique','Propulsion',0,5,185000,2025],
  ['Tesla','Model Y','SUV','Électrique','Électrique',299,'Automatique','Propulsion',0,5,205000,2025],
  ['Tesla','Model S','Berline','Électrique','Électrique',670,'Automatique','Transmission intégrale',0,5,390000,2025],
  // Ford
  ['Ford','Puma','SUV','Essence','1.0 L EcoBoost',125,'Manuelle','Traction',5.5,5,89000,2025],
  ['Ford','Focus','Compacte','Essence','1.0 L EcoBoost',125,'Manuelle','Traction',5.7,5,98000,2025],
  ['Ford','Kuga','SUV','Hybride rechargeable','2.5 L PHEV',225,'Automatique','Traction',1.4,5,155000,2025],
  ['Ford','Ranger','Pick-up','Diesel','2.0 L EcoBlue',170,'Automatique','Transmission intégrale',8.3,5,195000,2025],
  // Modèles complémentaires pour atteindre 5 modèles par marque
  ['Hyundai','i30','Compacte','Essence','1.5 L T-GDi',140,'Automatique','Traction',5.8,5,105000,2025],
  ['Porsche','Panamera','Berline','Hybride rechargeable','2.9 L V6 E-Hybrid',470,'Automatique','Transmission intégrale',2.0,5,520000,2025],
  ['Ford','Mustang','Coupé','Essence','5.0 L V8',446,'Automatique','Propulsion',12.0,4,265000,2025],
  ['Dacia','Spring','Citadine','Électrique','Électrique',65,'Automatique','Traction',0,4,59000,2025],
  ['Dacia','Bigster','SUV','Hybride','1.8 L Hybrid',155,'Automatique','Traction',4.7,5,119000,2025],
  ['Tesla','Model X','SUV','Électrique','Électrique',670,'Automatique','Transmission intégrale',0,7,425000,2025],
  ['Tesla','Cybertruck','Pick-up','Électrique','Électrique',600,'Automatique','Transmission intégrale',0,5,395000,2025],

  // Citroën
  ['Citroën','C3','Citadine','Essence','1.2 L Turbo',100,'Manuelle','Traction',5.6,5,72000,2025],
  ['Citroën','C3 Aircross','SUV','Essence','1.2 L Turbo',130,'Automatique','Traction',6.2,5,99000,2025],
  ['Citroën','C4','Compacte','Essence','1.2 L Turbo',130,'Automatique','Traction',5.8,5,108000,2025],
  ['Citroën','C5 Aircross','SUV','Hybride','1.2 L Hybrid',136,'Automatique','Traction',5.5,5,145000,2025],
  ['Citroën','Berlingo','Familiale','Diesel','1.5 L BlueHDi',130,'Manuelle','Traction',5.5,7,115000,2025],
  // Opel
  ['Opel','Corsa','Citadine','Essence','1.2 L Turbo',100,'Manuelle','Traction',5.4,5,75000,2025],
  ['Opel','Astra','Compacte','Essence','1.2 L Turbo',130,'Automatique','Traction',5.6,5,112000,2025],
  ['Opel','Mokka','SUV','Essence','1.2 L Turbo',130,'Automatique','Traction',6.1,5,105000,2025],
  ['Opel','Grandland','SUV','Hybride rechargeable','1.6 L PHEV',195,'Automatique','Traction',1.3,5,165000,2025],
  ['Opel','Combo','Familiale','Diesel','1.5 L Diesel',130,'Manuelle','Traction',5.7,7,112000,2025],
  // Fiat
  ['Fiat','500','Citadine','Hybride','1.0 L Hybrid',70,'Manuelle','Traction',4.7,4,62000,2025],
  ['Fiat','Panda','Citadine','Hybride','1.0 L Hybrid',70,'Manuelle','Traction',4.8,5,57000,2025],
  ['Fiat','Tipo','Berline','Diesel','1.6 L Multijet',130,'Manuelle','Traction',4.7,5,89000,2024],
  ['Fiat','500X','SUV','Essence','1.0 L FireFly',120,'Manuelle','Traction',6.0,5,99000,2024],
  ['Fiat','600','SUV','Hybride','1.2 L Hybrid',136,'Automatique','Traction',4.8,5,108000,2025],
  // Nissan
  ['Nissan','Micra','Citadine','Essence','1.0 L IG-T',92,'Manuelle','Traction',5.2,5,69000,2024],
  ['Nissan','Juke','SUV','Essence','1.0 L DIG-T',114,'Manuelle','Traction',5.8,5,95000,2025],
  ['Nissan','Qashqai','SUV','Hybride','1.3 L Mild Hybrid',158,'Automatique','Traction',6.3,5,139000,2025],
  ['Nissan','X-Trail','SUV','Hybride','1.5 L e-Power',204,'Automatique','Transmission intégrale',6.4,7,195000,2025],
  ['Nissan','Leaf','Compacte','Électrique','Électrique',150,'Automatique','Traction',0,5,125000,2024],
  // Honda
  ['Honda','Jazz','Citadine','Hybride','1.5 L e:HEV',122,'Automatique','Traction',4.6,5,92000,2025],
  ['Honda','Civic','Berline','Hybride','2.0 L e:HEV',184,'Automatique','Traction',4.7,5,135000,2025],
  ['Honda','HR-V','SUV','Hybride','1.5 L e:HEV',131,'Automatique','Traction',5.4,5,128000,2025],
  ['Honda','CR-V','SUV','Hybride','2.0 L e:HEV',184,'Automatique','Transmission intégrale',5.9,5,185000,2025],
  ['Honda','ZR-V','SUV','Hybride','2.0 L e:HEV',184,'Automatique','Traction',5.7,5,159000,2025],
  // Mazda
  ['Mazda','Mazda 2','Citadine','Essence','1.5 L Skyactiv-G',90,'Manuelle','Traction',5.0,5,76000,2025],
  ['Mazda','Mazda 3','Compacte','Essence','2.0 L Skyactiv-G',150,'Automatique','Traction',6.2,5,118000,2025],
  ['Mazda','CX-30','SUV','Essence','2.0 L Skyactiv-G',150,'Automatique','Traction',6.5,5,132000,2025],
  ['Mazda','CX-5','SUV','Essence','2.0 L Skyactiv-G',165,'Automatique','Transmission intégrale',7.1,5,159000,2025],
  ['Mazda','CX-60','SUV','Hybride rechargeable','2.5 L PHEV',327,'Automatique','Transmission intégrale',1.5,5,245000,2025],
  // Volvo
  ['Volvo','EX30','SUV','Électrique','Électrique',272,'Automatique','Propulsion',0,5,155000,2025],
  ['Volvo','XC40','SUV','Hybride','2.0 L Mild Hybrid',197,'Automatique','Transmission intégrale',7.1,5,175000,2025],
  ['Volvo','XC60','SUV','Hybride rechargeable','2.0 L T8 PHEV',455,'Automatique','Transmission intégrale',1.0,5,265000,2025],
  ['Volvo','XC90','SUV','Hybride rechargeable','2.0 L T8 PHEV',455,'Automatique','Transmission intégrale',1.2,7,345000,2025],
  ['Volvo','S60','Berline','Hybride','2.0 L Mild Hybrid',197,'Automatique','Transmission intégrale',6.7,5,185000,2024],
  // Škoda
  ['Škoda','Fabia','Citadine','Essence','1.0 L TSI',110,'Automatique','Traction',5.2,5,79000,2025],
  ['Škoda','Scala','Compacte','Essence','1.5 L TSI',150,'Automatique','Traction',5.5,5,99000,2025],
  ['Škoda','Octavia','Berline','Diesel','2.0 L TDI',150,'Automatique','Traction',4.8,5,125000,2025],
  ['Škoda','Karoq','SUV','Essence','1.5 L TSI',150,'Automatique','Traction',6.2,5,139000,2025],
  ['Škoda','Kodiaq','SUV','Diesel','2.0 L TDI',193,'Automatique','Transmission intégrale',6.5,7,195000,2025],
  // SEAT
  ['SEAT','Ibiza','Citadine','Essence','1.0 L TSI',110,'Manuelle','Traction',5.1,5,76000,2025],
  ['SEAT','Leon','Compacte','Essence','1.5 L TSI',150,'Automatique','Traction',5.6,5,108000,2025],
  ['SEAT','Arona','SUV','Essence','1.0 L TSI',110,'Manuelle','Traction',5.5,5,92000,2025],
  ['SEAT','Ateca','SUV','Essence','1.5 L TSI',150,'Automatique','Traction',6.4,5,132000,2025],
  ['SEAT','Tarraco','SUV','Diesel','2.0 L TDI',150,'Automatique','Traction',5.8,7,169000,2024],
  // MINI
  ['MINI','Cooper','Citadine','Essence','1.5 L turbo',156,'Automatique','Traction',5.9,4,125000,2025],
  ['MINI','Cooper S','Citadine','Essence','2.0 L turbo',204,'Automatique','Traction',6.1,4,145000,2025],
  ['MINI','Countryman','SUV','Essence','1.5 L turbo',170,'Automatique','Traction',6.5,5,169000,2025],
  ['MINI','Aceman','SUV','Électrique','Électrique',184,'Automatique','Traction',0,5,165000,2025],
  ['MINI','Clubman','Familiale','Essence','2.0 L turbo',178,'Automatique','Transmission intégrale',6.8,5,158000,2024],
  // Jeep
  ['Jeep','Avenger','SUV','Électrique','Électrique',156,'Automatique','Traction',0,5,145000,2025],
  ['Jeep','Renegade','SUV','Essence','1.3 L turbo',150,'Automatique','Traction',6.7,5,132000,2024],
  ['Jeep','Compass','SUV','Hybride rechargeable','1.3 L 4xe',240,'Automatique','Transmission intégrale',2.0,5,175000,2025],
  ['Jeep','Wrangler','Tout-terrain','Essence','2.0 L turbo',272,'Automatique','Transmission intégrale',10.2,5,265000,2025],
  ['Jeep','Grand Cherokee','SUV','Hybride rechargeable','2.0 L 4xe',380,'Automatique','Transmission intégrale',2.9,5,325000,2025],
  // Land Rover
  ['Land Rover','Defender 90','Tout-terrain','Diesel','3.0 L',250,'Automatique','Transmission intégrale',8.8,5,365000,2025],
  ['Land Rover','Defender 110','Tout-terrain','Diesel','3.0 L',300,'Automatique','Transmission intégrale',9.0,5,395000,2025],
  ['Land Rover','Discovery Sport','SUV','Hybride rechargeable','1.5 L PHEV',309,'Automatique','Transmission intégrale',2.0,5,245000,2025],
  ['Land Rover','Range Rover Evoque','SUV','Hybride','1.5 L PHEV',309,'Automatique','Transmission intégrale',1.6,5,255000,2025],
  ['Land Rover','Range Rover Sport','SUV','Hybride rechargeable','3.0 L PHEV',460,'Automatique','Transmission intégrale',2.8,5,520000,2025],
  // Lexus
  ['Lexus','LBX','SUV','Hybride','1.5 L Hybrid',136,'Automatique','Traction',4.5,5,145000,2025],
  ['Lexus','UX','SUV','Hybride','2.0 L Hybrid',199,'Automatique','Traction',5.0,5,165000,2025],
  ['Lexus','NX','SUV','Hybride rechargeable','2.5 L PHEV',309,'Automatique','Transmission intégrale',1.0,5,245000,2025],
  ['Lexus','RX','SUV','Hybride','2.5 L Hybrid',250,'Automatique','Transmission intégrale',6.3,5,295000,2025],
  ['Lexus','ES','Berline','Hybride','2.5 L Hybrid',218,'Automatique','Traction',5.2,5,225000,2025],
  // Chevrolet
  ['Chevrolet','Spark','Citadine','Essence','1.0 L',75,'Manuelle','Traction',5.1,5,55000,2022],
  ['Chevrolet','Aveo','Berline','Essence','1.5 L',98,'Manuelle','Traction',6.0,5,69000,2024],
  ['Chevrolet','Trax','SUV','Essence','1.2 L Turbo',137,'Automatique','Traction',6.5,5,99000,2025],
  ['Chevrolet','Equinox','SUV','Essence','1.5 L Turbo',175,'Automatique','Traction',7.4,5,145000,2025],
  ['Chevrolet','Captiva','SUV','Essence','1.5 L Turbo',150,'Automatique','Traction',7.5,7,125000,2025],
  // BYD
  ['BYD','Dolphin','Compacte','Électrique','Électrique',204,'Automatique','Traction',0,5,105000,2025],
  ['BYD','Atto 3','SUV','Électrique','Électrique',204,'Automatique','Traction',0,5,139000,2025],
  ['BYD','Seal','Berline','Électrique','Électrique',313,'Automatique','Propulsion',0,5,175000,2025],
  ['BYD','Seal U','SUV','Hybride rechargeable','1.5 L DM-i',218,'Automatique','Traction',1.2,5,165000,2025],
  ['BYD','Han','Berline','Électrique','Électrique',517,'Automatique','Transmission intégrale',0,5,245000,2025],
  // MG
  ['MG','MG3','Citadine','Hybride','1.5 L Hybrid+',195,'Automatique','Traction',4.4,5,85000,2025],
  ['MG','ZS','SUV','Essence','1.5 L',106,'Manuelle','Traction',6.6,5,89000,2025],
  ['MG','HS','SUV','Hybride rechargeable','1.5 L PHEV',272,'Automatique','Traction',1.8,5,139000,2025],
  ['MG','4','Compacte','Électrique','Électrique',204,'Automatique','Propulsion',0,5,125000,2025],
  ['MG','Marvel R','SUV','Électrique','Électrique',288,'Automatique','Transmission intégrale',0,5,185000,2024],
  // Suzuki
  ['Suzuki','Swift','Citadine','Hybride','1.2 L Mild Hybrid',82,'Manuelle','Traction',4.6,5,72000,2025],
  ['Suzuki','Baleno','Citadine','Essence','1.5 L',103,'Automatique','Traction',5.4,5,79000,2024],
  ['Suzuki','Vitara','SUV','Hybride','1.4 L Boosterjet',129,'Manuelle','Traction',5.6,5,105000,2025],
  ['Suzuki','S-Cross','SUV','Hybride','1.4 L Boosterjet',129,'Automatique','Transmission intégrale',5.9,5,119000,2025],
  ['Suzuki','Jimny','Tout-terrain','Essence','1.5 L',102,'Manuelle','Transmission intégrale',6.8,4,115000,2025]
].map((v,i)=>({id:i+1,brand:v[0],model:v[1],body:v[2],fuel:v[3],engine:v[4],power:v[5],gearbox:v[6],drive:v[7],consumption:v[8],seats:v[9],price:v[10],year:v[11]}));

const brands=[...new Set(cars.map(c=>c.brand))];
let selected=[],activeBrand='all',imageObserver;
const $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat('fr-TN',{maximumFractionDigits:0}).format(n)+' DT';
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const fuelShort=f=>f==='Hybride rechargeable'?'PHEV':f;

function imageQuery(c){
  const modelAliases={'Série 1':'BMW 1 Series','Série 3':'BMW 3 Series','Série 5':'BMW 5 Series','Classe A':'Mercedes A-Class','Classe C':'Mercedes C-Class','Classe E':'Mercedes E-Class','Mégane E-Tech':'Renault Megane E-Tech','Golf 8':'Volkswagen Golf 8'};
  return modelAliases[c.model]||`${c.brand} ${c.model}`;
}
// Visuel de remplacement clairement identifié : aucune photo d'un autre modèle n'est utilisée.
function fallbackPhoto(c){
  const label=`${c.brand} ${c.model}`.replace(/[&<>"']/g,'');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="720" viewBox="0 0 1200 720"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#172b28"/><stop offset="1" stop-color="#405b52"/></linearGradient></defs><rect width="1200" height="720" fill="url(#g)"/><circle cx="1020" cy="90" r="250" fill="#ffffff" opacity=".04"/><text x="80" y="520" fill="#ffffff" font-family="Arial,sans-serif" font-size="48" font-weight="700">${label}</text><text x="80" y="590" fill="#d7e5dd" font-family="Arial,sans-serif" font-size="25">PHOTO DU MODÈLE NON DISPONIBLE</text></svg>`;
  return {url:'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg),source:'',artist:'Illustration AutoExpert',license:'Illustration originale'};
}
async function fetchCarImage(c){
  const key='ae-image-v3-'+slug(c.brand+'-'+c.model);
  try{const cached=sessionStorage.getItem(key);if(cached){const parsed=JSON.parse(cached);if(parsed?.url)return parsed;}}catch(e){}
  const queries=[`\"${imageQuery(c)}\" car`,`${imageQuery(c)} automobile exterior`,`${c.brand} ${c.model} car model`];
  for(const query of queries){
    const url=`https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=15&prop=imageinfo&iiprop=url%7Cextmetadata&iiurlwidth=1000&format=json&origin=*`;
    try{
      const res=await fetch(url,{mode:'cors'});if(!res.ok)continue;
      const data=await res.json();const pages=Object.values(data.query?.pages||{});
      const bad=/logo|emblem|badge|toy|die.?cast|miniature|wheel|interior|engine|manual|brochure|poster|concept.?art|video|animation/i;
      const tokens=slug(c.model).split('-').filter(t=>t.length>1);
      const ranked=pages.filter(p=>p.thumbnail?.source&&!bad.test(p.title||'')).map(p=>{
        const title=slug(p.title||'');let score=tokens.reduce((n,t)=>n+(title.includes(t)?3:0),0);
        if(title.includes(slug(c.brand)))score+=5;
        if(/front|exterior|side|rear|vehicle|automobile/i.test(title))score+=1;
        const info=p.imageinfo?.[0]||{};const strip=x=>(x||'').replace(/<[^>]*>/g,' ').replace(/&[^;]+;/g,' ').replace(/\s+/g,' ').trim();
        return {url:p.thumbnail.source,score,title:p.title||'',artist:strip(info.extmetadata?.Artist?.value||''),license:strip(info.extmetadata?.LicenseShortName?.value||''),source:info.descriptionurl||''};
      }).sort((a,b)=>b.score-a.score);
      if(ranked.length&&ranked[0].score>=5){sessionStorage.setItem(key,JSON.stringify(ranked[0]));return ranked[0];}
    }catch(e){/* passe à la requête suivante puis à la photo illustrative */}
  }
  return fallbackPhoto(c);
}
function observeImages(){
  if(imageObserver)imageObserver.disconnect();
  imageObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    const img=entry.target;imageObserver.unobserve(img);const c=cars.find(x=>x.id===Number(img.dataset.carId));
    fetchCarImage(c).then(photo=>{if(photo){img.src=photo.url;img.referrerPolicy='no-referrer';img.onerror=()=>{img.src=fallbackPhoto(c).url;img.onerror=null;img.closest('.car-photo').classList.add('image-fallback');};img.closest('.car-photo').classList.add('image-loaded');if(!photo.source){const note=document.createElement('span');note.className='photo-credit-link';note.textContent='Photo exacte non trouvée';img.closest('.car-photo').appendChild(note);}if(photo.source){const credit=document.createElement('a');credit.className='photo-credit-link';credit.href=photo.source;credit.target='_blank';credit.rel='noopener';credit.textContent=photo.artist||'Wikimedia Commons';credit.title=`Source : ${photo.artist||'Wikimedia Commons'} · ${photo.license||'Licence à vérifier'}`;credit.onclick=e=>e.stopPropagation();img.closest('.car-photo').appendChild(credit);}}else{img.remove();img.closest('.car-photo').classList.add('image-fallback');}});
  }),{rootMargin:'250px'});
  document.querySelectorAll('img[data-car-id]').forEach(img=>imageObserver.observe(img));
}
function init(){
  $('brandStat').textContent=brands.length;$('modelStat').textContent=cars.length;
  brands.forEach(b=>{
    $('brandFilter').add(new Option(b,b));
    $('brandChips').insertAdjacentHTML('beforeend',`<button class="chip" data-brand="${b}">${b}</button>`);
    $('brandRail').insertAdjacentHTML('beforeend',`<button class="brand-tile" data-brand="${b}"><strong>${b}</strong><span>${cars.filter(c=>c.brand===b).length} modèles</span></button>`);
  });
  renderCars();
  $('brandChips').addEventListener('click',e=>{const b=e.target.closest('[data-brand]');if(b)selectBrand(b.dataset.brand)});
  $('brandRail').addEventListener('click',e=>{const b=e.target.closest('[data-brand]');if(b){selectBrand(b.dataset.brand);$('catalogue').scrollIntoView({behavior:'smooth'});}});
  $('brandFilter').addEventListener('change',e=>selectBrand(e.target.value));
  $('searchButton').onclick=renderCars;$('searchInput').addEventListener('input',renderCars);
  $('fuelFilter').onchange=renderCars;$('bodyFilter').onchange=renderCars;$('sortSelect').onchange=renderCars;
  $('resetFilters').onclick=resetFilters;$('resetEmpty').onclick=resetFilters;
  $('clearCompare').onclick=()=>{selected=[];renderCompare();renderCars()};
  $('modalClose').onclick=closeModal;$('carModal').onclick=e=>{if(e.target===$('carModal'))closeModal()};
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
  $('menuToggle').onclick=()=> $('mainNav').classList.toggle('open');
  $('mainNav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>$('mainNav').classList.remove('open')));
}
function selectBrand(brand){activeBrand=brand;$('brandFilter').value=brand;document.querySelectorAll('[data-brand]').forEach(x=>x.classList.toggle('selected',x.classList.contains('chip')&&x.dataset.brand===brand));renderCars();}
function resetFilters(){$('searchInput').value='';$('brandFilter').value='all';$('fuelFilter').value='all';$('bodyFilter').value='all';$('sortSelect').value='name';selectBrand('all');}
function renderCars(){
  const q=$('searchInput').value.trim().toLowerCase(),fuel=$('fuelFilter').value,body=$('bodyFilter').value;
  let list=cars.filter(c=>(activeBrand==='all'||c.brand===activeBrand)&&(fuel==='all'||c.fuel===fuel)&&(body==='all'||c.body===body)&&(`${c.brand} ${c.model} ${c.fuel} ${c.body} ${c.engine}`).toLowerCase().includes(q));
  const sort=$('sortSelect').value;list.sort((a,b)=>sort==='priceAsc'?a.price-b.price:sort==='priceDesc'?b.price-a.price:sort==='power'?b.power-a.power:(a.brand+a.model).localeCompare(b.brand+b.model,'fr'));
  $('resultCount').textContent=list.length;$('emptyState').hidden=!!list.length;$('carGrid').innerHTML=list.map(c=>cardHTML(c)).join('');
  $('catalogueMessage').textContent=`${list.length} modèle${list.length>1?'s':''} affiché${list.length>1?'s':''} sur ${cars.length}.`;
  $('carGrid').querySelectorAll('[data-add]').forEach(b=>b.onclick=e=>{e.stopPropagation();toggleCompare(+b.dataset.add)});
  $('carGrid').querySelectorAll('[data-details]').forEach(b=>b.onclick=e=>{e.stopPropagation();openDetails(+b.dataset.details)});
  $('carGrid').querySelectorAll('.car-card').forEach(card=>card.onclick=()=>openDetails(+card.dataset.id));
  observeImages();
}
function cardHTML(c){
  const fuelLabel=fuelShort(c.fuel),consumption=c.fuel==='Électrique'?'100% électrique':`${String(c.consumption).replace('.',',')} L/100 km`;
  return `<article class="car-card" data-id="${c.id}"><div class="car-photo"><div class="photo-loader">${c.brand.toUpperCase()}<span>${c.model.toUpperCase()}</span></div><img data-car-id="${c.id}" src="${fallbackPhoto(c).url}" alt="${c.brand} ${c.model}" loading="lazy"><span class="car-brand-tag">${c.brand}</span></div><div class="car-info"><div class="model-meta"><span>${c.year} · ${c.body.toUpperCase()}</span><span class="fuel-pill">${fuelLabel}</span></div><h3>${c.brand} ${c.model}</h3><div class="car-specs"><span>⚡ ${c.power} ch</span><span>⚙ ${c.gearbox}</span><span>◉ ${consumption}</span></div><div class="car-price-row"><div class="car-price">${money(c.price)}<small>Prix indicatif</small></div><div class="card-actions"><button class="icon-btn ${selected.includes(c.id)?'added':''}" data-add="${c.id}" title="Ajouter à la comparaison" aria-label="Comparer ${c.model}">⇄</button><button class="icon-btn" data-details="${c.id}" title="Voir la fiche" aria-label="Détails ${c.model}">↗</button></div></div></div></article>`;
}
function toggleCompare(id){if(selected.includes(id)){selected=selected.filter(x=>x!==id);toast('Voiture retirée de la comparaison.');}else if(selected.length>=3){toast('Vous pouvez comparer 3 voitures maximum.');return;}else{selected.push(id);toast('Voiture ajoutée à la comparaison.');}renderCompare();renderCars();}
function renderCompare(){
  const count=selected.length;$('comparePlaceholder').hidden=count>0;$('comparisonWrap').hidden=count===0;$('comparisonWrap').style.display=count?'block':'none';
  document.querySelector('.compare-limit').textContent=`${count} / 3 sélectionnée${count>1?'s':''}`;if(!count)return;
  const chosen=selected.map(id=>cars.find(c=>c.id===id));
  const rows=[['Marque',c=>c.brand],['Modèle',c=>c.model],['Année',c=>c.year],['Catégorie',c=>c.body],['Prix indicatif',c=>money(c.price)],['Motorisation',c=>c.fuel],['Moteur',c=>c.engine],['Puissance',c=>c.power+' ch'],['Boîte de vitesses',c=>c.gearbox],['Transmission',c=>c.drive],['Consommation mixte',c=>c.fuel==='Électrique'?'Électrique':String(c.consumption).replace('.',',')+' L/100 km'],['Nombre de places',c=>c.seats]];
  $('comparisonTable').innerHTML=`<table class="comparison-table"><thead><tr><th>Caractéristiques</th>${chosen.map(c=>`<th>${c.brand} ${c.model}<button class="remove-car" data-remove="${c.id}">Retirer ×</button></th>`).join('')}</tr></thead><tbody>${rows.map(([label,fn])=>`<tr><td>${label}</td>${chosen.map(c=>`<td>${fn(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  $('comparisonTable').querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{selected=selected.filter(x=>x!==+b.dataset.remove);renderCompare();renderCars()});
}
async function openDetails(id){
  const c=cars.find(x=>x.id===id);const photo=await fetchCarImage(c);const image=photo?.url;const consumption=c.fuel==='Électrique'?'100% électrique':String(c.consumption).replace('.',',')+' L/100 km';
  $('modalContent').innerHTML=`${image?`<img class="modal-image" src="${image}" alt="${c.brand} ${c.model}" referrerpolicy="no-referrer">`:`<img class="modal-image" src="${fallbackPhoto(c).url}" alt="${c.brand} ${c.model}">`}${photo?.source?`<div class="image-credit">Photo : <a href="${photo.source}" target="_blank" rel="noopener">${photo.artist||'Wikimedia Commons'}</a> · ${photo.license||'Wikimedia Commons'}</div>`:''}<div class="eyebrow">FICHE TECHNIQUE · ${c.year}</div><h2 id="modalTitle">${c.brand} ${c.model}</h2><p class="modal-sub">${c.body} · ${c.fuel}</p><div class="modal-spec-grid">${[['Puissance',c.power+' ch'],['Motorisation',c.engine],['Boîte de vitesses',c.gearbox],['Transmission',c.drive],['Consommation',consumption],['Places',c.seats+' personnes'],['Année',c.year],['Carrosserie',c.body],['Prix indicatif',money(c.price)]].map(([k,v])=>`<div class="modal-spec"><span>${k}</span><strong>${v}</strong></div>`).join('')}</div><div class="modal-footer"><div class="modal-price">${money(c.price)}<small>Estimation illustrative, non tarif constructeur</small></div><button class="btn btn-primary" id="modalAdd">${selected.includes(c.id)?'Retirer du comparatif':'Ajouter à la comparaison'} ⇄</button></div>`;
  $('modalAdd').onclick=()=>{toggleCompare(c.id);openDetails(c.id)};$('carModal').hidden=false;document.body.style.overflow='hidden';
}
function closeModal(){$('carModal').hidden=true;document.body.style.overflow=''}
let toastTimer;function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2300)}
init();
