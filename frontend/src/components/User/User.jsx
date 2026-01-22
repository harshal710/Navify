
// import { useState, useEffect} from "react";
// import { useLocation } from "react-router-dom";
// import axios from "axios";

// import { Store, MapPin, User2, Package, ChevronLeft, Search, ShoppingCart } from "lucide-react";

// function User() {
//   const [malls, setMalls] = useState([]);
//   const [selectedMall, setSelectedMall] = useState(null);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [shoppingList, setShoppingList] = useState([]);
//   const [newItem, setNewItem] = useState("");
//   const [comparisonResults, setComparisonResults] = useState(null);

//   const location = useLocation();


//   const { email, password } = location.state || {}; // Catch data
//   console.log('email nd pass::',email+' '+password);

//   useEffect(() => {
//     const fetchMalls = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get("http://localhost:8082/malls/getAllMalls");
//         setMalls(response.data.data);
//       } catch (err) {
//         console.error("Error fetching malls:", err);
//         setError("Failed to fetch malls. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMalls();
//   }, []);

//   const categorizeInventory = (inventory) => {
//     const categories = {};
//     inventory.forEach((item) => {
//       const category = item.category || "Others";
//       if (!categories[category]) {
//         categories[category] = [];
//       }
//       categories[category].push(item);
//     });
//     return categories;
//   };

//   const handleAddItem = () => {
//     if (newItem.trim()) {
//       setShoppingList([...shoppingList, newItem.trim()]);
//       setNewItem("");
//     }
//   };

//   const handleRemoveItem = (index) => {
//     setShoppingList(shoppingList.filter((_, i) => i !== index));
//   };

//   const handleSubmitShoppingList = async () => {
    

//     console.log('hi');
//     console.log('mall::');

//     if (shoppingList.length === 0) {
//       setError("Please add items to your shopping list first.");
//       return;
//     }
  
//     // Prepare shopping list data dynamically
//     const shoppingListData = {
//       email: email, // You can make this dynamic (e.g., from user input)
//       location: "pune", // Could be dynamic based on user selection
//       productNames: shoppingList, // Use the dynamic shoppingList array
//     };
  
    
  
//     try {

//       console.log("Shopping list data to send:",shoppingListData);
      
//       // POST shopping list to /shopping-list/add using fetch
//       const addResponse = await fetch("http://localhost:8082/shopping-list/add", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(shoppingListData),
//       });



//       // console.log('daa\ta:'.addResponse);
  
//       if (!addResponse.ok) {
//         throw new Error(`HTTP error! Status: ${addResponse.status}`);
//       }
  
//       const addResponseData = await addResponse.json();
//       console.log("Response from /shopping-list/add:", addResponseData);
  
//       // POST to /shopping-list/compare-all using fetch
//       const compareResponse = await fetch(
//         `http://localhost:8082/shopping-list/compare/${email}`,
//         {
//           method: "GET",
//           headers: { "Content-Type": "application/json" },
//           // body: JSON.stringify(shoppingListData),
//         }
//       );
  
//       if (!compareResponse.ok) {
//         throw new Error(`HTTP error! Status: ${compareResponse.status}`);
//       }
  
//       const compareResponseData = await compareResponse.json();
//       console.log("Response from /shopping-list/compare-all:", compareResponseData);
  
//       setComparisonResults(compareResponseData.data || compareResponseData); // Adjust based on response structure
//       setSelectedMall(null); // Show comparison on main page
//       setError(""); // Clear any previous errors
//     } catch (err) {
//       console.error("Error handling shopping list:", err);
//       setError(`Request failed: ${err.message}`);
//     }
//   };

//   const renderMallDetails = (mall) => {
//     const categorizedInventory = categorizeInventory(mall.inventory || []);

//     return (
//       <div className="max-w-6xl mx-auto p-6">
//         <button
//           onClick={() => {
//             setSelectedMall(null);
//             setComparisonResults(null);
//           }}
//           className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6"
//         >
//           <ChevronLeft className="w-5 h-5" />
//           Back to Malls
//         </button>

//         <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//           <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white">
//             <h1 className="text-3xl font-bold mb-4">{mall.mallName}</h1>
//             <div className="flex items-center gap-6">
//               <div className="flex items-center gap-2">
//                 <MapPin className="w-5 h-5" />
//                 <span>{mall.mallAddress}</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <User2 className="w-5 h-5" />
//                 <span>{mall.mallOwner}</span>
//               </div>
//             </div>
//           </div>

