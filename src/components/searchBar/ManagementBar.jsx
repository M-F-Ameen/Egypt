"use client"

import * as React from "react"
import { Search, X, Star, ThumbsUp  } from "lucide-react"
import "./management-bar.css"
import { motion } from "framer-motion"
// import { AnimateIcon } from "animate-ui" 
// import AnimateIcon from "../animate-ui/AnimateIcon";


function ManagementBar() {
  const [activeTab, setActiveTab] = React.useState("Cairo")
  const [searchQuery, setSearchQuery] = React.useState("")

  const cities = ["Cairo", "Luxor", "Giza", "Aswan", "Alexandria", "Sinai"]

  const clearFilters = () => {
    setSearchQuery("")
    setActiveTab("Cairo")
  }

  return (
    <div className="management-bar">
      <div className="search-container">
        <Search size={16} className="search-icon" />
        <input
          type="text"
        placeholder="Search...  𓀀 𓂀 𓆣 𓅓 𓏏 𓎛 𓈖 𓉔 𓎡 𓊃 𓋴 𓐍 𓁹  𓎛 𓈖 𓉔 𓎡 𓊃 𓋴 𓐍 𓁹 𓆑 𓃀 𓇋𓆑 𓃀 𓇋 𓎛 𓈖 𓉔 𓎡 𓊃 𓋴 𓐍 𓁹 𓆑 𓃀 𓇋"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input noto-sans-egyptian-hieroglyphs-regular"
        />
      </div>

      <button onClick={clearFilters} className="clear-button">
        <X size={14} className="clear-icon" />
        
        <span>Clear Filters</span>
      </button>
      
      <button onClick={clearFilters} className="clear-button">
        <motion.div whileHover={{ scale: 1.2, rotate: 15 }}>
         <Star  className="start-light"/>
         </motion.div>
        <span>Top Rated</span>
      </button>

      <button onClick={clearFilters} className="clear-button">
      <motion.div whileHover={{ scale: 1.2, rotate: 15 }}>
      <ThumbsUp className="like-blue" />
         </motion.div>
 
        <span>Recommanded</span>
      </button>
      <div className="divider" />

      <div className="tabs-container">
        {cities.map((city) => (
          <button
            key={city}
            onClick={() => setActiveTab(city)}
            className={`tab-button ${activeTab === city ? "active" : "inactive"}`}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  )
}

export { ManagementBar }
export default ManagementBar
