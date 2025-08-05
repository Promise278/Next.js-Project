import Image from "next/image";
import Nav from "./navbar/Nav";
import Main from "./hero/Main";

export default function Home() {
  return (
    <div>
      <Nav />
      <Main />
    </div>
  );
}
