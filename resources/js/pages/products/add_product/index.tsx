import AddProduct from "@/components/PageComponents/Products/AddProducts/AddProduct";
import { Material, Phone } from "@/types/tables";
interface Props {
    materials: Material[];
    phones: Phone[];
}

const Index = ({ materials, phones }: Props) => {
    return (
        <div className="relative flex flex-col gap-3 h-full w-full overflow-hidden">
            <AddProduct materials={materials} phones={phones} />
        </div>
    );
};

export default Index;