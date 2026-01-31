import { ProductOverviewStats } from "@/type"
import { useEffect, useState } from "react"
import { getProductOverviewStats } from "../actions"
import { Box, DollarSign, ShoppingBag, Tag } from "lucide-react"


const ProductOverview = ({email}: {email: string}) => {
 const [stats, setStats] = useState<ProductOverviewStats | null>(null)
    
const fetchStats = async () => {
        try {
          if (email) {
            const result = await getProductOverviewStats(email)
            if (result) {
              setStats(result)
            }
          }
        } catch (error) {
          console.log("Error fetching products", error)
        }
      }


          function formatNumber(value: number): string {
        if (value >= 1_000_000) return (value / 1_000_000).toFixed(1) + "M";
        if (value >= 1_000) return (value / 1_000).toFixed(1) + "k";
        return value.toFixed(1);
    }
    
    useEffect(() => {
      if (email) {
        fetchStats()
      }
    }, [email])
    
    return (
        <div>
            {stats ?(
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="border-2 p-4 border-base-200 rounded-3xl"> 
                        <p className="text-sm text-base-content/60 ">Produits en stock</p>
                        <div className="flex justify-between items-center">
                           <div className="status-value text-3xl font-bold text-primary">
                            {stats.totalProducts}
                           </div>
                           <div className="bg-orange-400 p-2 rounded-full">
                            <Tag className="w-5 h-5 text-primary text-3xl text-white"/>
                           </div>
                        </div>

                    </div>
                    <div className="border-2 p-4 border-base-200 rounded-3xl"> 
                        <p className="text-sm text-base-content/60">Nombre de catégories</p>
                        <div className="flex justify-between items-center">
                           <div className="status-value text-3xl text-primary font-bold">
                            {stats.totalCategories}
                           </div>
                           <div className="bg-orange-400 p-2 rounded-full">
                            <Box className="w-5 h-5 text-primary text-3xl text-white"/>
                           </div>
                        </div>

                    </div>
                    <div className="border-2 p-4 border-base-200 rounded-3xl"> 
                        <p className="text-sm text-base-content/60">Valeur totale du stock</p>
                        <div className="flex justify-between items-center">
                           <div className="status-value text-3xl font-bold text-primary">
                             {formatNumber(stats.stockValue)} €
                             
                           </div>
                           <div className="bg-orange-400 p-2 rounded-full">
                            <DollarSign className="w-5 h-5 text-primary text-3xl text-white "/>
                           </div>
                        </div>

                    </div>
                    <div className="border-2 p-4 border-base-200 rounded-3xl"> 
                        <p className="text-sm text-base-content/60">Total des transactions</p>
                        <div className="flex justify-between items-center">
                           <div className="status-value text-3xl font-bold text-primary">
                            {stats.totalTransactions}
                           </div>
                           <div className="bg-orange-400 p-2 rounded-full">
                            <ShoppingBag className="w-5 h-5 text-primary text-3xl text-white"/>
                           </div>
                        </div>

                    </div>
                    
                </div>
            ):(
                <div className="flex items-center justify-center w-full h-full">
                    <span className="loading loading-spinner loading-xl"></span>
                </div>
            )}
        </div>
    )
}
export default ProductOverview