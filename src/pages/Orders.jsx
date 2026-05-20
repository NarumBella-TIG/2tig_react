import PageHeader from "../components/PageHeader";

export default function Orders() {
  // Data langsung di dalam file agar aman dari error path
  const names = ["ADENIA FARIDHOTUL MUSTHOFA","AHMAD NAJWAN DANENDRA","AISYAH FITRIANASTASYA IRSYAD","ARTA LITA SIHOMBING","AYU NUR HABIBAH","DEVI JUNIATI","DIMAS ALFAJRI RIZKY ATTIRA","ELVINA FADHILA RAMADANI","FERA DYAH AYU PERMATASARI","FREDDY SUTRA SINAGA","IMMANUEL YOSUA SILAEN","INTAN LESTARI W","KURNIA SETIAWAN","M. NARUM BELLA","MIRNA","MUDTIA ANINDHITA","MUHAMMAD FARID","MUHAMMAD NAWFAL RAMADHAN","MULKI AHMAD MUBASIR","NAZWA AMALYA SHALIHA","NEYSA ZEFANYA","PRETTI MEYSARI BR.SITOHANG","RAIHAN AHMADA SIAHAAN","RAMOS HUTAHAEAN","RISKA ANJANI","SUCI ANDESTIA PUTRI","TRI NALDI SYAPUTRA SIREGAR","WULAN AULIA RAHMA","WULAN DARI","GUEST USER"];

  const ordersData = names.map((name, index) => ({
    id: `ORD${(index + 1).toString().padStart(3, '0')}`,
    customerName: name,
    status: index % 3 === 0 ? "Completed" : index % 3 === 1 ? "Pending" : "Cancelled",
    totalPrice: `Rp ${(index + 1) * 15}.000`,
    orderDate: `2024-04-${(index + 1).toString().padStart(2, '0')}`
  }));

  return (
    <div className="bg-gray-50 min-h-screen">
      <PageHeader title="Orders" breadcrumb={["Dashboard", "Order List"]}>
        <button className="bg-[#00B074] hover:bg-[#009662] text-white px-5 py-2 rounded-xl text-sm font-medium transition-all shadow-sm">
          + Add Orders
        </button>
      </PageHeader>

      <div className="p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-50 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-gray-800">Riwayat Pesanan</h2>
              <p className="text-sm text-gray-400">Total data: {ordersData.length}</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 uppercase text-[11px] font-bold">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {ordersData.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-blue-500">#{order.id}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-700">{order.customerName}</td>
                    <td className="px-6 py-4">
                      <span className={`flex items-center w-fit gap-1.5 px-3 py-1 rounded-lg text-[10px] font-bold uppercase ${
                        order.status === 'Completed' ? 'bg-green-100 text-green-600' : 
                        order.status === 'Pending' ? 'bg-yellow-100 text-yellow-600' : 
                        'bg-red-100 text-red-600'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                           order.status === 'Completed' ? 'bg-green-600' : 
                           order.status === 'Pending' ? 'bg-yellow-600' : 'bg-red-600'
                        }`}></span>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-800">{order.totalPrice}</td>
                    <td className="px-6 py-4 text-sm text-gray-400 font-medium">{order.orderDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}