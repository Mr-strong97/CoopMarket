"use client"; // Indique à Next.js que ce composant est côté client (client-side rendering)

import { useUser } from "@clerk/nextjs"; // Hook pour récupérer les informations de l'utilisateur connecté
import Wrapper from "./components/Wrapper"; // Composant wrapper pour la mise en page globale
import ProductOverview from "@/app/components/ProductOverview"; // Composant affichant un résumé des produits
import CategiryChart from "./components/CategoryChart"; // Composant graphique des catégories
import RacentTransaction from "./components/RacentTransaction"; // Composant affichant les transactions récentes
import StockSummaryTable from "./components/StockSummaryTable"; // Tableau résumé du stock

// ========================
// Composant principal de la page Home
// ========================
export default function Home() {

  const { user } = useUser() // Récupération de l'utilisateur connecté via Clerk
  const email = user?.primaryEmailAddress?.emailAddress as string // On récupère son email pour le passer aux composants enfants

  return (
    <Wrapper> {/* Wrapper global pour le layout */}
      <div className="flex flex-col md:flex-row gap-4"> {/* Layout responsive : colonne sur mobile, ligne sur desktop */}
        <div className="md:w-2/3"> {/* Partie principale (2/3 de la largeur sur desktop) */}
          <ProductOverview email={email}/> {/* Résumé des produits */}
          <CategiryChart email={email}/> {/* Graphique des catégories */}
          <RacentTransaction email={email}/> {/* Liste des transactions récentes */}
        </div>

        <div className="md:ml-4 md:mt-0 mt-4 md:w-1/3"> {/* Partie droite sur desktop : tableau résumé stock */}
          <StockSummaryTable email={email} /> {/* Tableau du stock, reçoit l'email pour filtrer les données */}
        </div>
      </div>
    </Wrapper>
  );

}
