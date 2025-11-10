import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import CategoryFilter from '../components/CategoryFilter'
// import Carousel from '../components/Carousel'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
export default function Home() {
  const [foodCat, setFoodCat] = useState([])
  const [foodItems, setFoodItems] = useState([])
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(false)

  const loadFoodItems = async (category = 'All') => {
    try {
      setLoading(true);
      const url = category === 'All' 
        ? "http://localhost:5000/api/auth/items"
        : `http://localhost:5000/api/auth/items?category=${encodeURIComponent(category)}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setFoodItems(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading food items:', error);
      // Fallback to original method if new endpoint fails
      loadOriginalFoodData();
    } finally {
      setLoading(false);
    }
  }

  const loadOriginalFoodData = async () => {
    try {
      let response = await fetch("http://localhost:5000/api/auth/foodData", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      response = await response.json()
      setFoodItems(Array.isArray(response[0]) ? response[0] : [])
      setFoodCat(Array.isArray(response[1]) ? response[1] : [])
    } catch (error) {
      console.error('Error loading original food data:', error);
      // Set empty arrays as fallback
      setFoodItems([]);
      setFoodCat([]);
    }
  }

  const loadCategories = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/categories", {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setFoodCat(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading categories:', error);
      // Fallback to original method
      loadOriginalFoodData();
    }
  }

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      loadCategories();
    } else {
      loadFoodItems(category);
    }
  }

  useEffect(() => {
    loadCategories();
    loadFoodItems();
    
    // Mock data fallback if API fails
    setTimeout(() => {
      if (foodCat.length === 0) {
        setFoodCat([
          { _id: '1', CategoryName: 'Breakfast' },
          { _id: '2', CategoryName: 'Lunch' },
          { _id: '3', CategoryName: 'Snacks' },
          { _id: '4', CategoryName: 'Beverages' }
        ]);
        
        setFoodItems([
          { _id: '1', name: 'Pancakes', CategoryName: 'Breakfast', img: 'https://source.unsplash.com/200x200/?pancakes', options: [{ half: '50', full: '100' }] },
          { _id: '2', name: 'Burger', CategoryName: 'Lunch', img: 'https://source.unsplash.com/200x200/?burger', options: [{ half: '80', full: '150' }] },
          { _id: '3', name: 'Chips', CategoryName: 'Snacks', img: 'https://source.unsplash.com/200x200/?chips', options: [{ half: '30', full: '50' }] },
          { _id: '4', name: 'Coffee', CategoryName: 'Beverages', img: 'https://source.unsplash.com/200x200/?coffee', options: [{ half: '25', full: '40' }] }
        ]);
      }
    }, 2000);
  }, [])

  return (
    <div >
      <div>
        <Navbar />
      </div>
      <div>
        <div id="carouselExampleFade" className="carousel slide carousel-fade " data-bs-ride="carousel">

          <div className="carousel-inner " id='carousel'>
            <div class=" carousel-caption  " style={{ zIndex: "9" }}>
              <div className=" d-flex justify-content-center">  {/* justify-content-center, copy this <form> from navbar for search box */}
                <input className="form-control me-2 w-75 bg-white text-dark" type="search" placeholder="Search in here..." aria-label="Search" value={search} onChange={(e) => { setSearch(e.target.value) }} />
                <button className="btn text-white bg-danger" onClick={() => { setSearch('') }}>X</button>
              </div>
            </div>
            <div className="carousel-item active" >
              <img src="https://source.unsplash.com/random/900x700/?burger" className="d-block w-100  " style={{ filter: "brightness(30%)" }} alt="..." />
            </div>
            <div className="carousel-item">
              <img src="https://source.unsplash.com/random/900x700/?pastry" className="d-block w-100 " style={{ filter: "brightness(30%)" }} alt="..." />
            </div>
            <div className="carousel-item">
              <img src="https://source.unsplash.com/random/900x700/?barbeque" className="d-block w-100 " style={{ filter: "brightness(30%)" }} alt="..." />
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev" style={{
            background: 'linear-gradient(90deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 100%)',
            border: 'none',
            width: '80px',
            borderRadius: '0 15px 15px 0',
            zIndex: '9999',
            position: 'fixed',
            top: 'calc(50% + 40px)',
            left: '15px',
            transform: 'translateY(-50%)',
            height: '80px'
          }}>
            <span className="carousel-control-prev-icon" aria-hidden="true" style={{
              width: '50px',
              height: '50px',
              backgroundColor: 'rgba(255,255,255,0.95)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23333'%3e%3cpath d='M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z'/%3e%3c/svg%3e")`,
              backgroundSize: '24px 24px',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              border: '2px solid rgba(255,255,255,0.3)'
            }}></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next" style={{
            background: 'linear-gradient(270deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 100%)',
            border: 'none',
            width: '80px',
            borderRadius: '15px 0 0 15px',
            zIndex: '9999',
            position: 'fixed',
            top: 'calc(50% + 40px)',
            right: '15px',
            transform: 'translateY(-50%)',
            height: '80px'
          }}>
            <span className="carousel-control-next-icon" aria-hidden="true" style={{
              width: '50px',
              height: '50px',
              backgroundColor: 'rgba(255,255,255,0.95)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23333'%3e%3cpath d='M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z'/%3e%3c/svg%3e")`,
              backgroundSize: '24px 24px',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              border: '2px solid rgba(255,255,255,0.3)'
            }}></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
      
      {/* Category Filter Component */}
      <CategoryFilter 
        categories={foodCat}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
      />
      
      <div className='container'> {/* boootstrap is mobile first */}
        {loading ? (
          <div className="d-flex justify-content-center my-5">
            <div className="spinner-border text-success" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          selectedCategory === 'All' ? (
            // Show all categories with their items
            foodCat && foodCat.length > 0
              ? foodCat.map((data) => {
                return (
                  <div key={data._id || data.id} className='row mb-3'>
                    <div className='fs-3 m-3'>
                      {data.CategoryName}
                    </div>
                    <hr id="hr-success" style={{ height: "4px", backgroundImage: "-webkit-linear-gradient(left,rgb(0, 255, 137),rgb(0, 0, 0))" }} />
                    {foodItems && foodItems.length > 0 ? foodItems.filter(
                      (items) => (items.CategoryName === data.CategoryName) && (items.name.toLowerCase().includes(search.toLowerCase())))
                      .map(filterItems => {
                        return (
                          <div key={filterItems._id || filterItems.id} className='col-12 col-md-6 col-lg-3'>
                            <Card foodName={filterItems.name} item={filterItems} options={filterItems.options[0]} ImgSrc={filterItems.img} ></Card>
                          </div>
                        )
                      }) : <div className="col-12 text-center"> No items available in {data.CategoryName} </div>}
                  </div>
                )
              })
              : <div className="text-center">No categories available</div>
          ) : (
            // Show filtered items by selected category
            <div className='row mb-3'>
              <div className='fs-3 m-3'>
                {selectedCategory}
              </div>
              <hr id="hr-success" style={{ height: "4px", backgroundImage: "-webkit-linear-gradient(left,rgb(0, 255, 137),rgb(0, 0, 0))" }} />
              {foodItems && foodItems.length > 0 ? foodItems.filter(
                (items) => items.name.toLowerCase().includes(search.toLowerCase()))
                .map(filterItems => {
                  return (
                    <div key={filterItems._id || filterItems.id} className='col-12 col-md-6 col-lg-3'>
                      <Card foodName={filterItems.name} item={filterItems} options={filterItems.options[0]} ImgSrc={filterItems.img} ></Card>
                    </div>
                  )
                }) : <div className="col-12 text-center"> No items found for {selectedCategory} </div>}
            </div>
          )
        )}
      </div>
      <Footer />
    </div>









  )
}
