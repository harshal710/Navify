import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import * as XLSX from "xlsx";
import { ChevronLeft, MapPin, User2, Package } from "lucide-react";

const Mall = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const mall = location.state?.mall;
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  if (!mall) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="bg-white shadow-lg rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-red-600">No Mall Data Found</h2>
          <p className="mt-2 text-gray-600">Please log in again.</p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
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

        // const encodedMallName = encodeURIComponent(mall.mallName);
        console.log('mall::',mall.mallName);
        // console.log('req::',encodedMallName)

        fetch(`http://localhost:8082/inventory/addInventory/${mall.mallName}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formattedInventory),
        })
          .then((response) => response.json())
          .then((data) => {
            console.log("Inventory added successfully", data);
            setUploadSuccess(true);
          })
          .catch((error) => console.error("Error uploading inventory:", error))
          .finally(() => setIsUploading(false));
      } catch (error) {
        console.error("Errror parsing Excel file:", error);
        setIsUploading(false);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6"
      >
        <ChevronLeft className="w-5 h-5" /> Back to Login
      </button>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white">
          <h1 className="text-3xl font-bold mb-4">{mall.mallName}</h1>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>{mall.mallAddress}</span>
            </div>
            <div className="flex items-center gap-2">
              <User2 className="w-5 h-5" />
              <span>{mall.mallOwner}</span>
            </div>
          </div>
        </div>

        <div className="p-8">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Package className="w-6 h-6" /> Available Products
          </h2>

          {mall.inventory.length > 0 ? (
            <div className="grid gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mall.inventory.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg border border-gray-200 hover:border-blue-500 transition-all"
                  >
                    <h3 className="font-semibold text-lg mb-2">{item.productName}</h3>
                    <div className="flex justify-between text-sm">
                      <span className="text-green-600 font-medium">₹{item.price}</span>
                      <span className="text-gray-600">{item.quantity} pcs</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-8">
              No inventory available for this mall.
            </div>
          )}

          <div className="mt-6">
            <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} />
            {isUploading && <p className="text-blue-600">Processing file...</p>}
            {uploadSuccess && <p className="text-green-600">Inventory uploaded successfully!</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mall;
