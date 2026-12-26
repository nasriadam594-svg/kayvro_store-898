// Yalidine Stop Desk (office pickup) availability per commune.
// Source: https://yalidine-express.com.dz/nos-agences/ (204 agencies, matched to the official 69-wilaya / 1541-commune list).

export const stopDeskCommunes: Record<string, string[]> = {
  "01 - Adrar": ["Adrar", "Aoulef", "Reggane"],
  "02 - Chlef": ["Boukadir", "Chlef", "Tenes"],
  "03 - Laghouat": ["Laghouat"],
  "04 - Oum El Bouaghi": ["Ain Beida", "Ain M'lila", "Oum El Bouaghi"],
  "05 - Batna": ["Batna", "Merouana"],
  "06 - Bejaia": ["Akbou", "Bejaia", "El Kseur"],
  "07 - Biskra": ["Biskra", "Tolga"],
  "08 - Bechar": ["Bechar"],
  "09 - Blida": ["Blida", "Boufarik", "Bouinan", "Larbaa", "Mouzaia", "Ouled Yaich"],
  "10 - Bouira": ["Ain-Bessem", "Bouira", "Lakhdaria", "Sour El Ghozlane"],
  "11 - Tamanrasset": ["Tamanrasset"],
  "12 - Tebessa": ["Cheria", "Tebessa"],
  "13 - Tlemcen": ["Chetouane", "Maghnia", "Remchi", "Tlemcen"],
  "14 - Tiaret": ["Tiaret"],
  "15 - Tizi Ouzou": ["Azazga", "Beni-Douala", "Boghni", "Draa-Ben-Khedda", "Draa-El-Mizan", "Freha", "Tizi-Gheniff", "Tizi-Ouzou"],
  "16 - Alger": ["Ain Benian", "Alger Centre", "Bab El Oued", "Bab Ezzouar", "Baraki", "Bir Mourad Rais", "Bir Touta", "Birkhadem", "Bordj El Bahri", "Bordj El Kiffan", "Cheraga", "Dar El Beida", "Draria", "Hussein Dey", "Kouba", "Les Eucalyptus", "Maalma", "Mohammadia", "Ouled Fayet", "Reghaia", "Rouiba", "Zeralda"],
  "17 - Djelfa": ["Djelfa"],
  "18 - Jijel": ["El Milia", "Jijel", "Kaous", "Taher"],
  "19 - Setif": ["Ain Arnat", "Ain Oulmene", "Bougaa", "El Eulma", "Setif"],
  "20 - Saida": ["Saida"],
  "21 - Skikda": ["Azzaba", "Collo", "El Arrouch", "Filfila", "Skikda", "Tamalous"],
  "22 - Sidi Bel Abbes": ["Sidi Bel-Abbes"],
  "23 - Annaba": ["Annaba", "El Bouni", "El Hadjar"],
  "24 - Guelma": ["Guelma", "Oued Zenati"],
  "25 - Constantine": ["Constantine", "Didouche Mourad", "El Khroub"],
  "26 - Medea": ["Beni Slimane", "Berrouaghia", "Medea", "Tablat"],
  "27 - Mostaganem": ["Mostaganem"],
  "28 - M'Sila": ["Berhoum", "M'sila", "Sidi Aissa"],
  "29 - Mascara": ["Mascara", "Sig", "Tighennif"],
  "30 - Ouargla": ["Hassi Messaoud", "Ouargla"],
  "31 - Oran": ["Arzew", "Bir El Djir", "Oran"],
  "32 - El Bayadh": ["El Bayadh"],
  "33 - Illizi": ["Illizi", "In Amenas"],
  "34 - Bordj Bou Arreridj": ["B. B. Arreridj", "Ras El Oued"],
  "35 - Boumerdes": ["Bordj Menaiel", "Boudouaou", "Boumerdes", "Hammedi", "Ouled Moussa"],
  "36 - El Tarf": ["Drean", "El Tarf"],
  "37 - Tindouf": ["Tindouf"],
  "38 - Tissemsilt": ["Tissemsilt"],
  "39 - El Oued": ["El-Oued"],
  "40 - Khenchela": ["Khenchela"],
  "41 - Souk Ahras": ["Sedrata", "Souk Ahras"],
  "42 - Tipaza": ["Bou Ismail", "Cherchell", "Hadjout", "Kolea", "Tipaza"],
  "43 - Mila": ["Chelghoum Laid", "Ferdjioua", "Mila"],
  "44 - Ain Defla": ["Ain-Defla", "El-Attaf", "Khemis-Miliana"],
  "45 - Naama": ["Ain Sefra", "Mecheria"],
  "46 - Ain Temouchent": ["Ain Temouchent", "Beni Saf"],
  "47 - Ghardaia": ["Ghardaia"],
  "48 - Relizane": ["Relizane"],
  "49 - Timimoun": ["Timimoun"],
  "51 - Ouled Djellal": ["Ouled Djellal"],
  "53 - In Salah": ["Ain Salah"],
  "55 - Touggourt": ["Touggourt"],
  "56 - Djanet": ["Djanet"],
  "57 - El M'Ghair": ["Djamaa", "El-M'ghaier"],
  "58 - El Meniaa": ["El Meniaa"],
  "59 - Aflou": ["Aflou"],
  "62 - El Kantara": ["El Kantara"],
  "63 - Barika": ["Barika"],
  "64 - Bou Saada": ["Bou Saada"],
  "66 - Ksar El Boukhari": ["Ksar El Boukhari"],
  "68 - Ain Oussara": ["Ain Oussera"],
};

export function wilayaHasStopDesk(wilayaLabel: string): boolean {
  return (stopDeskCommunes[wilayaLabel]?.length ?? 0) > 0;
}

export function hasStopDesk(wilayaLabel: string, commune: string): boolean {
  return (stopDeskCommunes[wilayaLabel] ?? []).includes(commune);
}

export const totalStopDeskCommunes = Object.values(stopDeskCommunes).reduce(
  (s, list) => s + list.length,
  0
);
