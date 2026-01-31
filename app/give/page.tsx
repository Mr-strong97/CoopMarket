"use client"
import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import type { OrderItem, Product } from "@/type";
import { deductStockWithTransaction, readProduct } from "../actions";
import Wrapper from "../components/Wrapper";
import ProductComponent from "../components/ProductComponent";
import EmptyState from "../components/EmptyState";
import { toast } from "react-toastify";
import { Trash } from "lucide-react";
import ProductImage from "../components/ProductImage";
import CategoryChart from "../components/CategoryChart";
import ProductOverview from "../components/ProductOverview";
import RecentTransactions from "../components/RacentTransaction";
import StockSummaryTable from "../components/StockSummaryTable";

const page = () => {

     const { user } = useUser()
  const email = user?.primaryEmailAddress?.emailAddress as string
const [products, setProducts] = useState<Product[]>([])
const [order, setOrder] = useState<OrderItem[]>([])
const [searchQuery, setSearchQuery] = useState<string>("")
const [selectedProductIds, setSelectedProductIds] = useState<string[]>([])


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



  const filteredAvailableProducts = products
  .filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  )
  .filter((product) => !selectedProductIds.includes(product.id))
  .slice(0, 10);

 
    const handleAddToCart = (product: Product) => {
        setOrder((prevOrder) => {
            const existingProduct = prevOrder.find((item) => item.productId === product.id)
            let updatedOrder
            if (existingProduct) {
                updatedOrder = prevOrder.map((item) =>
                    item.productId === product.id ?
                        {
                            ...item,
                            quantity: Math.min(item.quantity + 1, product.quantity)
                        } : item
                )
            } else {
                updatedOrder = [
                    ...prevOrder,
                    {
                        productId: product.id,
                        quantity: 1,
                        unit: product.unit,
                        imageUrl: product.imageUrl,
                        name: product.name,
                        availableQuantity: product.quantity,
                    }

                ]
            }

            setSelectedProductIds((prevSelected) =>
                prevSelected.includes(product.id)
                    ? prevSelected
                    : [...prevSelected, product.id]
            )
            return updatedOrder
        })
    }


    const handleQuantityChange = (productId: string, quantity: number) => {
        setOrder((prevOrder) =>
            prevOrder.map((item) =>
                item.productId === productId ? { ...item, quantity } : item
            )
        )
    }

    const handleRemoveFromCart = (productId: string) => {
        setOrder((prevOrder) => {
            const updatedOrder = prevOrder.filter((item) => item.productId !== productId)
            setSelectedProductIds((prevSelectedProductIds) =>
                prevSelectedProductIds.filter((id) => id !== productId)
            )
            return updatedOrder
        })
    }


    const handleSubmit = async () => {
        try {
            if (order.length == 0) {
                toast.error("Veuillez ajouter des produits à la commande.")
                return
            }
            const response = await deductStockWithTransaction(order, email)

            if (response?.success) {
                toast.success("Don confirmé avec succès !")
                setOrder([])
                setSelectedProductIds([])
                fetchProducts();
            } else {
                toast.error(`${response?.message}`)
            }
        } catch (error) {
            console.error(error)
        }
    }


 return (
     <Wrapper>
      <div className="flex flex-col md:flex-row">
        <div className="md:w-2/3">
          <ProductOverview email={email} />
          <CategoryChart email={email} />
          <RecentTransactions email={email} />
        </div>
        <div className="md:ml-4 md:mt-0 mt-4 md:w-1/3">
          <StockSummaryTable email={email} />
        </div>
      </div>
    </Wrapper>
);
}

export default page;