function ParcelTable({ parcels, premium}) {
  if (!parcels.length){
    return (
        <p className="text-center text-gray-500">
            No parcels found. Upload an XML container to get started.
        </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg shadow-md">
      <table
        className={`w-full text-sm text-left border rounded-lg ${
          premium ? "border-yellow-500" : "border-blue-900"
        }`}
      >
        <thead
          className={`uppercase text-xs ${
            premium
              ? "bg-yellow-500 text-black"
              : "bg-blue-900 text-white"
          }`}
        >
          <tr>
            <th className="px-6 py-3">Recipient</th>
            <th className="px-6 py-3">Weight (kg)</th>
            <th className="px-6 py-3">Value (€)</th>
            <th className="px-6 py-3">Departments</th>
          </tr>
        </thead>
        <tbody>
          {parcels.map((p, i) => (
            <tr
              key={i}
              className={`transition 
                ${premium 
                    ? "odd:bg-gray-900 even:bg-black hover:bg-gray-600 text-amber-400" 
                    : "odd:bg-white even:bg-gray-50 hover:bg-blue-50 text-gray-900"
                }`}
            >
              <td className="px-6 py-3">{p.receipient}</td>
              <td className="px-6 py-3">{p.weight}</td>
              <td className="px-6 py-3">{p.value}</td>
              <td className="px-6 py-3 font-medium">
                {p.departments}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ParcelTable;
