'use client'
import React, { useState } from "react";
import {
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  CreditCard,
} from "lucide-react";
import { Header } from "gnm/layouts/Header";
import { Footer } from "gnm/layouts/Footer";
import Image from "next/image";

const ShoppingCartPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "BROOKE BOND RED LABEL TEA, 500 G CARTON",
      price: 7.8,
      quantity: 1,
      image: "/products/red-label-tea.png",
    },
    {
      id: 2,
      name: "BROOKE BOND RED LABEL TEA, 500 G CARTON",
      price: 7.8,
      quantity: 1,
      image: "/products/red-label-tea.png",
    },
  ])

  const [couponCode, setCouponCode] = useState("")
  const [shippingInfo, setShippingInfo] = useState({
    country: "",
    state: "",
    city: "",
    postcode: "",
  })

  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const shippingCost = 15.0
  const vatRate = 0.077 // 7.7%

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const couponDiscount = appliedCoupon ? appliedCoupon.discount : 0
  const discountedSubtotal = subtotal - couponDiscount
  const vat = discountedSubtotal * vatRate
  const total = discountedSubtotal + shippingCost + vat

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity >= 1) {
      setCartItems((items) => items.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
    }
  }

  const removeItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const applyCoupon = () => {
    // Mock coupon validation
    if (couponCode.toUpperCase() === "SAVE10") {
      setAppliedCoupon({
        code: couponCode,
        discount: 5.0,
      })
    } else if (couponCode.toUpperCase() === "WELCOME") {
      setAppliedCoupon({
        code: couponCode,
        discount: 10.0,
      })
    } else {
      alert("Invalid coupon code")
    }
    setCouponCode("")
  }

  const updateCart = () => {
    alert("Cart updated successfully!")
  }

  const emptyCart = () => {
    setCartItems([])
    setAppliedCoupon(null)
  }

  const proceedToCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!")
      return
    }
    alert("Proceeding to checkout...")
  }

  const handleShippingChange = (field, value) => {
    setShippingInfo((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="space-y-8">
          {/* Cart Items Section - Full Width */}
          <div className="w-full">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              {/* Table Header */}
              <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-gray-50 border-b border-gray-200 font-semibold text-gray-700 text-sm">
                <div className="col-span-5">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-2 text-center">Subtotal</div>
              </div>

              {/* Cart Items */}
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div key={item.id} className="border-b border-gray-200">
                    <div className="hidden md:grid grid-cols-12 gap-4 p-4 items-center">
                      {/* Product Info */}
                      <div className="col-span-5 flex items-center space-x-4">
                        <div className="w-12 h-12 bg-red-500 rounded flex-shrink-0 flex items-center justify-center">
                          <div className="w-8 h-8 bg-white rounded-sm flex items-center justify-center">
                            <div className="w-6 h-6 bg-red-500 rounded-sm"></div>
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900 text-sm leading-tight">{item.name}</h3>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="col-span-2 text-center font-semibold text-sm">CHF{item.price.toFixed(2)}</div>

                      {/* Quantity Controls */}
                      <div className="col-span-3 flex items-center justify-center">
                        <div className="flex items-center border border-gray-200 rounded">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 bg-[#476F00] hover:bg-green-700 text-white flex items-center justify-center rounded-l"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 py-1 font-medium text-sm min-w-[40px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 bg-[#476F00] hover:bg-green-700 text-white flex items-center justify-center rounded-r"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {/* Item Subtotal */}
                      <div className="col-span-1 text-center font-semibold text-sm">
                        CHF{(item.price * item.quantity).toFixed(2)}
                      </div>

                      {/* Remove Button */}
                      <div className="col-span-1 text-center">
                        <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 p-1">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="md:hidden p-4 space-y-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-16 h-16 bg-red-500 rounded flex-shrink-0 flex items-center justify-center">
                          <div className="w-12 h-12 bg-white rounded-sm flex items-center justify-center">
                            <div className="w-8 h-8 bg-red-500 rounded-sm"></div>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 text-sm leading-tight mb-2">{item.name}</h3>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">
                              Price: <span className="font-semibold text-gray-900">CHF{item.price.toFixed(2)}</span>
                            </span>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-gray-400 hover:text-red-500 p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-600">Quantity:</span>
                          <div className="flex items-center border border-gray-200 rounded">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 bg-green-600 hover:bg-green-700 text-white flex items-center justify-center rounded-l"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 py-1 font-medium text-sm min-w-[40px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 bg-green-600 hover:bg-green-700 text-white flex items-center justify-center rounded-r"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm text-gray-600">Subtotal:</span>
                          <div className="font-semibold text-gray-900">
                            CHF{(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-gray-500">
                  <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-medium">Your cart is empty</p>
                  <p className="text-sm">Add some products to get started!</p>
                </div>
              )}

              {cartItems.length > 0 && (
                <div className="p-4 bg-gray-50 border-t border-gray-200">
                  <div className="flex flex-col sm:flex-row gap-4 items-start justify-between">
                    <div className="flex w-full sm:w-auto">
                      <input
                        type="text"
                        placeholder="Coupon Code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-1 sm:w-48 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                      />
                      <button
                        onClick={applyCoupon}
                        className="px-6 py-2 bg-orange-400 text-white rounded-r-md hover:bg-orange-500 transition-colors font-medium text-sm whitespace-nowrap"
                      >
                        Apply Coupon
                      </button>
                    </div>

                    <div className="flex gap-2 w-full sm:w-auto">
                      <button
                        onClick={updateCart}
                        className="flex-1 sm:flex-none px-6 py-2 bg-[#476F00] text-white rounded-md hover:bg-green-700 transition-colors font-medium text-sm"
                      >
                        Update Cart
                      </button>
                      <button
                        onClick={emptyCart}
                        className="flex-1 sm:flex-none px-6 py-2 bg-orange-400 text-white rounded-md hover:bg-orange-500 transition-colors font-medium text-sm"
                      >
                        Empty Cart
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Basket Totals */}
          <div className="flex justify-end">
            <div className="w-full max-w-md">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 p-6 pb-4">Basket Totals</h2>

                {/* Order Summary */}
                <div className="px-6 pb-6">
                  <div className="space-y-0">
                    <div className="flex justify-between py-3 border-b border-gray-200">
                      <span className="text-gray-900 font-medium">Subtotal</span>
                      <span className="font-semibold">CHF{subtotal.toFixed(2)}</span>
                    </div>

                    {appliedCoupon && (
                      <div className="flex justify-between text-green-600 py-3 border-b border-gray-200">
                        <span>Coupon ({appliedCoupon.code})</span>
                        <span>-CHF{appliedCoupon.discount.toFixed(2)}</span>
                      </div>
                    )}

                    <div className="py-3 border-b border-gray-200">
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-900 font-medium">Shipping</span>
                        <div className="text-right">
                          <div className="text-sm">Flexible Shipping: CHF{shippingCost.toFixed(2)}</div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Shipping Options Will Be Updated During Checkout.</p>

                      <div className="mb-4">
                        <button className="text-orange-400 text-sm hover:underline font-medium">
                          Calculate Shipping
                        </button>
                      </div>

                      {/* Shipping Calculator */}
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-900 mb-1">Country / Region</label>
                          <select
                            value={shippingInfo.country}
                            onChange={(e) => handleShippingChange("country", e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                          >
                            <option value="">Select A Country / Region...</option>
                            <option value="CH">Switzerland</option>
                            <option value="DE">Germany</option>
                            <option value="FR">France</option>
                            <option value="IT">Italy</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-900 mb-1">
                            State / County (Optional)
                          </label>
                          <input
                            type="text"
                            value={shippingInfo.state}
                            onChange={(e) => handleShippingChange("state", e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder=""
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-900 mb-1">City *</label>
                          <input
                            type="text"
                            value={shippingInfo.city}
                            onChange={(e) => handleShippingChange("city", e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder=""
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-900 mb-1">Postcode / ZIP *</label>
                          <input
                            type="text"
                            value={shippingInfo.postcode}
                            onChange={(e) => handleShippingChange("postcode", e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder=""
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="py-3 border-b border-gray-200">
                      <div className="flex justify-between">
                        <span className="text-gray-900 font-medium">Vat</span>
                        <span className="font-semibold">CHF{vat.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="py-3">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span>CHF{total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={proceedToCheckout}
                    disabled={cartItems.length === 0}
                    className="w-full bg-orange-400 text-white py-3 px-6 rounded-md font-semibold hover:bg-orange-500 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center mt-4"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Proceed To Checkout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <div className="overflow-y-auto">
      <Header />
      <ShoppingCartPage />
      <Footer />
    </div>
  );
}