//           <div className="p-8">
//             {/* Comparison Results */}
//             {comparisonResults && (
//               <div className="mb-8">
//                 <h2 className="text-2xl font-semibold mb-4">Price Comparison</h2>
//                 <div className="grid gap-4">
//                   {comparisonResults.map((result, index) => (
//                     <div
//                       key={index}
//                       className="p-4 rounded-lg border border-gray-200 bg-white"
//                     >
//                       <h3 className="font-semibold text-lg text-blue-800">{result.mallName}</h3>
//                       <p className="text-gray-600">{result.mallAddress}</p>
//                       <p className="text-green-600 font-semibold mt-2">
//                         Total Price: ₹{result.totalPrice}
//                       </p>
//                       <div className="mt-2">
//                         {Object.entries(result.itemPrices).map(([item, price]) => (
//                           <p key={item} className="text-sm text-gray-700">
//                             {item}: ₹{price}
//                           </p>
//                         ))}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Inventory Section */}
//             <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
//               <Package className="w-6 h-6" />
//               Available Products
//             </h2>
//             {Object.keys(categorizedInventory).length > 0 ? (
//               <div className="grid gap-6">
//                 {Object.entries(categorizedInventory).map(([category, items]) => (
//                   <div key={category} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
//                     <div className="border-b border-gray-200 p-4">
//                       <h3 className="text-xl font-semibold text-blue-800">{category}</h3>
//                     </div>
//                     <div className="p-4">
//                       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                         {items.map((item, index) => (
//                           <div
//                             key={index}
//                             className="p-4 rounded-lg border border-gray-200 hover:border-blue-500 transition-all"
//                           >
//                             <h3 className="font-semibold text-lg mb-2">{item.productName}</h3>
//                             <div className="flex justify-between text-sm">
//                               <span className="text-green-600 font-medium">₹{item.price}</span>
//                               <span className="text-gray-600">{item.quantity} pcs</span>
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="text-center text-gray-500 py-8">
//                 No inventory available for this mall.
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   };

//   const renderMallCards = () => {
//     if (loading) {
//       return (
//         <div className="flex justify-center items-center min-h-screen">
//           <div className="text-gray-600 text-lg font-semibold">Loading malls...</div>
//         </div>
//       );
//     }

//     return (
//       <div className="max-w-6xl mx-auto p-6">
//         <div className="flex flex-col gap-6">
//           <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
//             <Store className="w-8 h-8" />
//             Shopping Malls Directory
//           </h1>

