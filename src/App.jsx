import { useState } from "react"

function App() {
const [color, setColor] = useState("olive")

const colors = [
"red",
"green",
"blue",
"orange",
"lime",
"gray",
"purple",
"black",
"cyan",
"fuchsia",
]

return (
<div
className="min-h-screen w-full duration-200"
style={{ backgroundColor: color }}
> <div className="fixed inset-x-0 bottom-6 z-10 flex justify-center px-3 sm:bottom-10 sm:px-4">

    <div className="flex max-w-full flex-wrap justify-center gap-2 rounded-3xl bg-white/95 p-3 shadow-2xl backdrop-blur-sm sm:gap-3 sm:p-4">

      {colors.map((colorName) => (
        <button
          key={colorName}
          onClick={() => setColor(colorName)}
          className="min-w-[72px] rounded-full px-3 py-2 text-xs font-semibold text-white shadow-md transition-all duration-200 hover:scale-105 active:scale-95 sm:min-w-[85px] sm:px-4 sm:py-2 sm:text-sm"
          style={{ backgroundColor: colorName }}
        >
          {colorName.charAt(0).toUpperCase() + colorName.slice(1)}
        </button>
      ))}

    </div>

  </div>
</div>

)
}

export default App
