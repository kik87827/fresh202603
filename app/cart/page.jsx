import { age, name } from "./data";
import { greet } from "./hello";

export default function Page() {
  let cart = ["Tomatoes", "Pasta"];
  return (
    <div>
      {age} {name} {greet}
      <h4 className="title">Cart</h4>
      {cart.map((item, index) => (
        <CartItem name={item} key={index} />
      ))}
      <Btn />
      <Btn theme="blue" />
    </div>
  );
}

function CartItem({ name }) {
  return (
    <div className="cart-item">
      <p>{name}</p>
      <p>$40</p>
      <p>1개</p>
    </div>
  );
}

function Btn({ theme = "gray" }) {
  return <button style={{ background: theme }}>버튼임</button>;
}
