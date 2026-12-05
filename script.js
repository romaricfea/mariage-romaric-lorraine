/* =====================================================================
   VOS TEXTES — modifiez librement tout ce qui est entre guillemets.
   (Gardez les guillemets et la virgule en fin de ligne.)
   ===================================================================== */
const CONFIG = {
  prenom1: "Romaric",
  prenom2: "Lorraine",
  initiales: "R & L",
  surTitre: "Nous nous marions",
  phraseAccueil: "Deux familles, deux histoires, une même racine. Nous serions heureux de vous compter parmi nous.",
  dateLongue: "Samedi 20 février 2027 · Abidjan",
  dateCourte: "20 · 02 · 2027",

  // Date et heure du mariage, pour le compte à rebours (heure d'Abidjan = GMT, d'où le « Z »)
  dateMariage: "2027-02-20T10:00:00Z",

  titreGalerie: "Notre histoire en images",
  // Les photos sont dans le dossier « photos ». Remplacez les fichiers en gardant les mêmes noms,
  // ou changez les noms ici. De 4 à 6 photos.
  galerie: [
    { fichier: "photos/galerie-1.jpg", description: "Tenue Akan" },
    { fichier: "photos/galerie-2.jpg", description: "Tenue Dida" },
    { fichier: "photos/galerie-3.jpg", description: "Un instant à deux" },
    { fichier: "photos/galerie-4.jpg", description: "Origine Yacouba" },
    { fichier: "photos/galerie-5.jpg", description: "Parures d’or" }
  ],

  // Programme de la journée. Seuls 10h00 (civil) et 14h00 (réception) sont confirmés :
  // vérifiez les autres horaires.
  programme: [
    { heure: "09h30", titre: "Accueil des invités", lieu: "Mairie du Plateau" },
    { heure: "10h00", titre: "Cérémonie civile", lieu: "Mairie du Plateau" },
    { heure: "11h30", titre: "Séance photos", lieu: "Avec les mariés et les familles" },
    { heure: "14h00", titre: "Réception et repas", lieu: "Base CIE, Yopougon" },
    { heure: "18h00", titre: "Remerciements", lieu: "Les mariés et les familles prennent la parole" }
  ],

  // Les lieux : la carte affichée utilise « recherche », le bouton ouvre « itineraire ».
  lieux: [
    {
      nom: "Mairie du Plateau",
      moment: "Cérémonie civile · 10h00",
      adresse: "Le Plateau, Abidjan, Côte d'Ivoire",
      recherche: "Mairie du Plateau, Abidjan",
      itineraire: "https://maps.app.goo.gl/nWmTMyKm5hmtJ95G7"
    },
    {
      nom: "Base CIE",
      moment: "Réception · 14h00",
      adresse: "Yopougon, Abidjan, Côte d'Ivoire",
      recherche: "Base CIE Yopougon, Abidjan",
      itineraire: "https://maps.app.goo.gl/7Qdcvh6vQEz2P3Rj7"
    }
  ],

  tenueTexte: "Tenue traditionnelle chic ou tenue de soirée. Faites-nous plaisir avec une touche de nos deux couleurs.",
  couleurs: [
    { nom: "Vert émeraude", code: "#0f5a45" },
    { nom: "Terracotta", code: "#c8643b" }
  ],

  dateLimite: "31 janvier 2027",
  // Numéro WhatsApp qui reçoit les réponses : indicatif + numéro, sans « + » ni espaces.
  whatsapp: "2250757289613",
  // Facultatif : lien d'un formulaire externe (Google Forms, Tally…). S'il est rempli,
  // le bouton « Répondre » ouvre ce formulaire à la place du formulaire WhatsApp.
  formulaireExterne: "",
  // Lien du tableau Google Sheets des réponses (adresse qui finit par /exec, voir le guide
  // GUIDE-TABLEAU-RSVP.md). S'il est rempli, chaque réponse s'enregistre toute seule dans
  // votre tableau. S'il est vide, la réponse part par WhatsApp comme avant.
  lienTableau: "https://script.google.com/macros/s/AKfycbwPHXAoSpNdGFy6eqaEWHQGzHwag_PD4_dcR3BAgKFVnhdo3kj-vFC8BvqNR85dE-YASw/exec",

  hashtag: "#RomaricEtLorraine2027"
};
/* ===================== fin des textes à modifier ===================== */

