"use client";

import { useStore } from "@/stores/store";
import { Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export default function CartManager() {
  const { cart, removeFromCart, updateQuantity } = useStore();
  
  // Calculate total based on price * quantity
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleQtyChange = (id: string | number, val: string | null) => {
    const newQty = parseInt(val || "1");
    updateQuantity(id, newQty);
  };

  const handleRemove = (id: string | number) => {
    removeFromCart(id);
    toast.success("Removed item from cart");
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
        <div className="bg-gray-100 p-6 rounded-full mb-4">
          <ShoppingBag size={48} className="text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <Link href="/" className="bg-black text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2">
          <ArrowLeft size={20} /> Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-12">
      {/* Back Button */}
      <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-black mb-8 transition-colors font-medium">
        <ArrowLeft size={20} /> Back to Shop
      </Link>

      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="space-y-4">
        {cart.map((item) => {
          return (
            <div key={item.id} className="flex flex-col sm:flex-row sm:items-center gap-4 bg-white p-5 rounded-3xl border border-gray-100 shadow-sm transition-hover hover:shadow-md">
              <img src={item.image} alt={item.title} className="w-24 h-24 object-contain bg-gray-50 p-3 rounded-2xl" />
              
              <div className="flex-grow">
                <h3 className="font-bold text-gray-800 line-clamp-1 text-lg">{item.title}</h3>
                <p className="text-gray-400 text-xs uppercase tracking-widest font-semibold mb-2">{item.category}</p>
                <p className="font-black text-xl text-blue-600">${item.price}</p>
              </div>

              <div className="flex items-center gap-4">
                {/* Quantity Selector UI */}
                <Select
                  value={item.quantity.toString()}
                  onValueChange={(val) => handleQtyChange(item.id, val)}
                >
                  <SelectTrigger className="w-24 h-9 bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl font-bold text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-black">
                    <SelectValue placeholder={`Qty: ${item.quantity}`} />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <SelectItem key={num} value={num.toString()}>
                        Qty: {num}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <button 
                  onClick={() => handleRemove(item.id)}
                  className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all"
                  title="Remove item"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <span className="text-gray-500 font-medium">Subtotal</span>
          <span className="text-3xl font-black text-gray-900">${totalPrice.toFixed(2)}</span>
        </div>
        <button className="w-full bg-black text-white py-5 rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-lg hover:shadow-black/20">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
