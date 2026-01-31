import { Product } from "@/type"
import ProductImage from "./ProductImage"
import { PlusIcon } from "lucide-react"


interface ProductComponentProps {
    product ? : Product | null
    add? :boolean,
    handleAddTocart?: (product : Product) => void
}

const ProductComponent : React.FC<ProductComponentProps> = ({product, add, handleAddTocart}) => {
    if (!product) {
    return (
        <div className="border border-base-p rounded-3xl w-full flex items-center p-4">
            Selectionnez une produit pour voir ses details      
        </div>
    )
}
return(
    <div className="border border-base-p rounded-3xl w-full flex items-center p-4">
        <div>
              <ProductImage
                      src={product.imageUrl}
                      alt={product.name}
                      heightClass="h-30"
                      widthClass="w-30"
                    />
        </div>
        <div className="ml-4 space-y-2 flex flex-col">
            <h2 className="text-lg font-bold">{product.name}</h2>
            <div className="badge badge-warning badge-soft">
                {product.categoryName}
            </div>
            <div className="badge badge-warning badge-soft">
                {product.quantity} {product.unit}
            </div>

            {add && handleAddTocart && (
                <button
                className="btn btn-sm btn-circle btn-primary"
                onClick={() => handleAddTocart(product)}
                >
                    <PlusIcon className="w-5 h-5" />
                </button>
            )}
        </div>

    </div>
)
}
export default ProductComponent
