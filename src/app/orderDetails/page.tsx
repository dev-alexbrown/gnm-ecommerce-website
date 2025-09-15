'use client'

import { useState } from "react"
import { Header } from "gnm/layouts/Header";
import { Footer } from "gnm/layouts/Footer";

function OrderDetails() {
    const [deliverToDifferentAddress, setDeliverToDifferentAddress] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");
    const [formData, setFormData] = useState({
      firstName: "",
      lastName: "",
      country: "",
      streetAddress: "",
      city: "",
      state: "Geneva",
      postcode: "",
      phone: "",
      email: "",
      orderNotes: "",
    });
  
    const handleInputChange = (field: keyof typeof formData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    };
  
    const handlePlaceOrder = () => {
      // Simple client-side validation for demo
      if (!formData.firstName || !formData.lastName || !formData.email) {
        alert("Please fill in required fields marked with *.");
        return;
      }
      alert("Order placed successfully!");
    };
  
    return (
      <section className="mx-auto max-w-6xl px-4">
        {/* Billing Details Form */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Billing Details</h2>
  
            {/* First Name & Last Name */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-800">First Name *</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  className="mt-1 w-full rounded-md border border-gray-300 p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-800">Last Name *</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  className="mt-1 w-full rounded-md border border-gray-300 p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400"
                />
              </div>
            </div>
  
            {/* Country/Region */}
            <div className="mt-5">
              <label className="block text-sm font-medium text-gray-800">Country/Region *</label>
              <input
                type="text"
                value={formData.country}
                onChange={(e) => handleInputChange("country", e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>
  
            {/* Street Address */}
            <div className="mt-5">
              <label className="block text-sm font-medium text-gray-800">Street Address *</label>
              <input
                type="text"
                placeholder="House Number And Street Name, Apartment, Suite, Unit, Etc. (Optional)"
                value={formData.streetAddress}
                onChange={(e) => handleInputChange("streetAddress", e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>
  
            {/* Town / City */}
            <div className="mt-5">
              <label className="block text-sm font-medium text-gray-800">Town / City *</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => handleInputChange("city", e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>
  
            {/* State / County */}
            <div className="mt-5">
              <label className="block text-sm font-medium text-gray-800">State / County (Optional)</label>
              <select
                value={formData.state}
                onChange={(e) => handleInputChange("state", e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400"
              >
                <option>Geneva</option>
                <option>Zurich</option>
                <option>Bern</option>
                <option>Basel</option>
              </select>
            </div>
  
            {/* Postcode / ZIP */}
            <div className="mt-5">
              <label className="block text-sm font-medium text-gray-800">Postcode / ZIP *</label>
              <input
                type="text"
                value={formData.postcode}
                onChange={(e) => handleInputChange("postcode", e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>
  
            {/* Phone */}
            <div className="mt-5">
              <label className="block text-sm font-medium text-gray-800">Phone *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>
  
            {/* Email Address */}
            <div className="mt-5">
              <label className="block text-sm font-medium text-gray-800">Email Address *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>
          </div>
  
          {/* Right column */}
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input
                  id="different-address"
                  type="checkbox"
                  checked={deliverToDifferentAddress}
                  onChange={(e) => setDeliverToDifferentAddress(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-gray-600 focus:ring-gray-500"
                />
                <label htmlFor="different-address" className="text-sm font-medium text-gray-800">
                  Deliver To A Different Address?
                </label>
              </div>
            </div>
  
            <div className="mt-5">
              <label className="block text-sm font-medium text-gray-800">Order Notes (Optional)</label>
              <textarea
                value={formData.orderNotes}
                onChange={(e) => handleInputChange("orderNotes", e.target.value)}
                placeholder="Notes About Your Order, E.g. Special Notes For Delivery."
                className="mt-1 h-28 w-full rounded-md border border-gray-300 p-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>
          </div>
        </div>
  
        {/* Order Summary Table */}
        <div className="mt-10">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Your Order</h2>
          <div className="overflow-hidden rounded-md border border-gray-300">
            <table className="w-full border-collapse">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-300">
                  <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">Product</th>
                  <th className="py-3 px-4 text-right text-sm font-medium text-gray-700">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-300">
                  <td className="px-4 py-3 text-sm text-gray-900">RED LABEL LOOSE TEA 450G × 1</td>
                  <td className="px-4 py-3 text-right text-sm text-gray-900">CHF7.80</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">Subtotal</td>
                  <td className="px-4 py-3 text-right text-sm text-gray-900">CHF7.80</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">Shipping</td>
                  <td className="px-4 py-3 text-right text-sm text-gray-900">Flexible Shipping: CHF9.99</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">Vat</td>
                  <td className="px-4 py-3 text-right text-sm text-gray-900">CHF0.46</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">Total</td>
                  <td className="px-4 py-3 text-right text-sm font-semibold text-gray-900">CHF18.25</td>
                </tr>
              </tbody>
            </table>
          </div>
  
          {/* Payment Methods */}
          <div className="mt-6 rounded-md bg-gray-100 p-4">
            <div className="space-y-4">
              {/* Cash on Delivery */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="cash"
                    id="cash"
                    checked={paymentMethod === "cash"}
                    onChange={(e) => setPaymentMethod(e.target.value as "cash" | "card")}
                    className="h-4 w-4 border-gray-300 text-gray-600 focus:ring-gray-500"
                  />
                  <label htmlFor="cash" className="text-sm font-medium text-gray-900">
                    Cash On Delivery
                  </label>
                </div>
                {paymentMethod === "cash" && (
                  <div className="ml-6 rounded bg-gray-200 p-2 text-sm text-gray-700">Pay With Cash Upon Delivery.</div>
                )}
              </div>
  
              {/* Credit/Debit Cards */}
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="card"
                    id="card"
                    checked={paymentMethod === "card"}
                    onChange={(e) => setPaymentMethod(e.target.value as "cash" | "card")}
                    className="h-4 w-4 border-gray-300 text-gray-600 focus:ring-gray-500"
                  />
                  <label htmlFor="card" className="text-sm font-medium text-gray-900">
                    Credit/Debit Cards
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#2E77BC] px-2 py-1 text-xs font-semibold text-white">AMEX</span>
                  <span className="rounded bg-[#FF6000] px-2 py-1 text-xs font-semibold text-white">Discover</span>
                  <span className="rounded bg-[#1A1F71] px-2 py-1 text-xs font-semibold text-white">VISA</span>
                  <span className="rounded bg-[#EB001B] px-2 py-1 text-xs font-semibold text-white">Mastercard</span>
                </div>
              </div>
            </div>
  
            {/* Privacy Policy */}
            <div className="mt-4 text-xs text-gray-600">
              Your Personal Data Will Be Used To Process Your Order, Support Your Experience Throughout This Website, And For Other Purposes Described In Our
              <a href="#" className="ml-1 text-blue-600 underline hover:text-blue-700">
                Privacy Policy
              </a>
              .
            </div>
  
            {/* Place Order Button */}
            <div className="mt-4 flex justify-end">
              <button
                onClick={handlePlaceOrder}
                className="rounded-md bg-brand px-6 py-2 text-white transition-colors hover:brightness-95"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

export default function Home() {
  return (
    <div className="overflow-y-auto">
      <Header />
      <OrderDetails />
      <Footer />
    </div>
  )
}