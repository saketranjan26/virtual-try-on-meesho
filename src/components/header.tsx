"use client"

import { Search, ShoppingCart, User } from "lucide-react"

export function MeeshoHeader() {
  return (
    <div className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-[#9F1F89]">meesho</div>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Try Saree, Kurti or Search by Product Code"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-sm">
              <div className="font-medium">Become a</div>
              <div className="text-[#9F1F89]">Supplier</div>
            </div>
            <div className="text-sm">
              <div className="font-medium">Investor</div>
              <div className="text-gray-600">Relations</div>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <User className="w-4 h-4" />
              <span>Profile</span>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <ShoppingCart className="w-4 h-4" />
              <span>Cart</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-2 border-t">
        <div className="flex items-center gap-8 text-sm">
          <span className="text-[#9F1F89] font-medium">Women Ethnic</span>
          <span>Women Western</span>
          <span>Men</span>
          <span>Kids</span>
          <span>Home & Kitchen</span>
          <span>Beauty & Health</span>
          <span>Jewellery & Accessories</span>
          <span>Bags & Footwear</span>
          <span>Electronics</span>
          <span>Sports & Fitness</span>
          <span>Car & Motor</span>
        </div>
      </div>
    </div>
  )
}
