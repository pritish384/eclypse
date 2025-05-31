"use client";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/cardContext";
import { useState } from "react";
import { toast } from "sonner"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Avatar } from "@/components/ui/avatar";
import { Roboto } from "next/font/google";
import { Card, CardContent, CardTitle } from "@/components/ui/card";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"], // Choose what you need
});

const sizeOptions = ["XS", "S", "M", "L", "XL"];

export default function Home() {
  const { addToCart ,cart } = useCart();
  const [size, setSize] = useState(sizeOptions[0]);
  const productId = "silhouette-no-1-vermilion"; 


function handleAddToCart() {
  addToCart({ id: productId, variant: size, quantity: 1 });

  toast.success("Success!", {
    description: `You added 1 ${size} size to your cart. You can continue shopping or go to your cart to checkout.`,
    duration: 5000,
    action: {
      label: "View Cart",
      onClick: () => {
        window.location.href = "/cart";
      },
    },
   
  });
}




  return (
    <div className="w-full px-4 sm:px-10 py-4 mt-10 flex flex-col items-start min-h-screen gap-5 font-[family-name:var(--font-geist-sans)]">
      <div className="flex flex-row w-full place-content-between items-end">
        <h1 className="text-5xl font-bold">Eclypse&reg;</h1>
        <span className="text-lg font-semibold tracking-tighter">
          &copy; 2025
        </span>
      </div>
      <div className="aspect-video rounded-md overflow-hidden relative">
        <video
          src="/hero.mp4"
          autoPlay
          loop
          muted
          className="object-cover w-full h-full"
        />
      </div>
      <p
        id="overview"
        className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-10 sm:mt-20 max-w-full sm:max-w-3xl leading-snug sm:leading-tight"
      >
        Rooted in a philosophy of quiet luxury,
        <br className="hidden sm:block" />
        our garments are designed to speak softly
        <br className="hidden sm:block" />
        in cut, in movement, in presence.
      </p>

      <p className="text-xl font-bold mt-6 mb-30 max-w-2xl">
        <a
          href="https://eclypse.store"
          className="group inline-flex items-center px-5 py-2 rounded-md border border-transparent bg-transparent transition-all duration-200 underline underline-offset-4 decoration-2 hover:bg-black hover:text-white hover:decoration-transparent hover:border-black focus:outline-none"
          style={{ textUnderlinePosition: "under" }}
        >
          <span className="transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300 ease-out">
            Learn more about Eclypse
          </span>
          <ExternalLink className="inline ml-2 align-baseline transition-transform duration-200 group-hover:hidden" />
        </a>
      </p>

      {/* make a grid */}
      <div className="w-full flex flex-col">
        <div className="w-full space-y-3 sm:space-y-6">
          {/* Top Row: img1 and img2 */}
          <div className="flex gap-3 sm:gap-6 w-full">
            <div className="relative flex-grow-[883]">
              <div className="relative w-full aspect-[883/489] overflow-hidden rounded-md">
                <video
                  src="/grid-video.mp4"
                  autoPlay
                  loop
                  muted
                  className="object-cover absolute top-0 left-0 w-full h-full"
                />
              </div>
            </div>
            <div className="relative flex-grow-[424]">
              <div className="relative w-full aspect-[424/489]">
                <Image
                  src="/grid-img-2.png"
                  alt="Image 2"
                  fill
                  className="object-cover rounded-md"
                />
              </div>
            </div>
          </div>

          {/* Bottom Row: img3, img4, img5 */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 w-full">
            {["3", "4", "5"].map((num) => (
              <div key={num} className="relative w-full aspect-[424/397]">
                <Image
                  src={`/grid-img-${num}.png`}
                  alt={`Image ${num}`}
                  fill
                  className="object-cover rounded-md"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full mt-30 mb-30">
        <h3 className="text-3xl mb-4">Silhouette No. 1 - Vermilion</h3>
      </div>

      <div
        id="pricing"
        className="w-full flex flex-col md:flex-row items-center rounded-md overflow-hidden items-stretch"
      >
        <div className="w-full md:w-1/3">
          <video
        src="/product-demo.mp4"
        autoPlay
        loop
        muted
        className="object-cover w-full h-full"
          />
        </div>
        <div className="w-full md:w-2/3 bg-black">
          <div className="p-4 sm:p-6 text-white">
        <p className="text-sm mb-4 max-w-md">
          A tailored composition in motion. Cut from structured wool with a
          sculpted shoulder and softened hem, this piece captures presence
          without force. Worn here in the stillness of a city in motion.
        </p>
        {/* grid of 1 row 3 columns image */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-6">
          {["1", "2", "3"].map((num) => (
            <div key={num} className="relative w-full aspect-[208/198]">
          <Image
            src={`/product-img-${num}.jpg`}
            alt={`Product Image ${num}`}
            fill
            className="object-cover rounded-md"
          />
            </div>
          ))}
        </div>
        <hr className="my-6 sm:my-10 border-t border-gray-200" />
        {/* mrp */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 items-start sm:items-end">
          <span className="text-2xl sm:text-3xl font-bold">₹ 7,999</span>
          <span className="text-xs sm:text-sm text-gray-400">
            MRP incl. of all taxes
          </span>
        </div>
        <div className="flex flex-col sm:flex-row mt-6 sm:mt-8 gap-2 sm:gap-6 items-start sm:items-end">
          <span className="text-lg sm:text-xl text-gray-400">
            Please select a size
          </span>
              <Dialog>
      <DialogTrigger asChild>
        <a className="text-md text-gray-400 underline cursor-pointer">
          Size chart
        </a>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Size Chart</DialogTitle>
          <DialogDescription>Select the best fit for your body</DialogDescription>
        </DialogHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border">
            <thead className="bg-gray-100 text-xs">
              <tr>
                <th className="p-2 border">Size</th>
                <th className="p-2 border">Chest</th>
                <th className="p-2 border">Waist</th>
                <th className="p-2 border">Length</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="p-2 border">XS</td><td className="p-2 border">30-32</td><td className="p-2 border">24-26</td><td className="p-2 border">25</td></tr>
              <tr><td className="p-2 border">S</td><td className="p-2 border">34-36</td><td className="p-2 border">28-30</td><td className="p-2 border">26</td></tr>
              <tr><td className="p-2 border">M</td><td className="p-2 border">38-40</td><td className="p-2 border">32-34</td><td className="p-2 border">27</td></tr>
              <tr><td className="p-2 border">L</td><td className="p-2 border">42-44</td><td className="p-2 border">36-38</td><td className="p-2 border">28</td></tr>
              <tr><td className="p-2 border">XL</td><td className="p-2 border">46-48</td><td className="p-2 border">40-42</td><td className="p-2 border">29</td></tr>
            </tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
        </div>
        <div className="mt-6 sm:mt-10">
          <ToggleGroup
            type="single"
            defaultValue="xs"
            className="flex gap-2 sm:gap-3 flex-wrap"
            onValueChange={(value) => setSize(value.toUpperCase())}
          >
            {sizeOptions.map((size) => (
          <ToggleGroupItem
            key={size}
            value={size.toLowerCase()}
            className="px-3 py-2 sm:px-4 sm:py-2 rounded-md bg-gray-100 text-gray-700 font-bold hover:bg-gray-200 data-[state=on]:bg-red-400 data-[state=on]:text-black min-w-[60px] sm:min-w-[82px] min-h-[40px] sm:min-h-[49px] text-center transition-colors"
          >
            {size}
          </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <hr className="my-6 sm:my-10 border-t border-gray-200" />
        <div className="mt-4 sm:mt-6">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button className="w-full sm:flex-1 h-14 sm:h-20 bg-red-400 text-lg sm:text-xl text-white hover:bg-red-500 transition-colors"
            onClick={handleAddToCart}>
            Add to Cart
            </Button>
          <Button
            className="w-full sm:w-62 h-14 sm:h-20 text-black bg-white text-lg sm:text-xl font-semibold border border-gray-300 hover:bg-gray-100 hover:border-black transition-colors flex items-center justify-center gap-2 shadow-sm"
            onClick={() => window.location.href = "/cart"}
            aria-label="View Cart"
          >
            View Cart
            <span className="ml-2 px-3 py-1 rounded-full bg-red-400 text-white text-base font-bold">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </Button>
          </div>
        </div>
          </div>
        </div>
      </div>
      <div id="faq" className="mt-6 w-full font-semibold text-2xl">
        <Accordion type="single" collapsible>
          {[
            {
              title: "Size & Fit",
              description:
                "This garment is designed for a relaxed fit. The model is wearing a size M. For a more fitted look, consider sizing down.",
            },
            {
              title: "Delivery And Returns",
              description:
                "We offer free shipping on all orders. Returns are accepted within 30 days of purchase. Please ensure the item is in its original condition.",
            },
            {
              title: "How This Was Made",
              description:
                "This garment is crafted using sustainable practices and materials. We prioritize eco-friendly processes to reduce our environmental impact.",
            },
          ].map(({ title, description }, idx) => (
            <AccordionItem key={title} value={`item-${idx + 1}`}>
              <AccordionTrigger className="text-black text-2xl hover:text-gray-600">
                {title}
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 text-lg">
                {description}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <div id="reviews" className="mt-10 w-full">
        <h3 className={`${roboto.className} text-xl font-bold mb-4`}>
          Our Customer Reviews
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              name: "Aarav S.",
              location: "Mumbai, India",
              rating: 5,
              review:
                "The quality of the fabric is exceptional. The fit is perfect and the design is timeless. Highly recommend!",
              avatar: "https://randomuser.me/api/portraits/men/32.jpg",
            },
            {
              name: "Priya M.",
              location: "Delhi, India",
              rating: 4,
              review:
                "I love the understated elegance of this piece. It’s versatile and can be dressed up or down effortlessly.",
              avatar: "https://randomuser.me/api/portraits/women/44.jpg",
            },
            {
              name: "Rohan K.",
              location: "Bangalore, India",
              rating: 5,
              review:
                "The attention to detail is remarkable. It feels luxurious without being ostentatious. A must-have in my wardrobe.",
              avatar: "https://randomuser.me/api/portraits/men/65.jpg",
            },
            {
              name: "Sanya R.",
              location: "Chennai, India",
              rating: 4,
              review:
                "I appreciate the sustainable practices behind this brand. The garment is not only stylish but also eco-friendly.",
              avatar: "https://randomuser.me/api/portraits/women/68.jpg",
            },
          ].map(({ name, location, review, avatar, rating }) => (
            <Card
              key={name}
              className="flex flex-col h-full p-8 border-2 border-gray-100 shadow-xl rounded-2xl bg-gradient-to-br from-white via-gray-50 to-gray-100 relative"
            >
              <div className="flex flex-col items-center mb-4">
                <Avatar className="w-20 h-20 border-4 border-red-400 shadow-lg mb-2">
                  <Image
                    src={avatar}
                    alt={name}
                    fill
                    className="object-cover rounded-full"
                  />
                </Avatar>
                <CardTitle className="text-lg font-bold mt-2">{name}</CardTitle>
                <span className="text-gray-500 text-sm">{location}</span>
                <div className="flex items-center gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${
                        i < rating ? "text-yellow-400" : "text-gray-300"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <polygon points="10,1 12.59,7.36 19.51,7.64 14,12.14 15.82,18.99 10,15.27 4.18,18.99 6,12.14 0.49,7.64 7.41,7.36" />
                    </svg>
                  ))}
                  <span className="ml-2 text-gray-600 text-xs font-medium">
                    {rating}/5
                  </span>
                </div>
              </div>
              <CardContent className="flex-1 flex flex-col justify-center p-0">
                <p className="text-gray-700 text-base text-center relative">
                  <Image
                    src="/quote-left.svg"
                    alt="Quote Icon"
                    width={18}
                    height={18}
                    className="inline mr-2 align-text-top"
                  />
                  {review}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
