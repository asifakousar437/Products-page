import './App.css';
import Products from './Products';
import {useState} from "react";


function App() {
  const [searchterm, setSearchterm] = useState("")
  const images = [
    {
      id: 1,
      title: "Headphones",
      price: 1999,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 2,
      title: "Laptop",
      price: 45999,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },
    {
      id: 3,
      title: "Cosmetics Kit",
      price: 999,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
    },
    {
      id: 4,
      title: "Headphones",
      price: 499,
      image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 5,
      title: "Laptop",
      price: 5999,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },
    {
      id: 6,
      title: "Cosmetics Kit",
      price: 299,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
    },
    {
      id: 7,
      title: "Headphones",
      price: 1999,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 8,
      title: "Laptop",
      price: 45999,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },
    {
      id: 9,
      title: "Cosmetics Kit",
      price: 999,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
    },
    {
      id: 10,
      title: "Headphones",
      price: 499,
      image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 11,
      title: "Laptop",
      price: 5999,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },
    {
      id: 12,
      title: "Cosmetics Kit",
      price: 299,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
    }
  ];
  const filteredProducts = images.filter((item)=> item.title.toLowerCase().includes(searchterm.toLowerCase()))
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };
  return (
    <div className='container'>
      <div className='header'>
        <h1>All Products</h1>
        <input 
       className="search-bar" 
       placeholder='Search Products.....' 
       type="text" value={searchterm} 
       onChange={(e)=>{setSearchterm(e.target.value)}}/>
        <div className="cart-icon">
          🛒Count: {cartCount}
        </div>
      </div>
      <div className='product-grid'>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item)=>(
            <Products 
            key={item.id}
            title={item.title}
            price={item.price}
            image={item.image}
            onAddToCart={handleAddToCart}
            />
          ))
        ) : (
            <p>No Products Found</p>
        )}
    </div>
    </div>
  );
}

export default App;
