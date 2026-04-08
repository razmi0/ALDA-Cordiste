import logoBackground from "../assets/images/logo-background.png";
import footerLogo from "../assets/images/logo-footer.png";
import heroLogo from "../assets/images/logo-hero.png";
import chateauEau from "../assets/images/realisations/chateau-eau.jpg";
import couverture01 from "../assets/images/realisations/couverture-01.jpg";
import couverture02 from "../assets/images/realisations/couverture-02.jpg";
import elagageArbre from "../assets/images/realisations/elagage-arbre.jpg";
import elagageHiver from "../assets/images/realisations/elagage-hiver.jpg";
import facadeUrbaine from "../assets/images/realisations/facade-urbaine.jpg";
import industrielCheminee from "../assets/images/realisations/industriel-cheminee.jpg";
import manutention from "../assets/images/realisations/manutention.jpg";
import patrimoineStatue from "../assets/images/realisations/patrimoine-statue.jpg";

export const services = [
    {
        icon: "🏢",
        title: "Batiment & Facades",
        description:
            "Travaux sur cordes pour l'entretien et la renovation des batiments. Acces par techniques alpines.",
        items: ["Recherche d'infiltrations", "Nettoyage de facades", "Reparations en hauteur", "Bardage & isolation"],
    },
    {
        icon: "🏗️",
        title: "Couverture & Toiture",
        description: "Intervention sur toitures difficiles d'acces. Reparation, entretien, demoussage.",
        items: ["Reparation de toiture", "Demoussage & nettoyage", "Gouttieres & zinguerie"],
    },
    {
        icon: "⚙️",
        title: "Industriel",
        description:
            "Maintenance et inspection d'installations industrielles. Silos, cheminees, pylones, structures metalliques.",
        items: ["Inspection & maintenance", "Travaux sur structures", "Securisation de sites"],
    },
    {
        icon: "🌳",
        title: "Elagage",
        description:
            "Taille, abattage et entretien d'arbres en milieu urbain ou naturel. Techniques de grimpe sur corde pour acces difficiles.",
        items: ["Elagage d'entretien", "Abattage delicat", "Haubanage & soins"],
    },
] as const;

export const partners = [
    { icon: "⚡", name: "MLS Energies", specialty: "Solutions energetiques", href: "https://www.mls-energies.fr/" },
    {
        icon: "🔧",
        name: "Better Call Us",
        specialty: "Zinc et corde",
        href: "https://www.better-call-us-zinc-et-corde.fr/",
    },
    { icon: "🪢", name: "Cap Corde", specialty: "Travaux sur cordes" },
    { icon: "🪚", name: "Valentin Moulinier", specialty: "Charpentier - Fonsorbes" },
    {
        icon: "🧗",
        name: "Philippe Geraud",
        specialty: "Cordiste - Senesse",
        href: "https://share.google/7Zy4V0oepUz8w2DCn",
    },
    { icon: "🏔️", name: "Atacorde", specialty: "Specialiste cordiste", href: "https://share.google/OAFFcE4sAHBvbte1T" },
    { icon: "🌲", name: "Haut Perche", specialty: "Grimpe Ariege", href: "https://www.grimpeariege.com/" },
    {
        icon: "⚖️",
        name: "Equilibre",
        specialty: "Travaux sur corde - Ariege",
        href: "https://www.elagage-cordiste-en-ariege.fr/",
    },
] as const;

export const realisations = [
    { src: couverture01, alt: "Renovation charpente et couverture" },
    { src: couverture02, alt: "Travaux de couverture en hauteur" },
    { src: chateauEau, alt: "Inspection chateau d'eau" },
    { src: industrielCheminee, alt: "Descente en rappel cheminee industrielle" },
    { src: elagageArbre, alt: "Elagage en hauteur" },
    { src: elagageHiver, alt: "Elagage et abattage hiver" },
    { src: facadeUrbaine, alt: "Travaux sur facade urbaine" },
    { src: manutention, alt: "Manutention objets lourds" },
    { src: patrimoineStatue, alt: "Restauration patrimoine statue" },
] as const;

export const advantages = [
    {
        icon: "🎯",
        title: "Expertise technique",
        description: "Formation professionnelle aux techniques de travaux sur cordes. Maitrise des normes de securite.",
    },
    {
        icon: "🛡️",
        title: "Assure & certifie",
        description: "Assurance responsabilite civile professionnelle. Equipements certifies et controles.",
    },
    {
        icon: "🤝",
        title: "Proximite & reactivite",
        description: "Artisan local a votre ecoute. Devis gratuit et intervention rapide sur votre secteur.",
    },
    {
        icon: "♻️",
        title: "Respect de l'environnement",
        description: "Gestion responsable des dechets verts. Techniques douces pour preserver vos arbres.",
    },
] as const;

export const contactDetails = [
    { icon: "👤", label: "Artisan", value: "Vijay Le Blanc" },
    { icon: "📞", label: "Telephone", value: "06 71 34 07 07", href: "tel:+33671340707" },
    { icon: "✉️", label: "Email", value: "contact@alabordarbre.fr", href: "mailto:contact@alabordarbre.fr" },
    { icon: "📍", label: "Zone d'intervention", value: "Ariege, Haute-Garonne & departements limitrophes" },
] as const;

export const footerLinks = [
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
    { label: "Mentions legales", href: "#" },
] as const;

export const brandImages = {
    heroLogo,
    footerLogo,
    logoBackground,
} as const;
