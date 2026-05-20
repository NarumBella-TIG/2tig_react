import PageHeader from "../components/PageHeader";

export default function Customers() {
  // Data langsung di dalam file agar tidak ada error import
  const names = ["ADENIA FARIDHOTUL MUSTHOFA","AHMAD NAJWAN DANENDRA","AISYAH FITRIANASTASYA IRSYAD","ARTA LITA SIHOMBING","AYU NUR HABIBAH","DEVI JUNIATI","DIMAS ALFAJRI RIZKY ATTIRA","ELVINA FADHILA RAMADANI","FERA DYAH AYU PERMATASARI","FREDDY SUTRA SINAGA","IMMANUEL YOSUA SILAEN","INTAN LESTARI W","KURNIA SETIAWAN","M. NARUM BELLA","MIRNA","MUDTIA ANINDHITA","MUHAMMAD FARID","MUHAMMAD NAWFAL RAMADHAN","MULKI AHMAD MUBASIR","NAZWA AMALYA SHALIHA","NEYSA ZEFANYA","PRETTI MEYSARI BR.SITOHANG","RAIHAN AHMADA SIAHAAN","RAMOS HUTAHAEAN","RISKA ANJANI","SUCI ANDESTIA PUTRI","TRI NALDI SYAPUTRA SIREGAR","WULAN AULIA RAHMA","WULAN DARI","MULKI AHMAD"];

  const customersData = names.map((name, index) => ({
    id: `CUS${(index + 1).toString().padStart(3, '0')}`,
    name: name,
    email: `${name.toLowerCase().split(' ')[0]}@mail.com`,
    phone: `081234567${index.toString().padStart(2, '0')}`,
    loyalty: index % 3 === 0 ? "Gold" : index % 3 === 1 ? "Silver" : "Bronze"
  }));

  return (
    <div className="bg-gray-50 min-h-screen">
      <PageHeader title="Customers" breadcrumb={["Dashboard", "Customers"]}>
        <button className="bg-[#00B074] hover:bg-[#009662] text-white px-5 py-2 rounded-xl text-sm font-medium transition-all shadow-sm">
          + Add Customer
        </button>
      </PageHeader>

      <div className="p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-50">
            <h2 className="text-lg font-bold text-gray-800">Daftar Customer</h2>
            <p className="text-sm text-gray-400">Total data: {customersData.length}</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 text-gray-500 uppercase text-[11px] font-bold">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Customer Name</th>
                  <th className="px-6 py-4">Contact</th>
                  <th className="px-6 py-4">Loyalty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {customersData.map((item) => (
                  <tr key={item.id} className="hover:bg-green-50/40 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-[#00B074]">{item.id}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-700">{item.name}</td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600">{item.email}</div>
                      <div className="text-xs text-gray-400 font-medium">{item.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        item.loyalty === 'Gold' ? 'bg-yellow-100 text-yellow-600' : 
                        item.loyalty === 'Silver' ? 'bg-slate-100 text-slate-600' : 
                        'bg-orange-100 text-orange-600'
                      }`}>
                        {item.loyalty}
                      </span>
                    </td>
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