// import { useState } from "react";
// import * as XLSX from "xlsx";

// const AddMall = () => {
//   const [mallData, setMallData] = useState({
//     mallName: "",
//     mallAddress: "",
//     mallOwner: "",
//     inventory: [],
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setMallData({ ...mallData, [name]: value });
//   };

//   const handleFileUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onload = (event) => {
//       const data = new Uint8Array(event.target.result);
//       const workbook = XLSX.read(data, { type: "array" });
//       const sheetName = workbook.SheetNames[0];
//       const sheet = workbook.Sheets[sheetName];
//       const parsedData = XLSX.utils.sheet_to_json(sheet);

//       const formattedInventory = parsedData.map((item) => ({
//         inventoryId: item.inventoryId || `INV${Date.now()}${Math.floor(Math.random() * 100)}`,
//         productName: item.productName,
//         price: item.price,
//         quantity: item.quantity,
//       }));

//       setMallData((prev) => ({ ...prev, inventory: formattedInventory }));
//     };
//     reader.readAsArrayBuffer(file);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await fetch("http://localhost:8082/malls/addMall", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(mallData),
//       });

//       if (response.ok) {
//         alert("Mall added successfully!");
//         console.log(await response.json());
//       } else {
//         alert("Error adding mall");
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       alert("Failed to connect to server");
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg border border-blue-200">
//       <h2 className="text-2xl font-semibold text-blue-700 mb-4">Add Mall</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium text-blue-700">Mall Name</label>
//           <input type="text" name="mallName" value={mallData.mallName} onChange={handleChange}
//             className="mt-1 block w-full p-2 border border-blue-300 rounded-md" required />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-blue-700">Mall Address</label>
//           <input type="text" name="mallAddress" value={mallData.mallAddress} onChange={handleChange}
//             className="mt-1 block w-full p-2 border border-blue-300 rounded-md" required />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-blue-700">Mall Owner</label>
//           <input type="text" name="mallOwner" value={mallData.mallOwner} onChange={handleChange}
//             className="mt-1 block w-full p-2 border border-blue-300 rounded-md" required />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-blue-700">Upload Inventory (Excel)</label>
//           <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload}
//             className="mt-1 block w-full p-2 border border-blue-300 rounded-md" />
//         </div>

//         <button type="submit"
//           className="w-full bg-blue-700 text-white p-2 rounded-md hover:bg-blue-800 transition">
//           Add Mall
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AddMall;

import { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { useLocation } from 'react-router-dom';

const AddMall = () => {
  const [mallData, setMallData] = useState({
    mallName: "",
    mallAddress: "",
    location:"",
    mallOwner: "",
    inventory: [],
  });

  const location = useLocation();
  let { requestObj } = location.state || {};

  // Pre-fill the form fields with requestObj
  useEffect(() => {
    if (requestObj) {
      console.log('Request Object in /add-mall:', requestObj);
      setMallData({
        mallName: requestObj.mallName,
        mallAddress: requestObj.mallAddress,
        location:requestObj.mallAddress,
        mallOwner: requestObj.mallOwner,
        inventory: requestObj.inventory || [], // Initialize with existing inventory if any
      });

    

      
    }

    
  }, [requestObj]);

  console.log('malldata::',mallData);

  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMallData({ ...mallData, [name]: value });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    console.log('file data: ',file);
    if (!file) return;

    setIsUploading(true);
    setUploadSuccess(false);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const parsedData = XLSX.utils.sheet_to_json(sheet);

        const formattedInventory = parsedData.map((item) => ({
          inventoryId: item.inventoryId || `INV${Date.now()}${Math.floor(Math.random() * 100)}`,
          productName: item.productName,
          price: item.price,
          quantity: item.quantity,
        }));

        console.log('inv',formattedInventory);
        requestObj.inventory=formattedInventory;

        // console.log('inv after added' ,requestObj.inventory);


        // Append the new inventory to the existing inventory
        setMallData((prev) => ({
          ...prev,
          inventory: [...prev.inventory, ...formattedInventory],
        }));
        setUploadSuccess(true);
      } catch (error) {
        console.error("Error parsing Excel file:", error);
      } finally {
        setIsUploading(false);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus("submitting");

console.log('data',requestObj);
requestObj.location=requestObj.mallAddress;




    try {
      const response = await fetch("http://localhost:8082/malls/addMall", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestObj), // Send the updated mallData with inventory
      });

      console.log('req',response);

      if (response.ok) {
        const data = await response.json();
        console.log(data);
        setSubmitStatus("success");
        setTimeout(() => {
          setMallData({
            mallName: "",
            mallAddress: "",
            mallOwner: "",
            inventory: [],
          });
          setUploadSuccess(false);
          setSubmitStatus(null);
        }, 3000);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error:", error);
      setSubmitStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-4 sm:p-6 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-blue-600 p-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Add New Mall</h2>
          <p className="text-blue-100 mt-1">Enter mall details and upload inventory</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Mall Name</label>
              <input
                type="text"
                name="mallName"
                value={mallData.mallName}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="Enter mall name"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Mall Owner</label>
              <input
                type="text"
                name="mallOwner"
                value={mallData.mallOwner}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="Enter owner name"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Mall Address</label>
            <input
              type="text"
              name="mallAddress"
              value={mallData.mallAddress}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="Enter complete address"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Inventory Data</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-gray-300 rounded-lg">
              <div className="space-y-1 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="flex text-sm text-gray-600">
                  <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none">
                    <span>Upload Excel file</span>
                    <input
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      accept=".xlsx, .xls"
                      onChange={handleFileUpload}
                      className="sr-only"
                    />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">
                  Excel files only (.xlsx, .xls)
                </p>
                {isUploading && <p className="text-sm text-blue-600">Processing file...</p>}
                {uploadSuccess && (
                  <div className="flex items-center text-sm text-green-600">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span>Uploaded {mallData.inventory.length} inventory items</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={submitStatus === "submitting"}
              className={`w-full py-3 px-4 rounded-lg text-white font-medium transition ${
                submitStatus === "submitting"
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              }`}
            >
              {submitStatus === "submitting" ? "Processing..." : "Add Mall"}
            </button>

            {submitStatus === "success" && (
              <div className="mt-3 text-center text-green-600 text-sm font-medium">
                Mall added successfully!
              </div>
            )}

            {submitStatus === "error" && (
              <div className="mt-3 text-center text-red-600 text-sm font-medium">
                Failed to add mall. Please try again.
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMall;