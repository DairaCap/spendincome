import BarBalance from "./graphics/BarBalance";
import PieCategories from "./graphics/PieCategories";
import "./GraphicsSection.css";

interface GraphicsSectionProps {
    amountPerCategory: any[];
}

const GraphicsSection = ({ amountPerCategory }: GraphicsSectionProps) => {
    return (
        <div className="graphics-container">
            {/* Gráfica de Barras */}
            <div className="general">
                <BarBalance />
            </div>

            {/* Gráfica de Pastel (Categorías) */}
            <div className="general">
                <PieCategories spendings={amountPerCategory} />
            </div>
        </div>
    );
};

export default GraphicsSection;