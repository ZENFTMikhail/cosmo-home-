import CardItem from "@/components/UI/CatdItem";
import Link from "next/link";


const Marketplace = () =>  {

    const mockProducts = [
        {   
            id: "1",
            name: "HyalMax™ HMW",
            type: "Гиалуронат натрия",
            description: "Сверхчистая высокомолекулярная",
            cas: "9067-32-7",
            rating: "4.9",
            price: 525,
            backcolor: "#DBEAFE",
            typeProduct: "Активные ингридиенты",
            typeStruct: 'Биотехнологическое',
            availability: true
        },
        {
            id: "2",
            name: "НиацинЧистый™B3",
            type: "Ниацинамид",
            description: "Витамин B3 фармацевтического качества",
            cas: "92113-31-0",
            rating: "4.7",
            price: 480,
            backcolor: "#F3E8FF",
            typeProduct: "Активные ингридиенты",
            typeStruct: "Синтетическое",
            availability: true
        },
        {
            id: "3",
            name: "Органическое масло шиповника",
            type: "Масло семян шиповника",
            description: "Органическое масло шиповника холодного отжима",
            cas: "50-81-7",
            rating: "4.9",
            price: 420,
            backcolor: "#FFEDD4",
            typeProduct: "Масла",
            typeStruct: "Натуральное",
            availability: true
        }
    ];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Карточки товаров</h1>
                <p className="text-gray-600">Высококачественные ингредиенты для вашего бизнеса</p>
            </div>
        
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
                {mockProducts.map((product) => (
                 <Link key={product.id} href={`/marketplace/${product.id}`} className="block">
                    <CardItem
                        id={product.id}
                        key={product.id}
                        name={product.name}
                        description={product.description}
                        type={product.type}
                        cas={product.cas}
                        rating={product.rating}
                        price={product.price}
                        backcolor={product.backcolor}
                        typeProduct={product.typeProduct}
                        typeStruct={product.typeStruct}
                        availability={product.availability}
                    />
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Marketplace