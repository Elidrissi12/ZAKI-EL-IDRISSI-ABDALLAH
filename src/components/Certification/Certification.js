import { useI18n } from "../../i18n";
import React, { useState } from "react";

const verify = id => "https://www.coursera.org/account/accomplishments/verify/" + id;
const certificates = [
  ["Bases de React", "react.png", verify("X46GLRYTMHHS")],
  ["Introduction à Java et à la programmation objet", "java.png", verify("HEMF6EVOMZ31")],
  ["CSS avancé et conception adaptative", "style.png", verify("LGPQTCYPEAYU")],
  ["Plateforme Arduino et programmation en C", "arduino.jpg", verify("LXPLAW888DSW")],
  ["Préparation à l’examen Microsoft Azure AZ-104", "azuremicrosoft.jpg", "https://www.coursera.org/account/accomplishments/specialization/FRADBKJLEX5D"],
  ["Conception logicielle et gestion de projet", "SQL.jpg", verify("HX6MYLC5N2ZL")],
  ["Introduction à la programmation objet en C++", "c.png", verify("ZWY97KX37NH5")],
  ["Systèmes d’entreprise", "entreprise.jpg", verify("21UC8J4SOCK2")],
  ["Fondements de l’analyse de données", "google.jpg", verify("YKKAN7QDS3EQ")],
  ["Introduction au métier de Scrum Master", "scrum.png", verify("65V6WJWJSN5Y")],
  ["Ressources de calcul dans Azure", "computer.jpg", verify("4XXEZXJR25LG")],
  ["Introduction aux conteneurs avec Docker, Kubernetes et OpenShift", "docker.png", null],
  ["HTML, CSS et JavaScript pour le développement web", "azure.png", verify("KCEDR3XLSQ6Y")],
  // TODO : ajouter l’URL publique de vérification VMware lorsqu’elle sera disponible.
  ["Introduction à la virtualisation VMware", "virtualisation.png", null],
  ["Visualisation de données avec Kaggle", "kaggle.jpg", "https://www.kaggle.com/learn/certification/abdallahelidrissi/data-visualization"]
];

export default function Certification() {
  const { tr } = useI18n();
  const [expanded, setExpanded] = useState(false);
  return <section id="certification" className="wrap block"><h2>{tr("Certificats")}</h2>
    <ul className="credentials">{(expanded ? certificates : certificates.slice(0, 4)).map(([title, image, url]) =>
      <li key={image}><a href={url || "/images/" + image}><img src={"/images/" + image} alt="" loading="lazy"/>
        <span>{tr(title)}<small>{tr(url ? "Vérifier le certificat" : "Ouvrir l’attestation")}</small></span><span aria-hidden="true">↗</span>
      </a></li>
    )}</ul><button className="cert-toggle" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded ? tr("Réduire la liste") : tr("Voir les {count} certificats").replace("{count}", certificates.length)}</button>
  </section>;
}
