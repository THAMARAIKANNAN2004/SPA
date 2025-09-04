import Flip from "./Home"
import icon from "../../assets/fk.png"




const Header = () => {
  const categories = [
    { name: 'Minutes', icon: '🏷', hasDropdown: false },
    { name: 'Mobiles & Tablets', icon: '📱', hasDropdown: false },
    { name: 'Fashion', icon: '👔', hasDropdown: true },
    { name: 'Electronics', icon: '💻', hasDropdown: true },
    { name: 'Home & Furniture', icon: '🏠', hasDropdown: true },
    { name: 'TVs & Appliances', icon: '📺', hasDropdown: false },
    { name: 'Flight Bookings', icon: '✈', hasDropdown: false },
    { name: 'Beauty, Food..', icon: '🧴', hasDropdown: true },
    { name: 'Grocery', icon: '🛒', hasDropdown: false },
  ];

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3 overflow-x-auto">
          <div className="flex space-x-8 min-w-max">
            {categories.map((category, index) => (
              <button
                key={index}
                className="flex flex-col items-center space-y-1 text-gray-700 hover:text-blue-600 transition-colors group min-w-max"
              >
                <div className="text-2xl group-hover:scale-110 transition-transform">
                  {category.icon} - {icon}
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-sm font-medium">{category.name}</span>
                  {category.hasDropdown && (
                    <ChevronDown className="h-3 w-3" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>

  )}


export default Header
