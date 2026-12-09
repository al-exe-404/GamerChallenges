// Transforme un texte en slug pour les URL : "Finir l'épreuve sans armure !" → "finir-l-epreuve-sans-armure"

// Longueur max d'un slug : assez pour être lisible, sans URL interminable
const SLUG_MAX_LENGTH = 100;

export function slugify(text: string) {
  const slug = text
    // normalize("NFD") sépare chaque lettre de son accent : "é" devient "e" + "´"
    .normalize("NFD")
    // [\u0300-\u036f] = la plage Unicode des accents seuls : on les supprime
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    // Tout ce qui n'est ni une lettre ni un chiffre (espaces, apostrophes, ponctuation) devient un tiret
    // Le + regroupe plusieurs caractères à la suite en un seul tiret
    .replace(/[^a-z0-9]+/g, "-")
    // On enlève les tirets au début (^) et à la fin ($)
    .replace(/^-+|-+$/g, "");

  // Un titre fait uniquement de symboles ("!!!") donnerait un slug vide : on met un slug par défaut
  if (slug === "") {
    return "defi";
  }

  // Si le slug est trop long, on coupe au dernier tiret pour ne pas couper un mot en deux
  if (slug.length > SLUG_MAX_LENGTH) {
    const cut = slug.slice(0, SLUG_MAX_LENGTH);
    const lastDash = cut.lastIndexOf("-");
    // lastIndexOf renvoie -1 s'il n'y a aucun tiret (un seul mot géant) : on garde alors la coupe brute
    return lastDash > 0 ? cut.slice(0, lastDash) : cut;
  }

  return slug;
}