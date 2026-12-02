import type { EnactusTeam } from "@/types/enactus";

const teamBanner = "/images/test2.svg";

export async function fetchEnactusTeams(): Promise<EnactusTeam[]> {
  return [
    {
      name: "Board of Directors",
      banner: teamBanner,
      members: [
        {
          name: "Kent Walker",
          role: "Faculty Advisor",
          linkedin: "https://www.linkedin.com/in/kent-walker-89576236b",
          image: "/images/pfp/board_members/Kent_Walker.png",
        },
        {
          name: "Kevin Hamilton",
          role: "Chair of the Board",
          linkedin: "https://www.linkedin.com/in/kevinhamilton31/",
          image: "/images/alumni/kevin-hamilton.svg",
        },
        {
          name: "Amanda Lim",
          role: "Board Member",
          linkedin: "https://www.linkedin.com/in/amandayylim/",
          image: "/images/pfp/board_members/Amanda_Lim.png",
        },
        {
          name: "Jim Marsh",
          role: "Board Member",
          image: "/images/pfp/board_members/Jim_Marsh.png",
        },
        {
          name: "Josianne Marsan",
          role: "Board Member",
          title: "Dean, Odette School of Business",
          linkedin: "https://www.linkedin.com/in/josiannemarsan/",
          imagePosition: "left",
          image: "/images/pfp/board_members/Josianne_Marsan.png",
        },
        {
          name: "Paul Schlosser",
          role: "Board Member",
          linkedin: "https://www.linkedin.com/in/paul-schlosser-aa442642/",
          image: "/images/pfp/board_members/Paul_Schlosser.png",
        },
      ],
    },
    {
      name: "Executive Team",
      banner: teamBanner,
      members: [
        {
          name: "Andrew Booth",
          role: "President",
          linkedin: "https://www.linkedin.com/in/andrewbooth-/",
          image: "/images/pfp/andrewbooth.jpg",
        },
        {
          name: "Matthew Tracey",
          role: "Vice President",
          linkedin: "https://www.linkedin.com/in/matthew-tracey-6792052bb/",
          image: "/images/pfp/MatthewTracey.jpg",
        },
        {
          name: "Zeinab Kalakech",
          role: "Executive Assistant",
          linkedin: "https://www.linkedin.com/in/zeinabkalakech/",
          image: "/images/pfp/ZeinabKalakech.jpg",
        },
      ],
    },
    {
      name: "Venture Leaders",
      banner: teamBanner,
      members: [
        {
          name: "Karlie Bula",
          role: "CEO",
          department: "Ascent",
          linkedin: "https://www.linkedin.com/in/karlie-bula-4a7332343/",
          image: "/images/pfp/KarlieBula.jpg",
        },
        {
          name: "Andrew Booth",
          role: "Founder/CEO",
          department: "100% Fish",
          linkedin: "https://www.linkedin.com/in/andrewbooth-/",
          image: "/images/pfp/andrewbooth.jpg",
        },
        {
          name: "Ryan Gadoury",
          role: "Founder",
          department: "Crisp Labs",
          linkedin: "https://www.linkedin.com/in/ryan-gadoury-1857b2328/",
          image: "/images/pfp/RyanGadoury.jpg",
        },
        {
          name: "Nash Wilkins",
          role: "Co-CEO",
          department: "MoneyWise",
          linkedin: "https://www.linkedin.com/in/nash-wilkins/",
          image: "/images/pfp/NashWilkins.jpg",
        },
        {
          name: "Ocean Rajpoot",
          role: "Co-CEO",
          department: "MoneyWise",
          linkedin: "https://www.linkedin.com/in/ocean-rajpoot/",
          image: "/images/pfp/OceanRajpoot.jpg",
        },
        {
          name: "Sofia Asparkis",
          role: "Co-Founder",
          department: "HerAutonomy Collective",
        },
        {
          name: "Yasmeen Zabian",
          role: "Co-Founder",
          department: "HerAutonomy Collective",
          linkedin: "https://www.linkedin.com/in/yasmeen-zabian-879350406/",
        },
        {
          name: "Massimo Gualtieri",
          role: "CEO",
          department: "REEDify",
          linkedin: "https://www.linkedin.com/in/massimo-gualtieri-807397359/",
          image: "/images/pfp/MassimoGualtieri.jpg",
        },
        {
          name: "Madison Madore",
          role: "Co-Founder",
          department: "Second Rise",
          linkedin: "https://www.linkedin.com/in/madison-madore-9151522aa/",
          image: "/images/pfp/MadisonMadore.jpg",
        },
        {
          name: "Avery Baker",
          role: "Co-Founder",
          department: "Second Rise",
          linkedin: "https://www.linkedin.com/in/avery-baker-763108341/",
          image: "/images/pfp/AveryBaker.jpg",
        },
        {
          name: "Lukas Waller",
          role: "Founder",
          department: "Node3",
          linkedin: "https://www.linkedin.com/in/lukas-waller/",
          image: "/images/pfp/LukasWaller.png",
        },
      ],
    },
    {
      name: "Department Leads",
      banner: teamBanner,
      members: [
        {
          name: "Anita Jafari",
          role: "Department Lead",
          department: "Communications",
          linkedin: "https://www.linkedin.com/in/anahita-jafari222/",
          image: "/images/pfp/AnitaJafari.jpeg",
        },
        {
          name: "Sean Clarke",
          role: "Department Lead",
          department: "Corporate Relations",
          linkedin: "https://www.linkedin.com/in/sean-clarke-529294251/",
          image: "/images/pfp/SeanClarke.jpg",
        },
        {
          name: "Baran Ghasroddashti",
          role: "Department Lead",
          department: "Enterprise Development",
          linkedin: "https://www.linkedin.com/in/baran-ghasroddashti-9824a9385/",
          image: "/images/pfp/BaranGhasroddashti.jpg",
        },
        {
          name: "Cameron Balga",
          role: "Department Lead",
          department: "Finance",
          linkedin: "https://www.linkedin.com/in/cameron-balga-89b8b92a9/",
          image: "/images/pfp/CameronBalga.jpg",
        },
        {
          name: "Layla Ghanem",
          role: "Department Lead",
          department: "Human Resources",
          linkedin: "https://www.linkedin.com/in/layla-ayoub-ghanem-1a3b20346/",
          image: "/images/pfp/LaylaGhanem.jpg",
        },
        {
          name: "Dhruv Sapra",
          role: "Department Lead",
          department: "Spark",
          linkedin: "https://www.linkedin.com/in/dhruv-sapra-3890211bb/",
          image: "/images/pfp/DhruvSapra.jpg",
        },
      ],
    },
  ];
}
