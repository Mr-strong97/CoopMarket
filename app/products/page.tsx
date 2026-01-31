"use client"

import Wrapper from "../components/Wrapper"
import { useUser } from "@clerk/nextjs"
import { useState, useEffect } from "react"
import { Product } from "@/type"
import { readProduct } from "../actions"
import EmptyState from "../components/EmptyState"
import ProductImage from "../components/ProductImage"
import Link from "next/link"
import { Trash } from "lucide-react"
import { deleteProduct } from "../actions"
import { toast } from "react-toastify"


const Page = () => {
  const { user } = useUser()
  const email = user?.primaryEmailAddress?.emailAddress as string
  const [products, setProducts] = useState<Product[]>([])

  const fetchProducts = async () => {
    try {
      if (email) {
        const data = await readProduct(email)
        if (data) {
          setProducts(data)
        }
      }
    } catch (error) {
      console.log("Error fetching products", error)
    }
  }

  //useEffect AU BON ENDROIT

  useEffect(() => {
    if (email) {
      fetchProducts()
    }
  }, [email])
  
  const handleDeleteProduct = async (product : Product) => {
    const confirmDelete = confirm("Voulez-vous vraiment supprimer ce produit ?")
    if (!confirmDelete) return;
    try {
        if (product.imageUrl) {
            const resDelete = await fetch(`/api/upload`, {
                method : 'DELETE',
                headers : {
                    'Content-Type' : 'application/json'
                },
                body : JSON.stringify({path : product.imageUrl})
            })
            const dataDelete = await resDelete.json()
            if (!dataDelete.success) {
                throw new Error("Erreur lors de la suppression de l'image")
            }else{
              if(email){
                await deleteProduct(product.id, email)
                await fetchProducts()
                toast.success("Produit supprimé avec succès")
              }
            }
        }
        
     
      }
     catch (error) {
      console.log(error)
    }
    fetchProducts()
  }
  

  return (
    <Wrapper>
      <div className="overflow-x-auto">
        {products.length === 0 ? (
          <EmptyState
            message="Aucun produit trouvé"
            iconComponent="PackageSearch"
          />
        ) : (
          <table className="table w-full">
            <thead>
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Nom</th>
                <th>Description</th>
                <th>Prix</th>
                <th>Quantité</th>
                <th>Unité</th>
                <th>Catégorie</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product, index) => (
                <tr key={product.id}>
                  <th>{index + 1}</th>

                  <td>
                    <ProductImage
                      src={product.imageUrl}
                      alt={product.name}
                      heightClass="h-12"
                      widthClass="w-12"
                    />
                  </td>

                  <td>{product.name}</td>
                  <td className="truncate max-w-xs">
                    {product.description}
                  </td>
                  <td>{product.price} €</td>
                  <td className="capitalize">{product.quantity}</td>
                  <td className="capitalize">{product.unit}</td>
                  <td>{product.categoryName}</td>

                  <td className="flex gap-2 flex-col">
                    <Link className="btn btn-xs w-fit btn-primary" href={`/update-product/${product.id}`}>Modifier</Link>
                    <button className="btn btn-xs w-fit bg-orange-500 text-white">
                        <Trash className="w-4 h-4" onClick={() => handleDeleteProduct(product)}/>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Wrapper>
  )
}

export default Page
