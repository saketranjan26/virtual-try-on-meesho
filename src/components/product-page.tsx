"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Star, Info, ChevronRight } from "lucide-react"
import { PhotoSelector } from "@/components/photo-selector"
import { MeeshoHeader } from "@/components/header"

const product = {
  name: "Stylish Multicoloured Cotton Blend Solid T-Shirt For Men | Casual Comfy Men's Long-Sleeved Regular Slim Fit V-Neck T-Shirts",
  rating: 3.8,
  ratingCount: 6173,
  reviewCount: 2566,
  price: 182,
  originalPrice: 194,
  discount: "6% off",

  thumbnails: [
    "https://images.meesho.com/images/products/417009825/xdgvk_512.avif?width=512",
    "https://images.meesho.com/images/products/417009825/lhdld_512.avif?width=512",
    "https://images.meesho.com/images/products/417009825/jrcry_512.avif?width=512",
    "https://images.meesho.com/images/products/417009825/ra7sb_512.avif?width=512"
  ].map(url => url.trim()),
  sizes: [
    { size: "S", price: "₹185" },
    { size: "M", price: "₹182" },
    { size: "L", price: "₹182" },
    { size: "XL", price: "₹182" },
    { size: "XXL", price: "₹182" },
  ],
  breadcrumbs: ["Home", "Men", "Men Western Top Wear", "Tshirts", "Stylish Multico..."]
};

export function ProductPage() {
  const [selectedSize, setSelectedSize] = useState("M")
  const [mainImage, setMainImage] = useState(product.thumbnails[0])

  return (
    <div className="min-h-screen bg-gray-50">
      <MeeshoHeader />

      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-wrap items-center gap-2 text-sm text-[#9F1F89] mb-6">
          {product.breadcrumbs.map((crumb, index) => (
            <div key={crumb} className="flex items-center gap-2">
              <span className={index === product.breadcrumbs.length - 1 ? "text-gray-600" : ""}>{crumb}</span>
              {index < product.breadcrumbs.length - 1 && <ChevronRight className="w-4 h-4" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-lg p-6">
          <div className="flex gap-4">
            <div className="flex flex-col gap-2">
              {product.thumbnails.map((thumb) => (
                <button
                  key={thumb}
                  onClick={() => setMainImage(thumb)}
                  className={`w-16 h-16 bg-gray-100 rounded-lg overflow-hidden border-2 ${
                    mainImage === thumb ? "border-purple-500" : "border-transparent hover:border-gray-300"
                  }`}
                >
                  <img
                    src={thumb}
                    alt={`${product.name} thumbnail`} 
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

          
            <div className="flex-1 aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <img 
                src={mainImage} 
                alt={product.name} 
                className="w-full h-full object-contain" 
              />
            </div>
          </div>
      
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-normal text-gray-700 mb-4 leading-relaxed">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">₹{product.price}</span>
                  <span className="text-lg text-gray-500 line-through">₹{product.originalPrice}</span>
                  <span className="text-green-600 font-medium">{product.discount}</span>
                  <Info className="w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-green-500 text-white flex items-center gap-1 rounded-full">
                  <Star className="w-3 h-3 fill-current" />
                  {product.rating}
                </Badge>
                <span className="text-sm text-gray-600">{product.ratingCount} Ratings, {product.reviewCount} Reviews</span>
              </div>

              <p className="text-sm text-gray-600 mb-4">Free Delivery</p>
            </div>

            <PhotoSelector onImageSelect={setMainImage} clothingImageUrl={product.thumbnails[0]}/>

            <div>
              <h3 className="text-lg font-medium mb-4">Select Size</h3>
              <div className="flex gap-3">
                {product.sizes.map(({ size, price }) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-2 py-1 border rounded-full text-center min-w-[70px] ${
                      selectedSize === size
                        ? "border-purple-500 bg-purple-50 text-purple-700"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    <div className="font-medium text-lg">{size}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-4">Product Details</h3>
              <p className="text-sm text-gray-700">
                <span className="font-medium">Name :</span> {product.name}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}