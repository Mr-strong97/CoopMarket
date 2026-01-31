import { useState } from "react"; // Hook pour gérer l’état local
import { HandHeart, LayoutDashboard, List, Receipt, ShoppingBasket, Smartphone, SmilePlus, Warehouse, X } from "lucide-react"; // Icônes UI
import { usePathname } from "next/navigation"; // Hook pour récupérer la route actuelle
import Link from "next/link"; // Composant de navigation Next.js
import { PackagePlus } from "lucide-react"; // Icône ajout produit
import { Menu } from "lucide-react"; // Icône menu mobile
import { UserButton } from "@clerk/nextjs"; // Bouton utilisateur Clerk
import { useUser } from "@clerk/nextjs"; // Hook pour récupérer l'utilisateur connecté
import { useEffect } from "react"; // Hook pour gérer les effets secondaires
import { checkAddAssociation } from "../actions"; // Fonction backend pour vérifier/ajouter un utilisateur
import Stock from "./Stock"; // Composant modal pour gérer le stock


// ========================
// Composant Navbar principal
// ========================
const Navbar = () => {

  const {user} = useUser(); // Récupération des infos utilisateur connecté
  const pathname = usePathname(); // Récupère l’URL actuelle
  const [menuOpen, setMenuOpen] = useState(false); // État pour ouvrir/fermer le menu mobile

  // ========================
  // Liens de navigation
  // ========================
  const navLink = [
      { href: "/", label: "Tableau de bord" , icon: LayoutDashboard },
      { href: "/products", label: "Produits", icon: ShoppingBasket },
      { href: "/new-produit", label: "New Produit", icon: PackagePlus},
      { href: "/category", label: "Categories", icon: List },
      { href: "/give", label: "Donner", icon: HandHeart },
      { href: "/transactions", label: "Transactions", icon: Receipt }
  ];
  

  // ========================
  // Effet exécuté quand l'utilisateur change
  // ========================
  useEffect(() => {
    // Vérifie si l’utilisateur existe bien avant d’appeler l’action
    if(user?.primaryEmailAddress?.emailAddress && user?.fullName){
      // Envoie l’email et le nom au backend pour l’association
      checkAddAssociation(user.primaryEmailAddress.emailAddress, user.fullName)
    }
  }, [user]) // Se relance uniquement quand "user" change



  // ========================
  // Fonction pour afficher dynamiquement les liens
  // ========================
  const renderLinks = (baseClass: string) => (
    <>
      {navLink.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href // Vérifie si le lien est actif
        const activeClass = isActive ? 'btn-primary' : 'btn-ghost' // Style actif/inactif

        return (
          <Link
            href={href}
            key={href}
            className={`${baseClass} ${activeClass} btn-sm flex gap-2 items-center`}
          >
            <Icon className='w-4 h-4' /> {/* Icône du lien */}
            {label}
          </Link>
        )
      })}

      {/* Bouton pour ouvrir le modal Stock */}
      <button className="btn btn-sm"
        onClick={() => (document.getElementById('my_modal_stock') as HTMLDialogElement).showModal()}>
        <Warehouse className='w-4 h-4' />
        Alimenter le stock
      </button>
    </>
  )

  // ========================
  // Rendu du composant Navbar
  // ========================
  return (
    <div className="border-b border-base-300 px-5 md:px-[10%] py-4 relative">
      <div className="flex justify-between items-center">

        {/* Logo + Nom de l'application */}
        <div className="flex items-center gap-4">
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-bold">
              <span className=" text-xl text-blue-500">Coop</span>
              <span className="text-xl text-orange-500">Market.</span>
            </span>
          </div>
        </div>

        {/* Bouton menu mobile */}
        <button
          className="btn w-fit sm:hidden btn-small bg-orange-500 text-white"
          onClick={() => setMenuOpen(!menuOpen)} // Toggle menu mobile
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Menu desktop */}
        <div className=" hidden space-x-2 sm:flex items-center">
          {renderLinks("btn")} {/* Génère les liens */}
          <UserButton/> {/* Bouton utilisateur */}
        </div>
      </div>

      {/* Menu mobile */}
      <div
        className={`absolute top-0  w-full bg-base-100 h-screen flex flex-col gap-4 p-4 transition-all 
        duration-300 sm-hidden z-50 ${menuOpen ? "left-0" : "-left-full"}`}
      >
        <div className="flex  justify-between items-center mb-4">
          <UserButton />
          <button
            className="btn w-fit sm:hidden btn-small bg-orange-500 text-white"
            onClick={() => setMenuOpen(!menuOpen)} // Ferme le menu
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {renderLinks("btn")} {/* Liens dans le menu mobile */}
      </div>

      {/* Modal gestion du stock */}
      <Stock/>
    </div>
    
  );
};

export default Navbar; // Export du composant
