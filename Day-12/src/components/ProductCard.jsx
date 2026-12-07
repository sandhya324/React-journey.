
function ProductCard({ product }) {
  return (
    <div className="py-6 bg-[#FF456]">
      <h2>{product.todo}</h2>

      <p>
        Status: {product.completed ? "Completed" : "Pending"}
      </p>
    </div>
  );
}

export default ProductCard;
