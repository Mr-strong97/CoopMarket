import React from 'react'
import Image from 'next/image'

interface ProductImageProps {
  src: string
  alt: string
  heightClass: string
  widthClass: string
}

const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  heightClass,
  widthClass
}) => {
  return (
    <div className="avatar">
      <div className={`mask mask-squircle ${widthClass} ${heightClass}`}>
        <Image
          src={src}
          alt={alt}
          width={500}
          height={500}
          quality={100}
          className="object-cover"
        />
      </div>
    </div>
  )
}

export default ProductImage
