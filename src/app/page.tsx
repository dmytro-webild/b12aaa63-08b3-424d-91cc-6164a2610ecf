"use client";

import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { ThemeProvider } from '@/providers/themeProvider/ThemeProvider';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="mediumSizeLargeTitles"
      background="noise"
      cardStyle="subtle-shadow"
      primaryButtonStyle="flat"
      secondaryButtonStyle="layered"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Kafe Dilkhush"
          navItems={[
            { name: "Bosh Sahifa", id: "/" },
            { name: "Biz Haqimizda", id: "about" },
            { name: "Menyu", id: "menu" },
            { name: "Galereya", id: "gallery" },
            { name: "Bog'lanish", id: "contact" }
          ]}
          button={{
            text: "Buyurtma Qiling",            href: "tel:+998672263003"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="KAFE DILKHUSH"
          description="O'zbekiston milliy taomlari - an'anaviy taomlar va mehmonparvarliklning sharafhama asosi"
          buttons={[
            { text: "Menyu Ko'ring", href: "#menu" },
            { text: "Buyurtma Qiling", href: "tel:+998672263003" }
          ]}
          slides={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delicious-kebab-with-vegetables-ketchup_23-2148685531.jpg",              imageAlt: "Uzbek restaurant interior with warm lighting"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-making-taco_23-2150831071.jpg",              imageAlt: "Traditional Uzbek shashlik kebab"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-dark-bread-loafs-with-seasonings-greens-vegetables-dark-background-dish-salad-health-meal_140725-115928.jpg",              imageAlt: "Fresh ingredients and traditional Uzbek cuisine"
            }
          ]}
          autoplayDelay={4000}
          showDimOverlay={true}
          dimOverlayClassName="bg-black/40"
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Biz haqimizda — Dilkhush Restoraning" },
            { type: "text", content: "an'anaviy xizmat va o'zbekcha mehmonparvarligi" }
          ]}
          buttons={[
            { text: "Aloqa", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="menu" data-section="menu">
        <FeatureCardTwelve
          features={[
            {
              id: "plov",              label: "Osh",              title: "Bugungi asosiy taom — Osh",              items: [
                "Mol go'shti bilan",                "Sabzavotlar bilan",                "Ziravorlar bilan",                "A'rpa bilan tayyorlangan"
              ]
            },
            {
              id: "kebab",              label: "Shashlik",              title: "Gavdagur go'shti — Shashlik",              items: [
                "Mol go'shti",                "Tovuq go'shti",                "Piyoz va sabzavotlar",                "Dumnasiz va sof ta'mi"
              ]
            },
            {
              id: "soup",              label: "Sho'rva",              title: "Issiq va tatliq sho'rva",              items: [
                "Mol go'shti sho'rvasi",                "Juda yangi sabzavotlar",                "Sodiq tayyorlash usuli",                "O'zbekiston klassikasi"
              ]
            },
            {
              id: "salad",              label: "Salatlar",              title: "Tezilik va sog'liq salat",              items: [
                "Yangi sabzavotlar",                "O'zbekcha dressing",                "Pishvaz salatlari",                "Mavsum sabzavotlari"
              ]
            },
            {
              id: "tea",              label: "Choy",              title: "Isofli choy va ichimliklar",              items: [
                "Qora choy",                "Ko'k choy",                "Qaymaq bilan",                "Mol suti bilan"
              ]
            },
            {
              id: "sweets",              label: "Shirinlik",              title: "An'anaviy shirinliklar",              items: [
                "Halvasi",                "Samsa",                "Pakhlava",                "Kurut va boshi"
              ]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          title="Bizning Menyu"
          description="O'zbekiston eng mashhur va o'ziga xos taomlarini bilanga o'rganib chiqing"
          tag="Taomlar"
          useInvertedBackground={true}
        />
      </div>

      <div id="gallery" data-section="gallery">
        <ProductCardTwo
          products={[
            {
              id: "1",              brand: "Kafe Dilkhush",              name: "Osh — O'zbekiston sevimi",              price: "50,000 so'm",              rating: 5,
              reviewCount: "480+",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-plov-with-different-raisins-dark-space_140725-97889.jpg",              imageAlt: "Traditional Uzbek osh pilau"
            },
            {
              id: "2",              brand: "Kafe Dilkhush",              name: "Shashlik — Issiq va sayqalli",              price: "45,000 so'm",              rating: 5,
              reviewCount: "520+",              imageSrc: "http://img.b2bpic.net/free-photo/chicken-shish-kebab-with-vegetables-ketchup-mayonnaise_114579-9164.jpg",              imageAlt: "Grilled shashlik kebab"
            },
            {
              id: "3",              brand: "Kafe Dilkhush",              name: "Sho'rva — Tatliq va damlash",              price: "25,000 so'm",              rating: 5,
              reviewCount: "350+",              imageSrc: "http://img.b2bpic.net/free-photo/vegetable-soup-with-broth-herbs-inside-brown-bowl_114579-3209.jpg",              imageAlt: "Traditional Uzbek soup"
            },
            {
              id: "4",              brand: "Kafe Dilkhush",              name: "Salatlar — Yangi va sog'liq",              price: "20,000 so'm",              rating: 5,
              reviewCount: "290+",              imageSrc: "http://img.b2bpic.net/free-photo/chopped-tomato-salad-with-beans-herbs_114579-56742.jpg",              imageAlt: "Fresh vegetable salad"
            },
            {
              id: "5",              brand: "Kafe Dilkhush",              name: "Choy — Isofli ichimlik",              price: "8,000 so'm",              rating: 5,
              reviewCount: "640+",              imageSrc: "http://img.b2bpic.net/free-photo/sake-japanese-beverage-still-life_23-2150170215.jpg",              imageAlt: "Traditional Uzbek tea"
            },
            {
              id: "6",              brand: "Kafe Dilkhush",              name: "Shirinliklar — An'anaviy",              price: "15,000 so'm",              rating: 5,
              reviewCount: "410+",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-fruit-cake-with-vanilla-cream-chocolate-kiwi-pineapple-strawberry-orange-pastries-table_141793-4026.jpg",              imageAlt: "Traditional Uzbek sweets"
            },
            {
              id: "7",              brand: "Kafe Dilkhush",              name: "Restoran — Ichki ko'rinishi",              price: "Tashrif buyuring",              rating: 5,
              reviewCount: "800+",              imageSrc: "http://img.b2bpic.net/free-photo/relaxing-couple-enjoying-dinner-cafe_23-2147735747.jpg",              imageAlt: "Restaurant interior design"
            },
            {
              id: "8",              brand: "Kafe Dilkhush",              name: "Mehmon — Xush kelibsiz",              price: "Tashrif buyuring",              rating: 5,
              reviewCount: "750+",              imageSrc: "http://img.b2bpic.net/free-photo/dining-table-setting-wedding-reception_637285-5654.jpg",              imageAlt: "Welcoming restaurant seating"
            }
          ]}
          gridVariant="bento-grid"
          animationType="slide-up"
          textboxLayout="default"
          title="Galereya"
          description="Bizning restoranda tayyorlangan eng sayqalli taomlar va ichki ko'rinishlari"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Biz bilan bog'lanib qo'ying! Dilkhush Restoranda sizni kutamiz. Telfoniga qo'ng'iroq qiling yoki vizitga kelb atingiz."
          animationType="entrance-slide"
          buttons={[
            { text: "Telefon: +998 67 226 30 03", href: "tel:+998672263003" },
            { text: "Xarita Ko'ring", href: "https://maps.google.com/?q=Guliston+Sirdaryo" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Kafe Dilkhush"
          columns={[
            {
              title: "Bog'lanish",              items: [
                { label: "Telefon", href: "tel:+998672263003" },
                { label: "Manzil: Guliston, Sirdaryo viloyati", href: "#" },
                { label: "Ish vaqti: 09:00 – 23:00", href: "#" }
              ]
            },
            {
              title: "Menyu",              items: [
                { label: "Osh", href: "#menu" },
                { label: "Shashlik", href: "#menu" },
                { label: "Sho'rva", href: "#menu" },
                { label: "Salatlar", href: "#menu" }
              ]
            },
            {
              title: "Bo'limlar",              items: [
                { label: "Bosh Sahifa", href: "/" },
                { label: "Biz Haqimizda", href: "#about" },
                { label: "Galereya", href: "#gallery" },
                { label: "Bog'lanish", href: "#contact" }
              ]
            }
          ]}
          copyrightText="© 2025 Kafe Dilkhush Restoran | Guliston, Sirdaryo viloyati"
        />
      </div>
    </ThemeProvider>
  );
}