//           {/* Shopping List Section */}
//           <div className="bg-white rounded-lg shadow-md p-6">
//             <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
//               <ShoppingCart className="w-6 h-6" />
//               Your Shopping List
//             </h2>
//             <div className="flex gap-4 mb-4">
//               <input
//                 type="text"
//                 value={newItem}
//                 onChange={(e) => setNewItem(e.target.value)}
//                 placeholder="Add product name..."
//                 className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//               <button
//                 onClick={handleAddItem}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//               >
//                 Add
//               </button>
//             </div>
//             {shoppingList.length > 0 && (
//               <div className="mb-4">
//                 <ul className="list-disc pl-5">
//                   {shoppingList.map((item, index) => (
//                     <li key={index} className="text-gray-700 flex justify-between items-center">
//                       {item}
//                       <button
//                         onClick={() => handleRemoveItem(index)}
//                         className="text-red-500 hover:text-red-700 text-sm"
//                       >
//                         Remove
//                       </button>
//                     </li>
//                   ))}
//                 </ul>
//                 <button
//                   onClick={handleSubmitShoppingList}
//                   className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
//                 >
//                   Compare Prices Across All Malls
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* Comparison Results */}
//           {comparisonResults && (
//             <div className="bg-white rounded-lg shadow-md p-6">
//               <h2 className="text-2xl font-semibold mb-4">Price Comparison Across Malls</h2>
//               <div className="grid gap-4">
//                 {comparisonResults.map((result, index) => (
//                   <div
//                     key={index}
//                     className="p-4 rounded-lg border border-gray-200 bg-white"
//                   >
//                     <h3 className="font-semibold text-lg text-blue-800">{result.mallName}</h3>
//                     <p className="text-gray-600">{result.mallAddress}</p>
//                     <p className="text-green-600 font-semibold mt-2">
//                       Total Price: ₹{result.totalPrice}
//                     </p>
//                     <div className="mt-2">
//                       {Object.entries(result.itemPrices).map(([item, price]) => (
//                         <p key={item} className="text-sm text-gray-700">
//                           {item}: ₹{price}
//                         </p>
//                       ))}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Search and Mall Cards */}
//           <div className="flex items-center justify-between">
//             <div className="w-72 relative">
//               <input
//                 type="text"
//                 placeholder="Search malls..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               />
//               <Search className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {malls
//               .filter((mall) =>
//                 mall.mallName.toLowerCase().includes(searchTerm.toLowerCase())
//               )
//               .map((mall) => (
//                 <div
//                   key={mall.id}
//                   className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-6"
//                 >
//                   <div className="flex flex-col gap-4">
//                     <div className="flex items-start justify-between">
//                       <h2 className="text-xl font-semibold text-blue-800">{mall.mallName}</h2>
//                       <Store className="w-6 h-6 text-blue-600" />
//                     </div>
//                     <div className="flex flex-col gap-2 text-gray-600">
//                       <div className="flex items-center gap-2">
//                         <MapPin className="w-4 h-4" />
//                         <span className="text-sm">{mall.mallAddress}</span>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <User2 className="w-4 h-4" />
//                         <span className="text-sm">{mall.mallOwner}</span>
//                       </div>
//                     </div>
//                     <div className="mt-2">
//                       <button
//                         onClick={() => setSelectedMall(mall)}
//                         className="text-blue-600 text-sm hover:underline"
//                       >
//                         View Details →
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {error && (
//         <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6">
//           {error}
//         </div>
//       )}
//       {selectedMall ? renderMallDetails(selectedMall) : renderMallCards()}
//     </div>
//   );
// }

// export default User;





import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { Store, MapPin, User2, Package, ChevronLeft, Search, ShoppingCart } from "lucide-react";

function User() {
  const [malls, setMalls] = useState([]);
  const [selectedMall, setSelectedMall] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [shoppingList, setShoppingList] = useState([]);
  const [newItem, setNewItem] = useState("");
  const [comparisonResults, setComparisonResults] = useState(null);

  const location = useLocation();
  const { email, password } = location.state || {};
  console.log('email nd pass::', email + ' ' + password);

  useEffect(() => {
    const fetchMalls = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:8082/malls/getAllMalls");
        setMalls(response.data.data);
      } catch (err) {
        console.error("Error fetching malls:", err);
        setError("Failed to fetch malls. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchMalls();
  }, []);

  const categorizeInventory = (inventory) => {
    const categories = {};
    inventory.forEach((item) => {
      const category = item.category || "Others";
      if (!categories[category]) categories[category] = [];
      categories[category].push(item);
    });
    return categories;
  };

  const handleAddItem = () => {
    if (newItem.trim()) {
      setShoppingList([...shoppingList, newItem.trim()]);
      setNewItem("");
    }
  };

  const handleRemoveItem = (index) => {
    setShoppingList(shoppingList.filter((_, i) => i !== index));
  };

  const handleSubmitShoppingList = async () => {
    if (shoppingList.length === 0) {
      setError("Please add items to your shopping list first.");
      return;
    }

    const shoppingListData = {
      email: email,
      location: "pune",
      productNames: shoppingList,
    };

    try {
      console.log("Shopping list data to send:", shoppingListData);
      const addResponse = await fetch("http://localhost:8082/shopping-list/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(shoppingListData),
      });

      if (!addResponse.ok) throw new Error(`HTTP error! Status: ${addResponse.status}`);
      const addResponseData = await addResponse.json();
      console.log("Response from /shopping-list/add:", addResponseData);

      const compareResponse = await fetch(`http://localhost:8082/shopping-list/compare/${email}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!compareResponse.ok) throw new Error(`HTTP error! Status: ${compareResponse.status}`);
      const compareResponseData = await compareResponse.json();
      console.log("Response from /shopping-list/compare-all:", compareResponseData);

      setComparisonResults(compareResponseData.data || compareResponseData);
      setSelectedMall(null);
      setError("");
    } catch (err) {
      console.error("Error handling shopping list:", err);
      setError(`Request failed: ${err.message}`);
    }
  };

  const renderMallDetails = (mall) => {
    const categorizedInventory = categorizeInventory(mall.inventory || []);

    const productImageMap = {
      "Smartphone": "https://www.graphicsfuel.com/wp-content/uploads/2020/04/6.jpg",
      "Laptop": "https://media.istockphoto.com/id/1157329704/photo/flying-tablet-laptop-and-mobile-phone-showing-online-shop-website.jpg?s=612x612&w=0&k=20&c=jdX1yWsNUiTsvHvC0y0OIM-OOFjqQwlcUy_x114HtLQ=",
      "Washing Machine": "https://img.etimg.com/thumb/width-1200,height-900,imgsize-80742,resizemode-75,msid-116308403/top-trending-products/major-appliances/washing-machine/best-lg-front-load-washing-machines-superior-cleaning-advanced-features-and-reliable-performance.jpg",
      "Rice": "https://media.istockphoto.com/id/153737841/photo/rice.jpg?s=612x612&w=0&k=20&c=lfO7iLT0UsDDzra0uBOsN1rvr2d5OEtrG2uwbts33_c=",
      "Wheat Flour": "https://media.istockphoto.com/id/480241244/photo/bowl-filled-with-wheat-flour.jpg?s=612x612&w=0&k=20&c=GfezwqMcv8sfHjL750Ujk_rEc-4rQB5fpM2MRTizTi0=",
      "Moong Dal": "https://media.istockphoto.com/id/1324180630/photo/macro-close-up-of-organic-yellow-gram-or-split-yellow-moong-dal-inside-a-ceramic-white-soup.jpg?s=612x612&w=0&k=20&c=x9Exlm-s5rJD7ZaoiGiAT8kC9-8UxXCZclcFopv91T4=",
      "Sugar": "https://bsmedia.business-standard.com/_media/bs/img/article/2018-01/09/full/1515446314-0045.jpg?im=FeatureCrop,size=(826,465)",
      "Cooking Oil": "https://t4.ftcdn.net/jpg/01/04/09/67/360_F_104096754_n7JbqBjagQlM5RJ43YRftGTQ9s7D2evg.jpg",
      "Spices": "https://media.istockphoto.com/id/497186232/photo/indian-spices-in-wooden-trays.jpg?s=612x612&w=0&k=20&c=JXv3WFsyPZ8s21FEDQ_YexvMSeOd9r3yGWd1JY8UTrg=",
      "Tea": "https://www.shutterstock.com/image-photo/tea-powder-wooden-spoon-background-600nw-2497538053.jpg",
      "Salt":"https://media.istockphoto.com/id/1214887475/photo/salt-glass-salt-shaker-on-dark-stone-table-a-pile-of-salt-top-view-and-wooden-bowl.jpg?s=612x612&w=0&k=20&c=uwGtCFNkDPUy-lXUA1yz8N30h-1X96vlD70B6dllY_Y=",
      "Coffee":"https://www.nescafe.com/gb/sites/default/files/2023-11/Untitled-5%20copy_6.jpg",
      "Dry Fruits":"https://www.instamojo.com/blog/wp-content/uploads/2021/11/assorted-dried-fruits-berries-wooden-bowls-top-view-1024x1024-1.jpeg",
      "Milk":"https://www.shutterstock.com/image-vector/3d-milk-ad-template-product-260nw-1927290008.jpg",
      "Cheese":"https://img.freepik.com/free-psd/delicious-cheese-landing-page-template_23-2148920832.jpg?semt=ais_hybrid&w=740",
      "Butter":"https://media.istockphoto.com/id/1338222224/photo/butter-blocks-and-pieces-on-wooden-table-copy-space.jpg?s=612x612&w=0&k=20&c=65ZYwALchrY4iXYkfrchnnWKCpuP20TZvXnSSmWnBPM=",
      "Curd":"https://static.toiimg.com/thumb/msid-107039339,width-1280,height-720,imgsize-28150,resizemode-6,overlay-toi_sw,pt-32,y_pad-40/photo.jpg",
      "Paneer":"https://images.indianexpress.com/2025/04/paneer_703919.jpg",
      "Flavored Milk":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXm3jjifWmHMprSbhydcTWaFxC-G2y_K5B_g&s",
      "Ice Cream":"https://media.istockphoto.com/id/685816670/photo/variety-of-ice-cream-cones.jpg?s=612x612&w=0&k=20&c=I2BkvccjpB6nkLnWxY6AGh0RAonuPMwHk-rsBhK18IQ=",
      "Tomato":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTcCx1G5xL7tcyaLLv3X6R3Z2-RRWQxcB9yg&s",
      "Potato":"https://cdn.pixabay.com/photo/2021/10/18/09/30/vegetable-6720516_640.jpg",
      "Onion":"https://upload.wikimedia.org/wikipedia/commons/a/a2/Mixed_onions.jpg",
      "Cabbage":"https://cdn.pixabay.com/photo/2022/05/12/16/02/cabbage-7191817_640.jpg",
      "Capsicum":"https://www.jiomart.com/images/product/original/590003662/green-capsicum-500-g-product-images-o590003662-p590003662-0-202408132028.jpg?im=Resize=(1000,1000)",
      "Spinach":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3Tlkd9nzGzjGekzIAEj77aANBvhy5AazVgQ&s",
      "Cucumber":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm-XxWarSjyX-TcAs6LFk4RXmJ1Dq922ctUA&s",
      "Apple":"https://img.freepik.com/free-psd/close-up-delicious-apple_23-2151868338.jpg?semt=ais_hybrid&w=740",
      "Banana":"https://cdn.pixabay.com/photo/2016/05/30/19/11/banana-1425576_640.png",
      "Grapes":"https://img.freepik.com/free-psd/red-grapes-splashing-fresh-fruit-juice-delicious_84443-44236.jpg?semt=ais_hybrid&w=740",
      "Mango":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNLihp_c9TkK9ibJD7EaUZIAzHnOQYjmv-Ng&s",
      "Orange":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTiT1AunIHJiHym_EI1S5MMOSbrtAgGX7FAw&s",
      "Papaya":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRps9A5PnUqm1UVR78vgnrxhnGTsVI6nU75wQ&s",
      "Pomegranate":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjseA9ggZOVXGLZZ6Z8srpK4M29dCE0H8h6Q&s",
      "Lipstick":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0n7BbSioN_vbmzpU7XYH0OV-XkIEzHtfPhg&s",
      "Face Cream":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeIVuvUg59XbrhD9dBKU5CmKEM-1lE-5EfCw&s",
      "Perfume":"https://img.freepik.com/free-psd/amber-perfume-bottle-elegant-fragrance-luxurious-glass-container_191095-85650.jpg?semt=ais_hybrid&w=740",
      "Shampoo":"https://png.pngtree.com/element_our/20190527/ourmid/pngtree-shampoo-bottle-free-illustration-image_1114883.jpg",
      "Conditioner":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStepmPojwesO3IXy7-sZZXIIwZCme9PIs8mw&s",
      "Deodorant":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHX58xwowGjnYOjFO_w3SFYJM7bn-QN5oHHQ&s",
      "Body Lotion":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSabliC7A2bs9ZF0mOZlxV_Yarupvj2VT516Q&s",
      "Mixer Grinder":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpLuGTxz2MYVwCEV1ZbdwNdHsnOzR5jK0LAw&s",
      "Gas Stove":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj6AB11vY4VKP1xc64KwAaL3jCDekS6uiVbQ&s",
      "Water Bottle":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkub7cDZVPobOwJ8DxXM8tnBr3-3RSJGqtUQ&s",
      "Lunch Box":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6h8YjrJRSSuZ80CiVo_FXjhBwbt5MN3Lekw&s",
      "Pressure Cooker":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqzMEgqYjdiI5aCe5an9OMQ-3v9HZlKM_dog&s",
      "Utensil Set":"https://cdn.pixabay.com/photo/2014/06/26/08/56/cutlery-377700_1280.jpg",
      "Toothbrush":"https://images.unsplash.com/photo-1712845251490-645783eaa0c4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "Toothpaste":"https://images.unsplash.com/photo-1610216690558-4aee861f4ab3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHRvb3RocGFzdGV8ZW58MHx8MHx8fDA%3D",
      "Washing Powder":"https://images.unsplash.com/photo-1642429947954-fe6e3aa61389?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8V2FzaGluZyUyMFBvd2RlcnxlbnwwfHwwfHx8MA%3D%3D",
      "Sanitizer":"https://images.unsplash.com/photo-1608564348103-2b78891150cf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U2FuaXRpemVyfGVufDB8fDB8fHww",
      "Handwash":"https://images.unsplash.com/photo-1622614835318-7926e29f013c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SGFuZHdhc2h8ZW58MHx8MHx8fDA%3D",
      "Soap":"https://plus.unsplash.com/premium_photo-1677776518705-70b21cbc4d47?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c29hcHxlbnwwfHwwfHx8MA%3D%3D",
      "Dishwashing Liquid":"https://plus.unsplash.com/premium_photo-1664372899154-67fd05752596?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RGlzaHdhc2hpbmclMjBMaXF1aWR8ZW58MHx8MHx8fDA%3D",
      "Football":"https://images.unsplash.com/photo-1486286701208-1d58e9338013?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Rm9vdGJhbGx8ZW58MHx8MHx8fDA%3D",
      "Cricket Bat":"https://plus.unsplash.com/premium_photo-1679917506577-6c986f6faab6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q3JpY2tldCUyMEJhdHxlbnwwfHwwfHx8MA%3D%3D",
      "Board Games":"https://plus.unsplash.com/premium_photo-1718879381673-32a65784d27c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Qm9hcmQlMjBHYW1lc3xlbnwwfHwwfHx8MA%3D%3D",
      "Basketball":"https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8QmFza2V0YmFsbHxlbnwwfHwwfHx8MA%3D%3D",
      "Remote Car":"https://images.unsplash.com/photo-1630029546304-981fdadbb842?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8UmMlMjBDYXJ8ZW58MHx8MHx8fDA%3D",
      "Dolls":"https://images.unsplash.com/photo-1613255801247-90ecd0c6e4f3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8JTIyRG9sbHMlMjIlM0ElMjIlMjIlMkN8ZW58MHx8MHx8fDA%3D",
      "Skipping Rope":"https://plus.unsplash.com/premium_photo-1664529498751-9bcd541edb9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2tpcHBpbmclMjByb3BlfGVufDB8fDB8fHww",
      "Face Wash":"https://images.unsplash.com/photo-1653919198052-546d44e2458e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RmFjZSUyMFdhc2h8ZW58MHx8MHx8fDA%3D",
      "Nail Polish":"https://images.unsplash.com/photo-1661531613318-132c7d517df3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fE5haWwlMjBQb2xpc2glMjAlMjAlMjBGYWNlJTIwV2FzaHxlbnwwfHwwfHx8MA%3D%3D",
      "Sunscreen":"https://images.unsplash.com/photo-1594527964562-32ed6eb11709?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U3Vuc2NyZWVufGVufDB8fDB8fHww",
      "Body Scrub":"https://images.unsplash.com/photo-1667803552102-00de1188d66f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ym9keSUyMHNjcnVifGVufDB8fDB8fHww",
      "Foundation":"https://images.unsplash.com/photo-1557205465-f3762edea6d3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Rm91bmRhdGlvbnxlbnwwfHwwfHx8MA%3D%3D",
      "Hair Oil":"https://images.unsplash.com/photo-1669281393011-c335050cf0e9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFpciUyMG9pbHxlbnwwfHwwfHx8MA%3D%3D",
      "Shaving Cream":"https://plus.unsplash.com/premium_photo-1681154819673-e460e2008ea9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2hhdmluZyUyMGNyZWFtfGVufDB8fDB8fHww",
      "After Shave Lotion":"https://media.istockphoto.com/id/1291413596/photo/handsome-young-man-applying-an-aftershave-moisurizer-after-a-morning-shave.webp?a=1&b=1&s=612x612&w=0&k=20&c=ag7A98hNNp-dmA_fPiouCovF0JcBCG7KQ5A49BW2rLI=",
      "Electric Kettle":"https://images.unsplash.com/photo-1643114786355-ff9e52736eab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RWxlY3RyaWMlMjBLZXR0bGV8ZW58MHx8MHx8fDA%3D",
      "Induction Cooktop":"https://images.unsplash.com/photo-1665005499765-45bab6b1dddb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGZvb2QlMjBJbmR1Y3Rpb258ZW58MHx8MHx8fDA%3D",
      "Juicer":"https://media.istockphoto.com/id/656535260/photo/woman-making-cold-pressed-juice.jpg?s=612x612&w=0&k=20&c=tg7LL1b92w2vLeMNal_JfG5NEAa1A8Q2cktrqHMjB3A=",
      "Air Fryer":"https://media.istockphoto.com/id/1647237141/photo/hand-cooking-whole-roasted-chicken-with-garnish-in-air-fryer-at-the-kitchen-top-view.jpg?s=612x612&w=0&k=20&c=ti95UoK1lWBBxJsA63U8o3C4RUsG5n0yDnk0A5kL5tc=",
      "Microwave Oven":"https://media.istockphoto.com/id/182915079/photo/microwave-oven.jpg?s=612x612&w=0&k=20&c=dbSOoDz0KBawI7wxXkhm3DxuYfK0O6WLiwdx1xu4KhU=",
      "Dish Rack":"https://media.istockphoto.com/id/1226352504/photo/dish-rack-holds-many-dishes-and-cups-against-wooden-countertop-white-wall-tiles-sink-and.jpg?s=612x612&w=0&k=20&c=3cm90I2IKOoeG3uS-7ZOTILFGNQGCP9SsEa0kiOrssw=",
      "Refrigerator":"https://media.istockphoto.com/id/842160124/photo/refrigerator-with-fruits-and-vegetables.jpg?s=612x612&w=0&k=20&c=j0W4TPOevBpp3mS6_X2FHV1uWVl3fcfdGAt2X3l8XzE=",
      "Vacuum Cleaner":"https://media.istockphoto.com/id/927031764/photo/vacuum-cleaner-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=p2WFCCgubSVDs3a3VhEkpWM9ZrqbncKvHtT4J7aaM9U=",
      "Hand Blender":"https://media.istockphoto.com/id/1491699469/photo/woman-in-apron-using-hand-blender-for-preparing-a-fresh-organic-fruit-smoothie-at-home-in-the.jpg?s=612x612&w=0&k=20&c=J5YmrOF93LstW_ijplVrzVHMrz1uK0LSxn_H7rlSoSI=",
      "Waffle Maker":"https://media.istockphoto.com/id/669412992/photo/open-waffle-iron.jpg?s=612x612&w=0&k=20&c=GicGG7ktVAC5Arfw9t9efc2D_MMUUnJfr757z4e8cBQ=",
      "Gaming Mouse":"https://media.istockphoto.com/id/1091778794/photo/computer-mouse-isolated-on-white.jpg?s=612x612&w=0&k=20&c=mEGtmJ8dfonBrcFNeyGz0lTp7452PvcjA1DON_22ZH8=",
      "Mechanical Keyboard":"https://media.istockphoto.com/id/1356366044/photo/black-mechanical-keyboard-on-white-background-blue-neon-light.jpg?s=612x612&w=0&k=20&c=GhpZsK36fsuoSP-4-pR7ma9UeIApatkBq6M-bnXFf1c=",
      "Car Air Freshener":"https://media.istockphoto.com/id/959648284/photo/car-air-freshener-mounted-to-ventilation-panel.jpg?s=612x612&w=0&k=20&c=_DysRfFtxGI06u8KLCdRn8WL9TBHqIunonJAx_g2ZWo=",
      "Car Phone Holder":"https://media.istockphoto.com/id/1434678855/photo/phone-holder-on-the-car-dashboard.jpg?s=612x612&w=0&k=20&c=DDuo48rQUcFmEIuVMyS3MXq3jIVHQlflSYbb95Eo11w=",
      "Tyre Inflator":"https://media.istockphoto.com/id/1070084478/photo/portable-tyre-inflator-and-flat-tyre-isolated-on-white.jpg?s=612x612&w=0&k=20&c=XvUO4rHbGU8y2mf68OUmtFjK3tqkkts3xXws84m3Ri4=",
      "Bike Helmet":"https://media.istockphoto.com/id/178619117/photo/motorcycle-helmet.jpg?s=612x612&w=0&k=20&c=pO2VOZ_M5kDBB4CcWo2VcXppmgA02SM0o8B26Lv2ga8=",
      "Yoga Mat":"https://media.istockphoto.com/id/1324877187/photo/close-up-of-athletic-woman-rolling-up-her-exercise-mat-after-practicing-at-health-club.jpg?s=612x612&w=0&k=20&c=p8aas4SeJ59cnsHbym2WLIhhHT2855XU01IgnhwBIHM=",
      "Gym Gloves":"https://media.istockphoto.com/id/530325519/photo/dumbbell-and-fitness-gloves-on-white-background.jpg?s=612x612&w=0&k=20&c=ebbW7A0fnyvuM8qDWg5O5gZlbKQafOyPhv_GSI3zbu4=",
      "Dumbbells":"https://media.istockphoto.com/id/1363369948/photo/female-workout-equipment-isolated-on-white.jpg?s=612x612&w=0&k=20&c=fDWZ1NA2GVX2muOhgQIqBp666OIKLpQTb95SQYw10ig=",
      "Protein Powder":"https://media.istockphoto.com/id/2154155625/photo/protein-shake-and-chocolate-protein-powder-in-a-scoop-food-supplement.jpg?s=612x612&w=0&k=20&c=hHhMrIw5muaXDYl9MpmwFGN2a4ssa1Ghe_j4jJgmatc=",
      "Energy Drink":"https://media.istockphoto.com/id/855681212/vector/energy-drink-mockup.jpg?s=612x612&w=0&k=20&c=6uREi9WPLlniG2iKGkvFVYIB1Hd7w3xJjCodIaEbDNI=",
      "Granola Bars":"https://media.istockphoto.com/id/155153756/photo/chocolate-and-peanut-butter-energy-bar.jpg?s=612x612&w=0&k=20&c=SvLy49zpAeu1fwPnSFgdveMjK2y51EDRojU7hEhkzjo=",
      "Dairy milk":"https://media.istockphoto.com/id/458686237/photo/large-cadbury-dairy-milk-chocolate-bar.jpg?s=612x612&w=0&k=20&c=clopBRk10VqvojVZVmCknncESPmiCxQ2tluQnTeGjeg=",
      "Doormat":"https://media.istockphoto.com/id/1661550764/photo/overhead-of-blank-doormat-on-the-porch-at-the-front-door.jpg?s=612x612&w=0&k=20&c=ckgjIYxoQRXowWT96uCvfCW5R94ESmAXqDizrMvZ-N8=",
      "Dettol Hand Wash":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFYUoOQ6rIqlLfbzr299hGOsMfPwvXzVp0ug&s",
      "Cup":"https://media.istockphoto.com/id/1169792828/photo/white-mug-cup-mockup-for-your-design-isolated-on-white-background-with-clipping-path.jpg?s=612x612&w=0&k=20&c=H_qy4TBf7RfsF7_tZCkuMLPWaFSILm78enKPV2p9mlM=",
      "Oil bottle":"https://media.istockphoto.com/id/509928068/photo/bottle-of-olive-oil-on-white.jpg?s=612x612&w=0&k=20&c=tlBUBjXUrb3cLrbBlzXSBhXwKZ-E5VVBYWHa2QHTS9w=",
      "Bedsheet":"https://media.istockphoto.com/id/1305038712/photo/new-clean-folded-bed-linens-on-table-indoors-space-for-text.jpg?s=612x612&w=0&k=20&c=ImvKCT0T6TmQus-pXM57WXM8vqKmCihTWYOExajQ2Ow=",
      "Basmati Rice":"https://media.istockphoto.com/id/519309790/photo/pile-of-raw-basmati-rice-with-a-spoon.jpg?s=612x612&w=0&k=20&c=A9A87HykypkOo5qLMQm6bZjBQn83NE1NHMppw8-6Tnc=",
      "Jaggery":"https://media.istockphoto.com/id/1414008587/photo/organic-gur-or-jaggery-powder-and-cubes-jaggery-is-used-as-an-ingredient-in-sweet-and-savoury.jpg?s=612x612&w=0&k=20&c=ZDNSeIlyeKakOxWEw3guNQ8dMrzDxcGIXo1EF-dDe7s=",
      "Honey":"https://media.istockphoto.com/id/520733611/photo/jar-of-honey-with-honeycomb.jpg?s=612x612&w=0&k=20&c=k7s6XnJvM1O3kLfy5XUn1M169j11Zcca9rFgvIBGkUE=",
      "Turmeric powder":"https://media.istockphoto.com/id/505751448/photo/turmeric.jpg?s=612x612&w=0&k=20&c=ne_NLSJPPz3ZaxT1vjzzytYbceHl8tgn_OCI6hXHnP8=",
    




      // ...add more as needed
    };
    


    const getProductImage = (productName) => {
      return productImageMap[productName] || "https://via.placeholder.com/100x100?text=No+Image";
    };
    

    return (
      <div className="max-w-6xl mx-auto p-6 animate-fade-in">
        <button
          onClick={() => {
            setSelectedMall(null);
            setComparisonResults(null);
          }}
          className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 mb-6 transition-colors duration-200"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Malls
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
            <h1 className="text-3xl font-bold mb-4 tracking-tight">{mall.mallName}</h1>
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span className="text-sm">{mall.mallAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <User2 className="w-5 h-5" />
                <span className="text-sm">{mall.mallOwner}</span>
              </div>
            </div>
          </div>

          <div className="p-8">
            {comparisonResults && (
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-800">Price Comparison</h2>
                <div className="grid gap-4">
                  {comparisonResults.map((result, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-xl bg-gray-50 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200"
                    >
                      <h3 className="font-semibold text-lg text-indigo-700">{result.mallName}</h3>
                      <p className="text-gray-600 text-sm">{result.mallAddress}</p>
                      <p className="text-emerald-600 font-semibold mt-2">
                        Total Price: ₹{result.totalPrice}
                      </p>
                      <div className="mt-2 space-y-1">
                        {Object.entries(result.itemPrices).map(([item, price]) => (
                          <p key={item} className="text-sm text-gray-700">
                            {item}: <span className="font-medium">₹{price}</span>
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2 text-gray-800">
              <Package className="w-6 h-6 text-indigo-600" />
              Available Products
            </h2>
            {Object.keys(categorizedInventory).length > 0 ? (
              <div className="grid gap-6">
                {Object.entries(categorizedInventory).map(([category, items]) => (
                  <div
                    key={category}
                    className="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden shadow-sm"
                  >
                    <div className="border-b border-gray-100 p-4 bg-indigo-50">
                      <h3 className="text-xl font-semibold text-indigo-700">{category}</h3>
                    </div>
                    <div className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {items.map((item, index) => (
                          <div
                            key={index}
                            className="p-4 rounded-lg bg-white border border-gray-100 hover:border-indigo-300 hover:shadow-md transition-all duration-200"
                          >
                            <img src={getProductImage(item.productName)} alt={item.productName}  className="w-full h-32 object-contain mb-3 rounded-md bg-gray-50"/>
                            <h3 className="font-semibold text-lg text-gray-800 mb-2">
                              {item.productName}
                            </h3>
                            <div className="flex justify-between text-sm">
                              <span className="text-emerald-600 font-medium">₹{item.price}</span>
                              <span className="text-gray-500">{item.quantity} pcs</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8 bg-gray-50 rounded-lg">
                No inventory available for this mall.
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderMallCards = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center min-h-screen">
          <div className="text-gray-600 text-lg font-semibold animate-pulse">Loading malls...</div>
        </div>
      );
    }

    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="flex flex-col gap-8">
          <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3 animate-fade-in">
            <Store className="w-9 h-9 text-indigo-600" />
            Shopping Malls 
          </h1>

          <div className="bg-white rounded-2xl shadow-lg p-6 transform transition-all duration-300 hover:shadow-xl">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2 text-gray-800">
              <ShoppingCart className="w-6 h-6 text-indigo-600" />
              Your Shopping List
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <input
                type="text"
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                placeholder="Add product name..."
                className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
              <button
                onClick={handleAddItem}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all duration-200"
              >
                Add Item
              </button>
            </div>
            {shoppingList.length > 0 && (
              <div className="mb-4">
                <ul className="space-y-2">
                  {shoppingList.map((item, index) => (
                    <li
                      key={index}
                      className="flex justify-between items-center p-2 bg-gray-50 rounded-lg"
                    >
                      <span className="text-gray-700">{item}</span>
                      <button
                        onClick={() => handleRemoveItem(index)}
                        className="text-red-500 hover:text-red-700 text-sm transition-colors duration-200"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={handleSubmitShoppingList}
                  className="mt-4 px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all duration-200"
                >
                  Compare Prices
                </button>
              </div>
            )}
          </div>

          {comparisonResults && (
            <div className="bg-white rounded-2xl shadow-lg p-6 animate-fade-in">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                Price Comparison Across Malls
              </h2>
              <div className="grid gap-4">
                {comparisonResults.map((result, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-gray-50 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200"
                  >
                    <h3 className="font-semibold text-lg text-indigo-700">{result.mallName}</h3>
                    <p className="text-gray-600 text-sm">{result.mallAddress}</p>
                    <p className="text-emerald-600 font-semibold mt-2">
                      Total Price: ₹{result.totalPrice}
                    </p>
                    <div className="mt-2 space-y-1">
                      {Object.entries(result.itemPrices).map(([item, price]) => (
                        <p key={item} className="text-sm text-gray-700">
                          {item}: <span className="font-medium">₹{price}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="w-72 relative">
              <input
                type="text"
                placeholder="Search malls..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
              <Search className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {malls
              .filter((mall) => mall.mallName.toLowerCase().includes(searchTerm.toLowerCase()))
              .map((mall) => (
                <div
                  key={mall.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 hover:-translate-y-1"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start justify-between">
                      <h2 className="text-xl font-semibold text-indigo-700">{mall.mallName}</h2>
                      <Store className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div className="flex flex-col gap-2 text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-indigo-500" />
                        <span className="text-sm">{mall.mallAddress}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User2 className="w-4 h-4 text-indigo-500" />
                        <span className="text-sm">{mall.mallOwner}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedMall(mall)}
                      className="text-indigo-600 text-sm font-medium hover:text-indigo-800 transition-colors duration-200"
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-lg mx-6 mt-6 animate-fade-in">
          {error}
        </div>
      )}
      {selectedMall ? renderMallDetails(selectedMall) : renderMallCards()}
    </div>
  );
}

export default User;
