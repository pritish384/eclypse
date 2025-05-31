"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Trash2, Plus, Minus } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Check, MapPin, CreditCard, ShoppingCart } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

// Fetch product details from Supabase and merge with cart quantities
async function fetchProductsFromSupabase(cartItems: LocalCartItem[]) {
  // Array to hold fetched products
  const fetchedProducts = [];

  for (const item of cartItems) {
    if (!item.id || !item.variant) continue;

    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('product_id', item.id)
      .eq('variant', item.variant)
      .single(); // expecting only one product per id+variant

    if (error) {
      console.error(`Error fetching product with id=${item.id} and variant=${item.variant}:`, error);
      continue;
    }

    if (data) {
      fetchedProducts.push(data);
    }
  }

  return fetchedProducts;
}


// Local cart item shape
interface LocalCartItem {
  id: number;
  quantity: number;
  variant: string; // Added variant property
}

// Cart item shape for UI
interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image_url: string;
  variant: string; // Added variant property
}

export default function CartPage() {
  const router = useRouter();

  // Step control: 1=Summary, 2=Address, 3=Payment
  const [step, setStep] = useState<number>(1);
  const steps = [
    { title: "Summary", icon: ShoppingCart },
    { title: "Address", icon: MapPin },
    { title: "Payment", icon: CreditCard },
  ];

  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Load cart from localStorage and fetch product details
  useEffect(() => {
    const localCart = localStorage.getItem("cart");
    if (localCart) {
      const parsedCart: LocalCartItem[] = JSON.parse(localCart);
      (async () => {
        try {
          const products = await fetchProductsFromSupabase(parsedCart);
          const items = products.map((product) => ({
            id: product.product_id,
            name: product.name,
            price: product.price,
            quantity:
              parsedCart.find(
                (item) =>
                  item.id === product.product_id &&
                  item.variant === product.variant
              )?.quantity || 1,
            image_url: product.image_url,
            variant: product.variant, // Ensure variant is set
          }));
          setCartItems(items);
        } catch (error) {
          console.error("Error fetching products:", error);
          toast.error("Failed to load cart items");
        } finally {
          setLoading(false);
        }
      })();
    } else {
      setLoading(false);
    }
  }, []);

  // Helper to update localStorage and state
  const updateCart = (items: CartItem[]) => {
    setCartItems(items);
    const localCart = items.map(({ id, quantity, variant }) => ({ id, quantity, variant }));
    localStorage.setItem("cart", JSON.stringify(localCart));
  };

  // Quantity handlers
  const handleQuantityChange = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    const updated = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    updateCart(updated);
  };
  const incrementQuantity = (id: number) => {
    const updated = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateCart(updated);
  };
  const decrementQuantity = (id: number) => {
    const updated = cartItems.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    updateCart(updated);
  };

  // Remove handler
  const handleRemove = (id: number) => {
    const updated = cartItems.filter((item) => item.id !== id);
    updateCart(updated);
    toast.success("Item removed from cart");
  };

  // Promo code
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === "save100") {
      setDiscount(100);
      toast.success("Promo code applied! You saved ₹100");
    } else {
      setDiscount(0);
      toast.error("Invalid promo code");
    }
  };

  // Totals
  const SHIPPING = 200;
  const TAX_RATE = 0.18;
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + tax + SHIPPING - discount;

  // Step navigation
  const handleNext = () => {
    if (step < steps.length) setStep((prev) => prev + 1);
  };
  const handleBack = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  // Empty cart UI
  if (!loading && cartItems.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-full min-h-screen px-4">
        <Image
          src="/empty-cart.png"
          alt="Empty Cart"
          width={140}
          height={140}
          className="opacity-70 mb-4"
        />
        <p className="text-muted-foreground text-lg font-medium mb-4">
          Your cart is empty.
        </p>
        <Button size="lg" onClick={() => router.push("/#pricing")}>
          Start Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Step Indicator */}
      <div className="flex justify-center items-center space-x-6 mb-12">
        {steps.map(({ title, icon: Icon }, idx) => {
          const isCompleted = step > idx + 1;
          const isCurrent = step === idx + 1;
          return (
            <React.Fragment key={title}>
              <div className="flex flex-col items-center space-y-2">
                <div
                  className={cn(
                    "w-14 h-14 flex items-center justify-center rounded-full border text-sm font-semibold cursor-default transition-all duration-300 ease-in-out",
                    {
                      "bg-green-600 text-white border-green-600 shadow-lg scale-110":
                        isCompleted,
                      "bg-primary text-white border-primary animate-pulse scale-105":
                        isCurrent && !isCompleted,
                      "bg-gray-300 text-gray-600 border-gray-300":
                        !isCompleted && !isCurrent,
                    }
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-7 h-7" />
                  ) : (
                    <Icon className="w-6 h-6" />
                  )}
                </div>
                <p
                  className={cn(
                    "text-sm font-semibold transition-colors duration-300 ease-in-out",
                    {
                      "text-green-600": isCompleted,
                      "text-primary": isCurrent && !isCompleted,
                      "text-gray-500": !isCompleted && !isCurrent,
                    }
                  )}
                >
                  {title}
                </p>
              </div>
              {idx !== steps.length - 1 && (
                <div
                  className={cn(
                    "h-1 rounded-full transition-all duration-500 ease-in-out",
                    {
                      "bg-green-600": isCompleted,
                      "bg-gray-300": !isCompleted,
                    }
                  )}
                  style={{
                    width: isCompleted ? "56px" : "28px",
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Step Content */}
      {step === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="md:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <Card key={`${item.id}-${item.variant}`} className="shadow-md">
                <CardContent className="flex flex-col sm:flex-row p-4 gap-4 sm:gap-5 items-center">
                  <Image
                    src={item.image_url}
                    width={100}
                    height={100}
                    alt={item.name}
                    className="rounded object-cover flex-shrink-0"
                  />
                  <div className="flex-1 w-full flex flex-col items-center sm:items-start">
                    <h3 className="font-semibold text-lg text-center sm:text-left">{item.name}</h3>
                    <p className="text-muted-foreground text-base mt-1 text-center sm:text-left">
                      ₹{item.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500 mt-1 text-center sm:text-left">
                      Variant: {item.variant}
                    </p>
                  </div>
                  {/* Quantity controls */}
                  <div className="flex items-center space-x-2 mt-3 sm:mt-0">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => decrementQuantity(item.id)}
                      disabled={item.quantity === 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <Input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (!isNaN(val) && val > 0) {
                          handleQuantityChange(item.id, val);
                        }
                      }}
                      className="w-16 text-center"
                      aria-label="Quantity input"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => incrementQuantity(item.id)}
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemove(item.id)}
                    aria-label="Remove item"
                    className="mt-3 sm:mt-0"
                  >
                    <Trash2 className="w-5 h-5 text-destructive" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          {/* Summary Panel */}
          <div className="space-y-6 sticky top-28">
            <Card className="shadow-lg">
              <CardHeader>
                <h2 className="text-2xl font-semibold">Summary</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-base">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base">
                  <span>Tax (18%)</span>
                  <span>₹{tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base">
                  <span>Shipping</span>
                  <span>₹{SHIPPING.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-base text-green-600 font-semibold">
                    <span>Discount</span>
                    <span>- ₹{discount.toLocaleString()}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
                <div className="flex space-x-2">
                  <Input
                    placeholder="Promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    aria-label="Promo code input"
                  />
                  <Button onClick={applyPromoCode} aria-label="Apply promo code">
                    Apply
                  </Button>
                </div>
                <Button
                  className="w-full"
                  onClick={handleNext}
                  disabled={cartItems.length === 0}
                >
                  Proceed to Address
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {step === 2 && <AddressStep onBack={handleBack} onNext={handleNext} />}

      {step === 3 && (
        <PaymentStep
          total={total}
          onBack={handleBack}
          onPlaceOrder={() => {
            toast.success("Order placed successfully!");
            // Clear cart after order
            setCartItems([]);
            localStorage.removeItem("cart");
            setTimeout(() => router.push("/"), 1500);
          }}
        />
      )}
    </div>
  );
}

// Address Step Component
interface AddressStepProps {
  onBack: () => void;
  onNext: () => void;
}
function AddressStep({ onBack, onNext }: AddressStepProps) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [phone, setPhone] = useState("");

  const isValid =
    name.trim() !== "" &&
    address.trim() !== "" &&
    city.trim() !== "" &&
    state.trim() !== "" &&
    zip.trim() !== "" &&
    phone.trim() !== "";

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <MapPin className="w-6 h-6 text-primary" /> Shipping Address
        </h2>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Full Name"
        />
        <Input
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          aria-label="Address"
        />
        <Input
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          aria-label="City"
        />
        <Input
          placeholder="State"
          value={state}
          onChange={(e) => setState(e.target.value)}
          aria-label="State"
        />
        <Input
          placeholder="ZIP / Postal Code"
          value={zip}
          onChange={(e) => setZip(e.target.value)}
          aria-label="ZIP code"
        />
        <Input
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          aria-label="Phone number"
          type="tel"
        />
        <div className="flex justify-between mt-6">
          <Button variant="outline" onClick={onBack}>
            Back to Summary
          </Button>
          <Button onClick={onNext} disabled={!isValid}>
            Proceed to Payment
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Payment Step Component
interface PaymentStepProps {
  total: number;
  onBack: () => void;
  onPlaceOrder: () => void;
}
function PaymentStep({ total, onBack, onPlaceOrder }: PaymentStepProps) {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [nameOnCard, setNameOnCard] = useState("");

  const isValid =
    cardNumber.trim().length === 16 &&
    /^[0-9]{2}\/[0-9]{2}$/.test(expiry) &&
    cvc.trim().length === 3 &&
    nameOnCard.trim() !== "";

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <CreditCard className="w-6 h-6 text-primary" /> Payment Details
        </h2>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input
          placeholder="Card Number (16 digits)"
          value={cardNumber}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, "");
            if (val.length <= 16) setCardNumber(val);
          }}
          maxLength={16}
          aria-label="Card number"
          inputMode="numeric"
        />
        <Input
          placeholder="Expiry (MM/YY)"
          value={expiry}
          onChange={(e) => {
            let val = e.target.value;
            if (
              val.length === 2 &&
              expiry.length === 1 &&
              !val.includes("/")
            ) {
              val = val + "/";
            }
            if (val.length <= 5) setExpiry(val);
          }}
          maxLength={5}
          aria-label="Expiry date"
        />
        <Input
          placeholder="CVC"
          value={cvc}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, "");
            if (val.length <= 3) setCvc(val);
          }}
          maxLength={3}
          aria-label="CVC"
          inputMode="numeric"
        />
        <Input
          placeholder="Name on Card"
          value={nameOnCard}
          onChange={(e) => setNameOnCard(e.target.value)}
          aria-label="Name on card"
        />
        <div className="flex justify-between mt-6">
          <Button variant="outline" onClick={onBack}>
            Back to Address
          </Button>
          <Button onClick={onPlaceOrder} disabled={!isValid}>
            Pay ₹{total.toLocaleString()}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
