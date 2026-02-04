import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "./CartContext";
import productsData from "./products.json";

function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  // JSON file se single product lo
  useEffect(() => {
    const found = productsData.find(
      (item) => item.id === id
    );
    setProduct(found);
  }, [id]);

  if (!product) {
    return <h2 style={{ padding: 40 }}>Product not found</h2>;
  }

  return (
    <div className="product-detail-page">
      <div className="product-detail">
        {/* LEFT IMAGE */}
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>

        {/* RIGHT INFO */}
        <div className="product-info">
          <h1>{product.name}</h1>

          <p style={{ color: "#666" }}>
            ⭐ {product.rating} rating
          </p>

          <h2>₹{product.price}</h2>

          <p>{product.description}</p>

          {product.inStock ? (
            <p style={{ color: "green" }}>In Stock</p>
          ) : (
            <p style={{ color: "red" }}>Out of Stock</p>
          )}

          <button
            disabled={!product.inStock}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
