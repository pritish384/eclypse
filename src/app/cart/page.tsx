"use client"
import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"
import { Trash2, Plus, Minus } from "lucide-react"
import Image from "next/image"

export default function CartPage() {
    const router = useRouter()

    const handleRedirect = (url: string) => router.push(url)

    const [step, setStep] = useState<"summary" | "address" | "payment">("summary")

    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            name: "Silhouette Vermillion",
            price: 7999,
            image: "/grid-img-3.png",
            quantity: 1,
        },
    ])

    const [promoCode, setPromoCode] = useState("")
    const [discount, setDiscount] = useState(0)

    const SHIPPING = 200
    const TAX_RATE = 0.18

    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    )
    const tax = Math.round(subtotal * TAX_RATE)
    const total = subtotal + tax + SHIPPING - discount

    const handleQuantityChange = (id: number, delta: number) => {
        setCartItems(items =>
            items.map(item =>
                item.id === id
                    ? {
                        ...item,
                        quantity: Math.max(1, item.quantity + delta),
                    }
                    : item
            )
        )
    }

    const handleRemove = (id: number) => {
        setCartItems(items => items.filter(item => item.id !== id))
    }

    const applyPromoCode = () => {
        if (promoCode.toLowerCase() === "save100") {
            setDiscount(100)
            toast.success("Promo code applied! You saved ₹100", { style: { color: "green" } })
        } else {
            setDiscount(0)
            toast.error("Invalid promo code", { style: { color: "red" } })
        }
    }

    const handleCheckout = () => {
        if (step === "summary") {
            setStep("address")
        } else if (step === "address") {
            setStep("payment")
        } else {
            alert("Order Placed!")
            // Submit final order
        }
    }

    const handleBack = () => {
        if (step === "payment") {
            setStep("address")
        } else if (step === "address") {
            setStep("summary")
        }
    }

    if (cartItems.length === 0) {
        return (
            <div className="flex flex-col justify-center items-center h-full min-h-screen">
                <Image
                    src="/empty-cart.png"
                    alt="Empty Cart"
                    width={140}
                    height={140}
                    className="opacity-70 mb-2"
                />
                <span className="text-muted-foreground text-lg font-medium">
                    Your cart is empty.
                </span>
                <Button
                    size="lg"
                    className="mt-6"
                    onClick={() => handleRedirect("/#pricing")}
                >
                    Start Shopping
                </Button>
            </div>
        )
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            {step === "summary" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-6">
                        {cartItems.map((item) => (
                            <Card key={item.id}>
                                <CardContent className="flex p-4 gap-4 items-center">
                                    <Image
                                        src={item.image}
                                        width={80}
                                        height={80}
                                        alt={item.name}
                                        className="w-20 h-20 rounded object-cover"
                                    />
                                    <div className="flex-1">
                                        <h2 className="font-semibold text-lg">{item.name}</h2>
                                        <p className="text-muted-foreground">₹{item.price}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() => handleQuantityChange(item.id, -1)}
                                        >
                                            <Minus className="w-4 h-4" />
                                        </Button>
                                        <Input
                                            type="number"
                                            min={1}
                                            value={item.quantity}
                                            onChange={e =>
                                                handleQuantityChange(item.id, Number(e.target.value) - item.quantity)
                                            }
                                            className="w-16 text-center"
                                        />
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() => handleQuantityChange(item.id, 1)}
                                        >
                                            <Plus className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => handleRemove(item.id)}
                                    >
                                        <Trash2 className="w-4 h-4 text-destructive" />
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <h2 className="text-xl font-semibold">Summary</h2>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span>Tax (GST {TAX_RATE * 100}%)</span>
                                    <span>₹{tax}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span>Shipping</span>
                                    <span>₹{SHIPPING}</span>
                                </div>
                                {discount > 0 && (
                                    <div className="flex justify-between text-sm text-green-600 font-medium">
                                        <span>Discount</span>
                                        <span>-₹{discount}</span>
                                    </div>
                                )}
                                <Separator />
                                <div className="flex justify-between font-medium text-base">
                                    <span>Total</span>
                                    <span>₹{total}</span>
                                </div>
                                <div className="flex gap-2">
                                    <Input
                                        placeholder="Promo code"
                                        value={promoCode}
                                        onChange={e => setPromoCode(e.target.value)}
                                    />
                                    <Button onClick={applyPromoCode}>Apply</Button>
                                </div>
                                <Button className="w-full" onClick={handleCheckout}>
                                    Proceed to Address
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}

            {step === "address" && (
                <div className="max-w-xl mx-auto space-y-6">
                    <Card>
                        <CardHeader>
                            <h2 className="text-xl font-semibold">Shipping Address</h2>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Input placeholder="Full Name" />
                            <Input placeholder="Phone Number" />
                            <Input placeholder="Street Address" />
                            <Input placeholder="City" />
                            <Input placeholder="Zip Code" />
                            <div className="flex justify-between gap-2">
                                <Button onClick={handleBack} variant="outline" className="w-full">
                                    Back to Cart
                                </Button>
                                <Button onClick={handleCheckout} className="w-full">
                                    Proceed to Payment
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {step === "payment" && (
                <div className="max-w-xl mx-auto space-y-6">
                    <Card>
                        <CardHeader>
                            <h2 className="text-xl font-semibold">Payment</h2>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Input placeholder="Card / UPI ID" />
                            <div className="flex justify-between gap-2">
                                <Button onClick={handleBack} variant="outline" className="w-full">
                                    Back to Address
                                </Button>
                                <Button onClick={handleCheckout} className="w-full">
                                    Place Order
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    )
}