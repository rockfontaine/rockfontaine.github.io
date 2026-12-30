{
  const $ = id => document.getElementById(id);
  const e = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const [a, m, j] = FESTIVAL.date.split("-").map(Number), n = new Date();
  const jours = Math.round((Date.UTC(a, m - 1, j) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5);
  // Chaque page n'a qu'une partie des rubriques : on ne remplit que ce qui existe.
  const ici = location.pathname.split("/").pop() || "index.html";
  for (const l of document.querySelectorAll("nav a")) if (l.getAttribute("href") === ici || l.getAttribute("href") === ici + ".html") {
    l.setAttribute("aria-current", "page");
    l.parentNode.scrollLeft = l.offsetLeft - 40;
  }
  if ($("rebours")) $("rebours").textContent = jours > 1 ? `Plus que ${jours} jours` : jours === 1 ? "C'est demain" : jours === 0 ? "C'est aujourd'hui" : "Merci à tous, à bientôt";

  const ligne = g => `<li><span>${e(g.heure)}</span><b>${e(g.nom)}</b><i>${e(g.style || "")}</i></li>`;
  if ($("passages") && FESTIVAL.programme.length) {
    $("attente").hidden = true;
    $("passages").innerHTML = FESTIVAL.programme.map(ligne).join("");
  }
  if ($("posts")) $("nouvelles").hidden = !NOUVELLES.length;
  if ($("posts")) $("posts").innerHTML = NOUVELLES.slice(0, 3).map(p => `<li><a href="${e(p.lien)}">${p.photo ? `<img src="${e(p.photo)}" alt="" width="500" height="375" loading="lazy">` : ""}
    <span><time datetime="${e(p.date)}">${new Date(p.date + "T12:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</time>${e(p.texte)}</span></a></li>`).join("");
  if ($("articles")) $("articles").innerHTML = PRESSE.map(p => `<figure><blockquote>« ${e(p.extrait)} »</blockquote>
    <figcaption><b>${e(p.media)}</b><cite>${e(p.titre)}</cite><span>${e([p.auteur, p.date].filter(Boolean).join(", "))}</span>${p.lien ? `<a class="bouton" href="${e(p.lien)}">Lire l'article</a>` : ""}</figcaption></figure>`).join("");

  if ($("jouer")) $("jouer").href = FESTIVAL.formulaireGroupes;
  if ($("benevole")) $("benevole").href = FESTIVAL.formulaireBenevoles;
  if (FESTIVAL.siege && $("siege")) $("siege").textContent = ` Siège\u00a0: ${FESTIVAL.siege}.`;

  if ($("galeries")) galeries();

  function galeries() {
    const groupes = EDITIONS.flatMap(d => d.groupes.filter(g => g.photo).map(g => ({ ...g, annee: d.annee })));
    const fichiers = g => Array.from({ length: g.nb || 1 }, (_, i) => `photos/${g.photo}${i ? "-" + (i + 1) : ""}.jpg`);
    let k = 0;
    $("aide").hidden = !groupes.length;
    $("galeries").innerHTML = EDITIONS.map((d, i) => {
      const avec = d.groupes.filter(g => g.photo), sans = d.groupes.filter(g => !g.photo);
      return `<article class="edition"><div class="annee"><h3>${d.annee}</h3><p>${e(d.texte)}</p></div>
      <button class="une" data-affiche="${i}"><img loading="lazy" src="${d.affiche}" alt="Affiche de RockFontaine ${d.annee}" width="1100" height="1556"></button>
      <div>${avec.length ? `<ul class="photos">${avec.map(g => `<li style="--r:${g.r}"><button data-groupe="${k++}" aria-label="Voir les photos de ${e(g.nom)}, ${d.annee}"><img loading="lazy" src="photos/${g.photo}.jpg" alt=""><span class="legende"><span>${e(g.heure)}</span><b>${e(g.nom)}</b><i>${e(g.style)}</i></span>${g.nb > 1 ? `<em>${g.nb} photos</em>` : ""}</button></li>`).join("")}</ul>` : ""}
      ${sans.length ? `<ul class="passages">${sans.map(ligne).join("")}</ul>` : ""}</div></article>`;
    }).join("");

    // Galerie d'un groupe : un défilement horizontal, au doigt, aux flèches ou au clavier.
    const vue = $("galerie"), bande = $("bande");
    const rang = () => Math.round(bande.scrollLeft / bande.clientWidth);
    const maj = () => {
      const n = bande.children.length, i = rang();
      $("compteur").textContent = `${i + 1} / ${n}`;
      $("avant").disabled = i <= 0;
      $("apres").disabled = i >= n - 1;
    };
    const aller = pas => bande.scrollTo({ left: (rang() + pas) * bande.clientWidth });
    $("galeries").addEventListener("click", ev => {
      const b = ev.target.closest("[data-groupe],[data-affiche]");
      if (!b) return;
      const d = EDITIONS[b.dataset.affiche], g = groupes[b.dataset.groupe], f = d ? [d.affiche] : fichiers(g);
      const titre = d ? `Affiche ${d.annee}` : `${g.nom}, ${g.annee}`;
      $("galerie-titre").textContent = titre;
      bande.innerHTML = f.map((s, i) => `<li><img src="${s}" ${i > 1 ? 'loading="lazy"' : ""} alt="${e(titre)}${d ? "" : `, photo ${i + 1} sur ${f.length}`}"></li>`).join("");
      $("commandes").hidden = f.length < 2;
      vue.showModal();
      bande.scrollTo({ left: 0, behavior: "instant" });
      maj();
    });
    bande.addEventListener("scroll", maj, { passive: true });
    $("avant").onclick = () => aller(-1);
    $("apres").onclick = () => aller(1);
    $("fermer").onclick = () => vue.close();
    vue.addEventListener("click", ev => { if (ev.target === vue) vue.close(); });
    vue.addEventListener("keydown", ev => {
      const pas = { ArrowLeft: -1, ArrowRight: 1 }[ev.key];
      if (pas) { ev.preventDefault(); aller(pas); }
    });
  }
}
