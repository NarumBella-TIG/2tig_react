// Tambahkan { title, breadcrumb, children } di dalam kurung fungsi
export default function PageHeader({ title, breadcrumb, children }) {
    return (
        <div id="pageheader-container" className="flex items-center justify-between p-4">
            <div id="pageheader-left" className="flex flex-col">
                {/* 1. Dashboard diganti jadi {title} */}
                <span id="page-title" className="text-3xl font-semibold">
                    {title}
                </span>

                <div id="breadcrumb-links" className="flex items-center font-medium space-x-2 mt-2">
                    {/* 2. Logika untuk menampilkan breadcrumb (string atau array) */}
                    {Array.isArray(breadcrumb) ? (
                        breadcrumb.map((item, index) => (
                            <div key={index} className="flex items-center space-x-2">
                                <span className="text-gray-500">{item}</span>
                                {index < breadcrumb.length - 1 && (
                                    <span className="text-gray-500">/</span>
                                )}
                            </div>
                        ))
                    ) : (
                        <span className="text-gray-500">{breadcrumb}</span>
                    )}
                </div>
            </div>

            <div id="action-button">
                {/* 3. Button diganti jadi {children} agar bisa diisi apa saja */}
                {children}
            </div>
        </div>
    );
}