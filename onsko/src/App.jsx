import AnnouncementBar from './components/AnnouncementBar'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProductGrid from './components/ProductGrid/ProductGrid'
import MarqueeBanner from './components/MarqueeBanner'
import ShopByCategory from './components/ShopByCategory'
import OurStory from './components/OurStory'
import InstagramFeed from './components/InstagramFeed'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'

export default function App() {
  return (
    <div className="bg-offwhite min-h-screen font-body">
      <CustomCursor />
      <AnnouncementBar />
      <Navbar />
      {/* Spacer for fixed floating navbar */}
      <div className="h-20" />
      <main>
        <HeroSection />
        {/* ProductGrid is inside a tall wrapper so sticky has scroll room.
            The z-10 div uses negative margin to overlap into that space,
            scrolling OVER the pinned cards like a garage door. */}
        <ProductGrid />
        <div className="relative z-10 -mt-[100vh]">
          <MarqueeBanner />
          <ShopByCategory />
          <OurStory />
          <InstagramFeed />
        </div>
      </main>
      <Footer />
    </div>
  )
}
