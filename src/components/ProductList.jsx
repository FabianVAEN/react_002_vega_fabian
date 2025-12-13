export default function ProductList(
    {
        products
    }
){
    if(!products || products.length === 0){
        return (
            <div className="bg-blue-100 rounded-lg shadow-md p-6">
                <div className="text-center text-gray-600"></div>
                <h1>There are no products available</h1>
            </div>
        )
    }

    return (
        <div className="bg-gray-100 rounded-lg shadow-md p-6 flex justify-center text-center">
            <table className="nim-w-full shadow-md rounded-lg">
                <thead className="bg-gray-200">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {
                        products.map((product)=>(
                            <tr key={product.id} className="hover:bf-gray-50">
                                <td className="font-medium">{product.id}</td>
                                <td>{product.name}</td>
                                <td>{product.price}</td>

                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