(() => {
  const $ = (s) => document.querySelector(s);
  const doux = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Remplir les textes ---
  CONFIG.prenoms = CONFIG.prenom1 + " & " + CONFIG.prenom2;
  document.querySelectorAll("[data-t]").forEach((el) => {
    const v = CONFIG[el.dataset.t];
    if (typeof v === "string") el.textContent = v;
  });

  const echapper = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Galerie
  $("#galerie-photos").innerHTML = CONFIG.galerie.map((p, i) => `
    <figure class="photo apparait p${i % 3}" data-vitesse="${[0.08, 0.14, 0.05][i % 3]}">
      <div class="cadre"><img src="${echapper(p.fichier)}" alt="${echapper(p.description)}" loading="lazy" decoding="async"></div>
      <figcaption>${echapper(p.description)}</figcaption>
    </figure>`).join("");

  // Programme
  $("#programme-liste").innerHTML = CONFIG.programme.map((m) => `
    <li class="apparait"><time>${echapper(m.heure)}</time><div><strong>${echapper(m.titre)}</strong><span>${echapper(m.lieu)}</span></div></li>`).join("");

  // Lieux (carte chargée seulement quand on s'en approche)
  $("#lieux").innerHTML = CONFIG.lieux.map((l) => `
    <article class="lieu apparait">
      <p class="lieu-moment">${echapper(l.moment)}</p>
      <h3>${echapper(l.nom)}</h3>
      <p class="lieu-adresse">${echapper(l.adresse)}</p>
      <div class="carte-maps" data-src="https://maps.google.com/maps?q=${encodeURIComponent(l.recherche)}&z=15&output=embed" data-titre="Carte : ${echapper(l.nom)}"></div>
      <a class="bouton bouton-contour" href="${echapper(l.itineraire)}" target="_blank" rel="noopener">Ouvrir l’itinéraire</a>
    </article>`).join("");

  // Tenue
  $("#pastilles").innerHTML = CONFIG.couleurs.map((c) => `
    <div class="pastille"><span style="background:${echapper(c.code)}"></span><p>${echapper(c.nom)}</p></div>`).join("");

  // --- Titres révélés mot par mot ---
  document.querySelectorAll(".mots").forEach((t) => {
    const mots = t.textContent.trim().split(/\s+/);
    t.setAttribute("aria-label", t.textContent.trim());
    t.innerHTML = mots.map((m, i) => `<span class="mot" aria-hidden="true" style="--d:${i * 140}ms"><span>${echapper(m)}</span></span>`).join(" ");
  });

  // --- Apparition au défilement ---
  const cibles = document.querySelectorAll(".apparait, .mots, .carte-maps");
  const voir = (el) => {
    el.classList.add("vu");
    if (el.classList.contains("carte-maps") && !el.firstChild) {
      const f = document.createElement("iframe");
      f.src = el.dataset.src; f.title = el.dataset.titre; f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade"; f.allowFullscreen = true;
      el.appendChild(f);
    }
  };
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => { if (e.isIntersecting) { voir(e.target); obs.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    const observer = () => cibles.forEach((c) => obs.observe(c));
    // On attend l'ouverture de l'enveloppe pour lancer les apparitions
    window.lancerApparitions = observer;
  } else {
    window.lancerApparitions = () => cibles.forEach(voir);
  }

  // --- Profondeur de la galerie au défilement ---
  const photos = [...document.querySelectorAll(".photo")];
  let enAttente = false;
  const profondeur = () => {
    enAttente = false;
    const h = window.innerHeight;
    photos.forEach((p) => {
      const r = p.getBoundingClientRect();
      if (r.bottom < -100 || r.top > h + 100) return;
      const decal = (r.top + r.height / 2 - h / 2) * Number(p.dataset.vitesse);
      p.querySelector("img").style.transform = `translate3d(0, ${decal.toFixed(1)}px, 0) scale(1.18)`;
    });
  };
  if (!doux) {
    window.addEventListener("scroll", () => { if (!enAttente) { enAttente = true; requestAnimationFrame(profondeur); } }, { passive: true });
    window.addEventListener("resize", profondeur);
  }

  // --- Compte à rebours ---
  const cible = new Date(CONFIG.dateMariage).getTime();
  const deux = (n) => String(n).padStart(2, "0");
  const tic = () => {
    let s = Math.max(0, Math.floor((cible - Date.now()) / 1000));
    const j = Math.floor(s / 86400); s -= j * 86400;
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60); s -= m * 60;
    $("#cr-j").textContent = j; $("#cr-h").textContent = deux(h);
    $("#cr-m").textContent = deux(m); $("#cr-s").textContent = deux(s);
  };
  tic(); setInterval(tic, 1000);

  // --- Ouverture de l'enveloppe ---
  const ouvrirSite = () => {
    document.body.classList.remove("ferme");
    $("#site").removeAttribute("aria-hidden");
    window.lancerApparitions();
    profondeur();
  };
  $("#ouvrir").addEventListener("click", () => {
    const intro = $("#intro");
    $("#ouvrir").disabled = true;
    if (doux) { intro.remove(); ouvrirSite(); return; }
    intro.classList.add("ouverture");                    // le cachet s'efface, le rabat s'ouvre
    setTimeout(() => intro.classList.add("sortie"), 900);   // la carte sort de l'enveloppe
    setTimeout(() => { intro.classList.add("fondu"); ouvrirSite(); }, 2300); // le site apparaît
    setTimeout(() => intro.remove(), 3500);
  });

  // --- Formulaire de réponse ---
  const dlg = $("#formulaire"), f = $("#f");
  $("#ouvrir-formulaire").addEventListener("click", () => {
    if (CONFIG.formulaireExterne) { window.location.href = CONFIG.formulaireExterne; return; }
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  });
  $("#fermer").addEventListener("click", () => dlg.close ? dlg.close() : dlg.removeAttribute("open"));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  f.addEventListener("change", (e) => {
    if (e.target.name === "pres") {
      const non = f.pres.value === "non";
      f.acc.disabled = non; if (non) f.acc.value = "0";
      $("#e-pres").textContent = "";
    }
  });
  const envoyerWhatsApp = (lignes) => {
    const url = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lignes.join("\n"));
    const w = window.open(url, "_blank");
    if (w) w.opener = null; else window.location.href = url;
  };
  const btnEnvoyer = f.querySelector('button[type="submit"]');
  if (CONFIG.lienTableau) {
    btnEnvoyer.textContent = "Envoyer ma réponse";
    $("#aide-envoi").textContent = "Votre réponse nous parvient directement. Vous pouvez la modifier en répondant à nouveau avec le même numéro.";
  }
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const nom = f.nom.value.trim(), pres = f.pres.value;
    $("#e-nom").textContent = nom ? "" : "Indiquez votre nom.";
    $("#e-pres").textContent = pres ? "" : "Choisissez une réponse.";
    const telOk = f.tel.value.replace(/\D/g, "").length >= 8;
    $("#e-tel").textContent = telOk ? "" : "Indiquez votre numéro de téléphone.";
    if (!nom) { f.nom.focus(); return; }
    if (!pres) return;
    if (!telOk) { f.tel.focus(); return; }
    const lignes = [
      "Réponse à l'invitation de " + CONFIG.prenoms,
      "Nom : " + nom,
      "Présence : " + (pres === "oui" ? "Oui, avec joie" : "Non, avec regret")
    ];
    if (pres === "oui") lignes.push("Accompagnants : " + f.acc.value);
    if (f.tel.value.trim()) lignes.push("Téléphone : " + f.tel.value.trim());
    if (f.msg.value.trim()) lignes.push("Message : " + f.msg.value.trim());

    if (!CONFIG.lienTableau) { envoyerWhatsApp(lignes); return; }

    btnEnvoyer.disabled = true;
    btnEnvoyer.textContent = "Envoi en cours…";
    $("#e-envoi").textContent = "";
    fetch(CONFIG.lienTableau, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        nom, presence: pres,
        accompagnants: pres === "oui" ? f.acc.value : "0",
        telephone: f.tel.value.trim(),
        message: f.msg.value.trim(),
        piege: f.site_web.value
      })
    }).then(() => {
      f.hidden = true;
      $("#merci-titre").textContent = pres === "oui" ? "Merci, à très bientôt !" : "Merci pour votre réponse";
      $("#merci-texte").textContent = pres === "oui"
        ? "Votre présence est bien notée. Nous avons hâte de célébrer ce jour avec vous."
        : "Vous allez nous manquer. Merci d’avoir pris le temps de nous répondre.";
      $("#merci").hidden = false;
    }).catch(() => {
      btnEnvoyer.disabled = false;
      btnEnvoyer.textContent = "Envoyer par WhatsApp";
      $("#e-envoi").textContent = "La connexion a échoué. Appuyez à nouveau pour envoyer votre réponse par WhatsApp.";
      CONFIG.lienTableau = "";
    });
  });
  $("#merci-fermer").addEventListener("click", () => dlg.close ? dlg.close() : dlg.removeAttribute("open"));
})();
