// Données de démonstration de l'écran UnivLienSession (maquette design/maquettes/UnivLienSession.dc.html).
export const UnivLienSession = {
  btns: [{ btn: "WhatsApp" }, { btn: "E-mail aux promotions" }, { btn: "SMS" }],
  labs: [
    { classe: "m-lab", lab: "Inscrits" },
    { classe: "m-big", lab: "45" },
    { classe: "m-evol", lab: "Places : 50" },
  ],
  labs2: [
    { classe: "m-lab", lab: "Questions à l'avance" },
    { classe: "m-big", lab: "12" },
    { classe: "m-evol", lab: "Transmises à l'intervenant" },
  ],
  qs: [
    { q: "Comment négocier son premier salaire\u00a0?", detail: "Posée 9 fois" },
    { q: "Peut-on travailler pendant un stage de fin d'études\u00a0?", detail: "Posée 4 fois" },
    { q: "Comment avez-vous rebondi après votre échec\u00a0?", detail: "Posée 3 fois" },
  ],
} as const;
